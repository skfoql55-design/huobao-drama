import { Hono } from 'hono'
import { eq, and } from 'drizzle-orm'
import { db, getInsertId, schema } from '../db/index.js'
import { success, created, badRequest, notFound, now } from '../utils/response.js'
import { toSnakeCase } from '../utils/transform.js'
import { getContentLanguage } from '../services/app-settings.js'

// Korean display text for the built-in presets. Applied on read only, and only while the
// stored name/description is still the untouched Chinese seed text, so user edits win.
const KO_SEED_TEXT: Record<string, { name: [string, string]; description: [string, string] }> = {
  '3d': { name: ['3D 漫剧', '3D 애니'], description: ['游戏引擎级 3D 渲染，半写实角色，当前短剧主流的 3D 漫剧质感', '게임 엔진급 3D 렌더링, 반실사 캐릭터. 요즘 숏드라마에서 가장 흔한 3D 애니 질감'] },
  anime: { name: ['日漫赛璐璐', '일본 애니 셀화'], description: ['日式赛璐璐动画风格', '일본식 셀 애니메이션 스타일'] },
  ghibli: { name: ['吉卜力手绘', '지브리 손그림'], description: ['吉卜力手绘治愈风', '지브리풍의 따뜻한 손그림 스타일'] },
  watercolor: { name: ['水彩绘本', '수채화 그림책'], description: ['水彩插画质感', '수채화 일러스트 질감'] },
  comic: { name: ['美式漫画', '미국 코믹스'], description: ['美式漫画粗线条风格', '굵은 선의 미국 코믹스 스타일'] },
  guofeng: { name: ['国风 2.5D', '중국풍 2.5D'], description: ['国风动画/仙侠剧质感，2.5D 半写实', '중국풍 애니·선협물 질감, 2.5D 반실사'] },
  webtoon: { name: ['韩系网漫', '한국 웹툰'], description: ['韩国条漫/网漫精致上色风', '섬세한 채색의 한국 웹툰 스타일'] },
  noir: { name: ['黑白漫画', '흑백 만화'], description: ['黑白漫/ Noir 高对比墨水风', '흑백 만화·누아르풍의 고대비 잉크 스타일'] },
}

function localizeSeedText<T extends { value: string; name: string; description: string | null }>(row: T): T {
  if (getContentLanguage() !== 'ko') return row
  const ko = KO_SEED_TEXT[row.value]
  if (!ko) return row
  return {
    ...row,
    name: row.name === ko.name[0] ? ko.name[1] : row.name,
    description: row.description === ko.description[0] ? ko.description[1] : row.description,
  }
}

const app = new Hono()

const VALUE_PATTERN = /^[a-z0-9][a-z0-9-]*$/

// GET /style-presets — 默认只返回启用项，?all=1 返回全部
app.get('/', async (c) => {
  const all = c.req.query('all') === '1'
  const rows = await db.select().from(schema.stylePresets)
  const filtered = all ? rows : rows.filter(r => r.isActive)
  filtered.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0) || a.id - b.id)
  return success(c, filtered.map(r => toSnakeCase(localizeSeedText(r))))
})

// POST /style-presets — 新增风格预设
app.post('/', async (c) => {
  const body = await c.req.json()
  if (!body.name?.trim()) return badRequest(c, '风格名称必填')
  if (!body.value?.trim()) return badRequest(c, '风格 key 必填')
  if (!VALUE_PATTERN.test(body.value.trim())) return badRequest(c, '风格 key 仅支持小写字母、数字、中划线')
  if (!body.prompt?.trim()) return badRequest(c, '提示词片段必填')

  const value = body.value.trim()
  const [dup] = await db.select().from(schema.stylePresets)
    .where(eq(schema.stylePresets.value, value))
  if (dup) return badRequest(c, '风格 key 已存在')

  const ts = now()
  const res = await db.insert(schema.stylePresets).values({
    name: body.name.trim(),
    value,
    prompt: body.prompt.trim(),
    description: body.description || null,
    sortOrder: Number(body.sort_order ?? body.sortOrder ?? 0),
    isActive: body.is_active === false || body.is_active === 0 ? false : true,
    createdAt: ts,
    updatedAt: ts,
  })
  const [row] = await db.select().from(schema.stylePresets)
    .where(eq(schema.stylePresets.id, getInsertId(res)))
  return created(c, toSnakeCase(row))
})

// PUT /style-presets/:id — 更新（value 创建后不可修改）
app.put('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json()
  const [row] = await db.select().from(schema.stylePresets)
    .where(eq(schema.stylePresets.id, id))
  if (!row) return notFound(c, '风格预设不存在')

  const updates: Record<string, any> = { updatedAt: now() }
  if (body.name !== undefined) updates.name = String(body.name).trim()
  if (body.prompt !== undefined) updates.prompt = String(body.prompt).trim()
  if (body.description !== undefined) updates.description = body.description || null
  if (body.sort_order !== undefined || body.sortOrder !== undefined) {
    updates.sortOrder = Number(body.sort_order ?? body.sortOrder)
  }
  if (body.is_active !== undefined || body.isActive !== undefined) {
    const v = body.is_active ?? body.isActive
    updates.isActive = !(v === false || v === 0)
  }
  await db.update(schema.stylePresets).set(updates)
    .where(eq(schema.stylePresets.id, id))
  return success(c)
})

// DELETE /style-presets/:id — 硬删除（已使用此风格的项目保留 key，无害）
app.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  await db.delete(schema.stylePresets).where(eq(schema.stylePresets.id, id))
  return success(c)
})

export default app
