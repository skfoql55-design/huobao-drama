/**
 * 剧本改写 Agent 工具
 * 模块级单例 — episodeId 通过 RequestContext 按请求注入
 */
import { createTool } from '@mastra/core/tools'
import { z } from 'zod'
import { db, schema } from '../../db/index.js'
import { and, eq, isNull } from 'drizzle-orm'
import { now } from '../../utils/response.js'
import { getEpisodeId } from '../context.js'
import { getBannedWords, applyBannedWords } from '../../services/app-settings.js'
import { captureScriptSnapshot } from '../../services/snapshots.js'

/** 屏蔽词规则（随读取工具一起返回给改写 Agent）；没有配置时不返回 */
function bannedWordsPayload() {
  const list = getBannedWords()
  if (!list.length) return {}
  return {
    banned_words: list,
    banned_words_rule: `【屏蔽词规则】剧本中不得出现 banned_words 里的任何词（容易触发后续生图/生视频的内容审核）。
有 replace 的用 replace 代替；没有 replace 的请换一种不含该词的说法表达同样的意思，保持剧情不变。
save_script 会再次检查：有替换词的会被自动替换，无替换词的会被拒绝保存。`,
  }
}

const PREVIOUS_ENDING_MAX_CHARS = 800

/** Last scene of a screenplay (from its final "## " scene header), capped for prompt size. */
export function lastSceneOf(script: string): string {
  const text = script.trim()
  const idx = text.lastIndexOf('\n## ')
  const tail = idx >= 0 ? text.slice(idx + 1) : text
  return tail.length > PREVIOUS_ENDING_MAX_CHARS ? tail.slice(-PREVIOUS_ENDING_MAX_CHARS) : tail
}

/**
 * Series context for the rewriter: project genre, episode position, and how the previous
 * episode ended, so the skill can apply genre structure, open on the last cliffhanger and
 * end on a new one. Fields are omitted when unknown.
 */
async function seriesContext(ep: typeof schema.episodes.$inferSelect) {
  const [drama] = await db.select().from(schema.dramas).where(eq(schema.dramas.id, ep.dramaId))
  const siblings = await db.select().from(schema.episodes)
    .where(and(eq(schema.episodes.dramaId, ep.dramaId), isNull(schema.episodes.deletedAt)))
  const previous = siblings
    .filter(e => e.episodeNumber < ep.episodeNumber)
    .sort((a, b) => b.episodeNumber - a.episodeNumber)[0]
  const previousScript = previous?.scriptContent?.trim()
  return {
    ...(drama?.genre ? { genre: drama.genre } : {}),
    ...(drama?.episodeFormat === 'short' ? { episode_format: 'short' } : {}),
    episode_number: ep.episodeNumber,
    episode_count: siblings.length,
    ...(previousScript ? { previous_episode_ending: lastSceneOf(previousScript) } : {}),
  }
}

const readEpisodeScript = createTool({
  id: 'read_episode_script',
  description: 'Read the script content of the current episode.',
  inputSchema: z.object({}),
  execute: async (_input, context) => {
    const episodeId = getEpisodeId(context?.requestContext)
    if (!episodeId) return { error: 'Missing episodeId in request context' }
    const [ep] = await db.select().from(schema.episodes)
      .where(eq(schema.episodes.id, episodeId))
    if (!ep) return { error: `Episode not found (id=${episodeId})` }
    const content = ep.content || ep.scriptContent
    if (!content) return { error: `Episode has no content (id=${episodeId})` }
    return { content, word_count: content.length, episode_id: episodeId, ...(await seriesContext(ep)), ...bannedWordsPayload() }
  },
})

const rewriteToScreenplay = createTool({
  id: 'rewrite_to_screenplay',
  description: 'Read the original content with formatting instructions for AI rewriting. Use instead of read_episode_script, not after it. This tool does not perform the rewriting.',
  inputSchema: z.object({
    instructions: z.string().optional().describe('Additional rewrite instructions'),
  }),
  execute: async ({ instructions }, context) => {
    const episodeId = getEpisodeId(context?.requestContext)
    if (!episodeId) return { error: 'Missing episodeId in request context' }
    const [ep] = await db.select().from(schema.episodes)
      .where(eq(schema.episodes.id, episodeId))
    if (!ep) return { error: `Episode not found` }
    const source = ep.content || ep.scriptContent
    if (!source) return { error: `Episode has no content to rewrite` }

    return {
      ...bannedWordsPayload(),
      source_content: source,
      ...(await seriesContext(ep)),
      // Language-neutral on purpose: the localized system prompt and script-rewriter skill
      // define the scene-header/dialogue format, beat markers, hook and cliffhanger rules.
      instruction: `Rewrite source_content into a formatted screenplay. Follow the system prompt and the script-rewriter skill exactly: beat markers, scene-header and dialogue format, opening hook, ending cliffhanger, and the genre table when genre is present. If previous_episode_ending is present, open by picking up that ending without a recap. Never invent events that are not in source_content. Write in the content language of the system prompt.
${instructions || ''}`,
    }
  },
})

const saveScript = createTool({
  id: 'save_script',
  description: 'Save the rewritten screenplay content to the current episode.',
  inputSchema: z.object({
    content: z.string().describe('The formatted screenplay content to save'),
  }),
  execute: async ({ content }, context) => {
    const episodeId = getEpisodeId(context?.requestContext)
    if (!episodeId) return { error: 'Missing episodeId in request context' }
    // 屏蔽词兜底：有替换词的自动替换；仍残留无替换词的屏蔽词则拒绝保存，让 Agent 改写后重试
    const checked = applyBannedWords(content)
    if (checked.remaining.length) {
      return {
        error: `剧本中仍包含屏蔽词：${checked.remaining.join('、')}。请把这些词换成不含它们的说法（保持剧情不变）后重新调用 save_script。`,
      }
    }
    await captureScriptSnapshot(episodeId, 'AI 改写前自动备份')
    await db.update(schema.episodes)
      .set({ scriptContent: checked.text, updatedAt: now() })
      .where(eq(schema.episodes.id, episodeId))

    return {
      message: `Script saved`,
      word_count: checked.text.length,
      ...(checked.replaced.length ? { banned_words_replaced: checked.replaced } : {}),
    }
  },
})

export const scriptTools = { readEpisodeScript, rewriteToScreenplay, saveScript }
