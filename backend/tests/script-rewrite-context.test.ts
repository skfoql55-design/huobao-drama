import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { RequestContext } from '@mastra/core/request-context'

// Import the tools only after selecting an isolated database.
process.env.SQLITE_PATH = ':memory:'
process.env.MYSQL_AUTO_IMPORT = 'false'
const { db, schema } = await import('../src/db/index.ts')
const { scriptTools } = await import('../src/agents/tools/script-tools.ts')

const timestamp = new Date().toISOString()
const drama = db.insert(schema.dramas).values({
  title: 'Rewrite context regression', createdAt: timestamp, updatedAt: timestamp,
}).returning().get()

function episode(content: string | null, scriptContent: string | null = null) {
  const ep = db.insert(schema.episodes).values({
    dramaId: drama.id, episodeNumber: 1, title: 'Library opening', content, scriptContent,
    createdAt: timestamp, updatedAt: timestamp,
  }).returning().get()
  const requestContext = new RequestContext()
  requestContext.set('episodeId', ep.id)
  return { ep, context: { requestContext } }
}

test('rewrite helper returns the complete source once and keeps custom instructions', async () => {
  const source = '清晨，林禾推开图书馆的门。她把归还的书放在柜台上。\n陈明说：“请先登记。”'
  const { context } = episode(source, 'An earlier screenplay')
  const result = await scriptTools.rewriteToScreenplay.execute!({ instructions: '保留登记这一情节。' }, context)
  assert.ok('source_content' in result)
  assert.equal(result.source_content, source)
  assert.equal(JSON.stringify(result).split(JSON.stringify(source).slice(1, -1)).length - 1, 1)
  assert.match(result.instruction, /保留登记这一情节/)
})

test('rewrite helper still supports screenplay fallback and missing content errors', async () => {
  const { context } = episode(null, '## S01 | 内景 · 图书馆 | 清晨\n林禾整理书架。')
  const result = await scriptTools.rewriteToScreenplay.execute!({}, context)
  assert.ok('source_content' in result)
  assert.equal(result.source_content, '## S01 | 内景 · 图书馆 | 清晨\n林禾整理书架。')

  const empty = episode(null)
  assert.deepEqual(await scriptTools.rewriteToScreenplay.execute!({}, empty.context), {
    error: 'Episode has no content to rewrite',
  })
  assert.deepEqual(await scriptTools.rewriteToScreenplay.execute!({}, { requestContext: new RequestContext() }), {
    error: 'Missing episodeId in request context',
  })
})

test('the native read/save path preserves the original and saves the supplied screenplay', async () => {
  const source = '林禾担心错过开馆时间，加快脚步。'
  const { ep, context } = episode(source)
  const original = await scriptTools.readEpisodeScript.execute!({}, context)
  assert.ok('content' in original)
  assert.equal(original.content, source)
  const screenplay = '## S01 | 外景 · 图书馆门口 | 清晨\n林禾看了一眼手表，快步走向大门。'
  await scriptTools.saveScript.execute!({ content: screenplay }, context)
  const saved = db.select().from(schema.episodes).all().find(row => row.id === ep.id)!
  assert.equal(saved.content, source)
  assert.equal(saved.scriptContent, screenplay)
})

test('all localized skills use read, model rewrite, save without requesting a second source tool', () => {
  for (const file of ['SKILL.md', 'SKILL.en.md', 'SKILL.ja.md', 'SKILL.ko.md']) {
    const skill = readFileSync(new URL(`../workspace/skills/script-rewriter/${file}`, import.meta.url), 'utf8')
    assert.match(skill, /read_episode_script/, file)
    assert.match(skill, /save_script/, file)
    assert.doesNotMatch(skill, /rewrite_to_screenplay/, file)
    assert.ok(skill.indexOf('read_episode_script') < skill.indexOf('save_script'), file)
  }
})

test('read_episode_script returns genre, episode position and the previous episode ending', async () => {
  const series = db.insert(schema.dramas).values({
    title: 'Series context', genre: 'revenge', createdAt: timestamp, updatedAt: timestamp,
  }).returning().get()
  const add = (episodeNumber: number, scriptContent: string | null) => db.insert(schema.episodes).values({
    dramaId: series.id, episodeNumber, title: `${episodeNumber}화`, content: '원문', scriptContent,
    createdAt: timestamp, updatedAt: timestamp,
  }).returning().get()
  const firstEp = add(1, '## S01 | 실내 · 사무실 | 아침\n지수가 서류를 본다.\n\n## S02 | 실내 · 회의실 | 오후\n민준: 그 서류, 누가 줬어?')
  const second = add(2, null)

  const ctx = (id: number) => { const rc = new RequestContext(); rc.set('episodeId', id); return { requestContext: rc } }
  const result = await scriptTools.readEpisodeScript.execute!({}, ctx(second.id)) as Record<string, unknown>
  assert.equal(result.genre, 'revenge')
  assert.equal(result.episode_number, 2)
  assert.equal(result.episode_count, 2)
  assert.equal(result.previous_episode_ending, '## S02 | 실내 · 회의실 | 오후\n민준: 그 서류, 누가 줬어?')

  const first = await scriptTools.readEpisodeScript.execute!({}, ctx(firstEp.id)) as Record<string, unknown>
  assert.equal(first.episode_number, 1)
  assert.ok(!('previous_episode_ending' in first))
})

test('lastSceneOf keeps the final scene and caps its length', async () => {
  const { lastSceneOf } = await import('../src/agents/tools/script-tools.ts')
  assert.equal(lastSceneOf('## S01 | 실외 · 거리 | 밤\n비가 내린다.'), '## S01 | 실외 · 거리 | 밤\n비가 내린다.')
  assert.equal(lastSceneOf('## S01 | a | b\nx\n## S02 | c | d\ny\n'), '## S02 | c | d\ny')
  assert.equal(lastSceneOf('## S01 | a | b\n' + '가'.repeat(2000)).length, 800)
})

test('every localized rewriter skill and prompt carries its beat markers, cliffhanger rules and genre keys', () => {
  // Must match frontend/app/composables/genres.ts GENRE_KEYS.
  const GENRE_KEYS = ['romance', 'revenge', 'thriller', 'fantasy', 'comedy', 'family']
  // Markers must match what each language's storyboard-breaker skill looks for.
  const zhMarkers = ['【开场】', '【触发】', '【高潮】', '【收尾】']
  const cases = [
    { suffix: '', markers: zhMarkers, cliffhanger: /卡点/ },
    { suffix: '.ja', markers: zhMarkers, cliffhanger: /クリフハンガー/ },
    { suffix: '.en', markers: ['[Opening]', '[Trigger]', '[Climax]', '[Resolution]'], cliffhanger: /cliffhanger/i },
    { suffix: '.ko', markers: ['【오프닝】', '【발단】', '【클라이맥스】', '【마무리】'], cliffhanger: /클리프행어/ },
  ]
  for (const { suffix, markers, cliffhanger } of cases) {
    const skill = readFileSync(new URL(`../workspace/skills/script-rewriter/SKILL${suffix}.md`, import.meta.url), 'utf8')
    const prompt = readFileSync(new URL(`../workspace/prompts/script_rewriter${suffix}.md`, import.meta.url), 'utf8')
    for (const marker of markers) {
      assert.ok(skill.includes(marker), `SKILL${suffix} ${marker}`)
      assert.ok(prompt.includes(marker), `prompt${suffix} ${marker}`)
    }
    for (const key of GENRE_KEYS) assert.ok(skill.includes(`\`${key}\``), `SKILL${suffix} ${key}`)
    for (const field of ['genre', 'episode_number', 'previous_episode_ending']) {
      assert.ok(skill.includes(field), `SKILL${suffix} ${field}`)
      assert.ok(prompt.includes(field), `prompt${suffix} ${field}`)
    }
    assert.match(skill, cliffhanger, `SKILL${suffix}`)
  }
})

test('rewrite_to_screenplay also returns series context and no hardcoded Chinese format', async () => {
  const series = db.insert(schema.dramas).values({
    title: 'Rewrite tool context', genre: 'thriller', createdAt: timestamp, updatedAt: timestamp,
  }).returning().get()
  const add = (episodeNumber: number, scriptContent: string | null) => db.insert(schema.episodes).values({
    dramaId: series.id, episodeNumber, title: `${episodeNumber}화`, content: '원문', scriptContent,
    createdAt: timestamp, updatedAt: timestamp,
  }).returning().get()
  add(1, '## S01 | 실내 · 카페 | 낮\n차유경: (웃으며) 궁금한 게 많네요.')
  const second = add(2, null)
  const rc = new RequestContext(); rc.set('episodeId', second.id)
  const result = await scriptTools.rewriteToScreenplay.execute!({}, { requestContext: rc }) as Record<string, unknown>
  assert.equal(result.genre, 'thriller')
  assert.equal(result.episode_number, 2)
  assert.equal(result.previous_episode_ending, '## S01 | 실내 · 카페 | 낮\n차유경: (웃으며) 궁금한 게 많네요.')
  assert.doesNotMatch(String(result.instruction), /内景|外景/)
})

test('short episode format reaches the rewriter and every skill/prompt has short-episode rules', async () => {
  const series = db.insert(schema.dramas).values({
    title: 'Micro drama', genre: 'revenge', episodeFormat: 'short', createdAt: timestamp, updatedAt: timestamp,
  }).returning().get()
  const ep = db.insert(schema.episodes).values({
    dramaId: series.id, episodeNumber: 1, title: '1화', content: '원문', createdAt: timestamp, updatedAt: timestamp,
  }).returning().get()
  const rc = new RequestContext(); rc.set('episodeId', ep.id)
  for (const tool of [scriptTools.readEpisodeScript, scriptTools.rewriteToScreenplay]) {
    const result = await tool.execute!({}, { requestContext: rc }) as Record<string, unknown>
    assert.equal(result.episode_format, 'short')
  }
  const standard = db.insert(schema.dramas).values({ title: 'Standard', createdAt: timestamp, updatedAt: timestamp }).returning().get()
  const stdEp = db.insert(schema.episodes).values({
    dramaId: standard.id, episodeNumber: 1, title: '1화', content: '원문', createdAt: timestamp, updatedAt: timestamp,
  }).returning().get()
  const rc2 = new RequestContext(); rc2.set('episodeId', stdEp.id)
  const std = await scriptTools.readEpisodeScript.execute!({}, { requestContext: rc2 }) as Record<string, unknown>
  assert.ok(!('episode_format' in std))

  for (const suffix of ['', '.en', '.ja', '.ko']) {
    const skill = readFileSync(new URL(`../workspace/skills/script-rewriter/SKILL${suffix}.md`, import.meta.url), 'utf8')
    const prompt = readFileSync(new URL(`../workspace/prompts/script_rewriter${suffix}.md`, import.meta.url), 'utf8')
    assert.match(skill, /episode_format: 'short'/, `SKILL${suffix}`)
    assert.match(skill, /60[-〜]120/, `SKILL${suffix}`)
    assert.match(prompt, /episode_format/, `prompt${suffix}`)
  }
})
