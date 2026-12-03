<template>
  <div class="content-panel script-wizard-panel">
    <!-- Step 1 Studio Header Bar -->
    <div class="wizard-step-bar">
      <div class="wizard-step-info">
        <span class="wizard-badge">STEP 01</span>
        <h2 class="wizard-step-title">{{ isZh ? '剧本创作工作台' : t('episode.stage.script') }}</h2>
        <span class="wizard-step-sep" aria-hidden="true" />
        <span class="wizard-step-desc">
          {{ isZh ? '左侧输入故事原文，一键由 AI 拆解场次与镜头动作；或跳过改写直接使用原文' : t('episode.script.emptyDesc') }}
        </span>
      </div>
      <div class="wizard-step-actions">
        <button
          v-if="hasFormattedScript"
          type="button"
          class="btn btn-sm"
          @click="rawCollapsed = !rawCollapsed"
        >
          <Columns2 :size="13" />
          {{ rawCollapsed ? (isZh ? '双栏对照' : isKo ? '2단 비교' : 'Split View') : (isZh ? '专注剧本' : isKo ? '대본 집중' : 'Focus Script') }}
        </button>
        <button v-if="episodeId" type="button" class="btn btn-sm" @click="$emit('openSnapshots')">
          <History :size="13" />
          {{ isZh ? '历史快照' : isKo ? '버전 스냅샷' : 'Snapshots' }}
        </button>
        <button
          type="button"
          class="btn btn-primary btn-sm"
          :disabled="!hasFormattedScript"
          :title="!hasFormattedScript ? (isZh ? '请先完成 AI 改写或点击「直接使用原文」' : isKo ? '먼저 AI 재작성을 완료하거나 「원문 그대로 사용」을 클릭하세요' : '') : ''"
          @click="$emit('nextStep')"
        >
          {{ isZh ? '下一步：角色与场景' : t('episode.prod.assets') }}
          <ArrowRight :size="14" />
        </button>
      </div>
    </div>

    <!-- Full-Bleed Dual Screenplay Studio -->
    <div class="script-dual-grid" :class="{ 'is-single': rawCollapsed && hasFormattedScript }">
      <!-- Left Card: Raw Story Material -->
      <section v-if="!rawCollapsed || !hasFormattedScript" class="card script-pane-card is-source">
        <header class="script-card-head">
          <div class="script-card-title-group">
            <span class="pane-icon-box is-warm">
              <FileText :size="14" />
            </span>
            <div class="pane-title-stack">
              <strong class="script-card-title">{{ t('episode.script.raw') }}</strong>
              <span class="pane-sub">{{ isZh ? '小说章节 · 故事梗概 · 灵感片段' : isKo ? '소설 챕터 · 스토리 개요 · 아이디어 메모' : 'Raw Story Input' }}</span>
            </div>
          </div>
          <div class="script-card-head-right">
            <span v-if="rawLen" class="char-pill">{{ t('episode.script.charCount', { n: rawLen }) }}</span>
            <button
              v-if="!localRaw.trim() && (isZh || isKo)"
              type="button"
              class="btn btn-sm sample-fill-btn"
              @click="fillSampleStory"
            >
              <WandSparkles :size="12" />
              {{ isZh ? '填入示例' : isKo ? '예시 채우기' : 'Fill Example' }}
            </button>
            <button type="button" class="btn btn-sm" :disabled="!localRaw.trim()" @click="$emit('saveRaw')">
              {{ t('common.save') }}
            </button>
          </div>
        </header>

        <div class="script-editor-body">
          <textarea
            class="script-pane-textarea"
            :value="localRaw"
            :placeholder="t('episode.script.rawPlaceholder')"
            @input="$emit('update:localRaw', ($event.target as HTMLTextAreaElement).value)"
          />
        </div>

        <footer class="script-card-foot">
          <button
            type="button"
            class="btn btn-primary"
            :disabled="!localRaw.trim() || running"
            @click="$emit('rewrite')"
          >
            <Loader2 v-if="running && runningType === 'script_rewriter'" :size="14" class="animate-spin" />
            <Sparkles v-else :size="14" />
            {{ hasFormattedScript ? t('episode.script.rewriteAgain') : t('episode.script.startRewrite') }}
          </button>
          <button
            type="button"
            class="btn"
            :disabled="!localRaw.trim() || running"
            @click="$emit('skipRewrite')"
          >
            {{ isZh ? '直接使用原文进入下一步' : t('episode.script.skipRewrite') }}
            <ArrowRight :size="13" />
          </button>
          <span v-if="!localRaw.trim() && (isZh || isKo)" class="foot-inline-tip">
            {{ isZh ? '先在上方粘贴文本即可点亮操作' : isKo ? '위에 텍스트를 붙여넣으면 버튼이 활성화됩니다' : 'Paste text above to enable actions' }}
          </span>
        </footer>
      </section>

      <!-- Right Card: Standard Formatted Screenplay -->
      <section class="card script-pane-card is-target">
        <header class="script-card-head">
          <div class="script-card-title-group">
            <span class="pane-icon-box is-indigo">
              <Sparkles :size="14" />
            </span>
            <div class="pane-title-stack">
              <strong class="script-card-title">{{ isZh ? 'AI 标准分镜剧本' : t('episode.script.rewrite') }}</strong>
              <span class="pane-sub">{{ isZh ? '自动拆解场次、环境、人物对白与镜头动作' : isKo ? '씬, 배경, 대사, 샷 동작을 자동 분해' : 'Formatted Screenplay' }}</span>
            </div>
          </div>
          <div class="script-card-head-right">
            <span v-if="scriptLen" class="tag tag-success">{{ t('episode.script.charCount', { n: scriptLen }) }}</span>
            <span v-else class="tag tag-accent">{{ isZh ? 'AI 自动排版' : isKo ? 'AI 자동 서식' : 'AI Format' }}</span>
            <button
              v-if="!hasFormattedScript && !manualScriptMode"
              type="button"
              class="btn btn-sm"
              @click="manualScriptMode = true"
            >
              <PenLine :size="12" />
              {{ isZh ? '直接手写' : isKo ? '직접 작성' : 'Manual' }}
            </button>
            <button
              v-if="hasFormattedScript"
              type="button"
              class="btn btn-sm"
              @click="$emit('saveScript')"
            >
              {{ t('common.save') }}
            </button>
          </div>
        </header>

        <!-- AI Rewriting Loading State -->
        <div v-if="running && runningType === 'script_rewriter'" class="script-empty-guide is-running">
          <div class="running-pulse-ring">
            <Loader2 :size="26" class="animate-spin" />
          </div>
          <div class="guide-title">{{ agentStepLabel || t('episode.script.rewriting') }}</div>
          <p class="guide-desc">{{ isZh ? 'AI 正在梳理人物关系、拆分场次并生成标准视觉剧本，请稍候…' : isKo ? 'AI가 인물 관계를 정리하고 씬을 나누어 표준 비주얼 대본을 생성하고 있습니다. 잠시만 기다려 주세요…' : '' }}</p>
          <button type="button" class="btn btn-sm" @click="$emit('abort')">{{ t('common.cancel') }}</button>
        </div>

        <!-- Designed Screenplay Blueprint Showcase (When Empty) -->
        <div v-else-if="!hasFormattedScript && !manualScriptMode" class="script-blueprint-stage">
          <div class="blueprint-hero">
            <div class="blueprint-hero-badge">
              <Sparkles :size="20" />
            </div>
            <h3 class="blueprint-hero-title">{{ isZh ? 'AI 智能拆解为标准分镜剧本' : t('episode.script.emptyTitle') }}</h3>
            <p class="blueprint-hero-desc">
              {{ isZh
                ? '在左侧输入小说章节或故事大纲后点击「开始改写」，AI 将自动归纳场次环境、出场角色、景别运镜与人物对白。'
                : t('episode.script.emptyDesc') }}
            </p>
          </div>

          <div class="blueprint-flow">
            <span class="bp-step"><i class="bp-num">1</i>{{ isZh ? '输入故事原文' : isKo ? '스토리 원문 입력' : 'Raw Story' }}</span>
            <ArrowRight :size="13" class="bp-arrow" />
            <span class="bp-step is-hi"><Sparkles :size="12" />{{ isZh ? 'AI 拆解场次与镜头' : isKo ? 'AI가 씬과 샷 분해' : 'AI Rewrite' }}</span>
            <ArrowRight :size="13" class="bp-arrow" />
            <span class="bp-step"><i class="bp-num">2</i>{{ isZh ? '提取角色与分镜' : isKo ? '캐릭터·스토리보드 추출' : 'Assets & Shots' }}</span>
          </div>

          <div class="blueprint-paper">
            <div class="bp-paper-head">
              <span class="bp-scene-tag">{{ isZh ? '第 1 场 · 夜 · 外 · 霓虹雨巷' : isKo ? '제1씬 · 밤 · 실외 · 네온 비 내리는 골목' : 'SCENE 01 · NIGHT · EXT.' }}</span>
              <span class="bp-demo-badge">{{ isZh ? '生成格式示意' : isKo ? '생성 형식 예시' : 'FORMAT PREVIEW' }}</span>
            </div>
            <div class="bp-paper-meta">
              <span><strong>{{ isZh ? '出场角色：' : isKo ? '등장 캐릭터: ' : 'Cast: ' }}</strong>{{ isZh ? '林深（冷峻侦探）、苏晚（神秘委托人）' : isKo ? '임심(냉철한 탐정), 소완(의문의 의뢰인)' : 'Lin Shen, Su Wan' }}</span>
            </div>
            <div class="bp-paper-lines">
              <p class="bp-action">{{ isZh ? '△ 【近景】连绵夜雨敲打透明雨伞，街角霓虹灯牌在积水中映出斑斓倒影。林深站在屋檐下抬起手腕看表。' : isKo ? '△ 【근경】그칠 줄 모르는 밤비가 투명 우산을 두드리고, 길모퉁이 네온 간판이 고인 물 위에 알록달록하게 비친다. 임심이 처마 밑에서 손목을 들어 시계를 본다.' : '△ Close-up: Neon reflections shimmer across rain-soaked pavement.' }}</p>
              <p class="bp-dialogue"><strong>{{ isZh ? '苏晚' : isKo ? '소완' : 'SU WAN' }}</strong>{{ isZh ? '（缓步走近，递出一封火漆信封）：只有你能查清三年前那场失踪案。' : isKo ? '(천천히 다가와 봉랍 봉투를 내밀며): 3년 전 그 실종 사건을 밝혀낼 수 있는 사람은 당신뿐이에요.' : ': Only you can uncover what happened three years ago.' }}</p>
              <p class="bp-action">{{ isZh ? '△ 【特写】林深目光凝住信封上的暗金色家徽，指尖微微收紧。' : isKo ? '△ 【클로즈업】임심의 시선이 봉투 위 암금색 가문 문장에 멈추고, 손끝에 살짝 힘이 들어간다.' : '△ Extreme close-up: His eyes lock onto the crest.' }}</p>
            </div>
          </div>

          <div class="blueprint-foot-cta">
            <span class="dim">{{ isZh ? '已在外部写好标准剧本？' : isKo ? '이미 완성된 형식의 대본이 있나요?' : 'Already have a formatted script?' }}</span>
            <button type="button" class="btn btn-sm" @click="manualScriptMode = true">
              <PenLine :size="12" />
              {{ isZh ? '切换为直接手写 / 粘贴标准剧本' : isKo ? '직접 작성 / 형식화된 대본 붙여넣기로 전환' : 'Write script directly' }}
            </button>
          </div>
        </div>

        <!-- Editable Formatted Screenplay -->
        <template v-else>
          <div class="script-editor-body">
            <textarea
              class="script-pane-textarea is-screenplay"
              :value="localScript"
              :placeholder="t('episode.script.scriptPlaceholder')"
              @input="$emit('update:localScript', ($event.target as HTMLTextAreaElement).value)"
              @blur="$emit('saveScript')"
            />
          </div>
          <footer class="script-card-foot is-right">
            <span class="foot-ready-hint">
              {{ isZh ? '失焦自动保存 · 确认剧本后即可自动提取角色、场景与道具' : isKo ? '포커스를 벗어나면 자동 저장 · 대본 확정 후 캐릭터, 장면, 소품을 자동 추출할 수 있습니다' : '' }}
            </span>
            <button
              type="button"
              class="btn btn-primary"
              :disabled="!localScript.trim()"
              @click="$emit('nextStep')"
            >
              {{ isZh ? '保存并进入下一步：角色与场景' : t('episode.prod.assets') }}
              <ArrowRight :size="14" />
            </button>
          </footer>
        </template>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Columns2, FileText, History, Loader2, PenLine, Sparkles, WandSparkles } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  scriptStep: number
  episodeId: number
  localRaw: string
  localScript: string
  rawContent: string
  scriptContent: string
  rawLen: number
  scriptLen: number
  running: boolean
  runningType: string | null
  agentStepLabel: string
}>()

const emit = defineEmits<{
  (e: 'update:localRaw', v: string): void
  (e: 'update:localScript', v: string): void
  (e: 'saveRaw'): void
  (e: 'saveScript'): void
  (e: 'skipRewrite'): void
  (e: 'rewrite'): void
  (e: 'abort'): void
  (e: 'openSnapshots'): void
  (e: 'nextStep'): void
}>()

const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || 'zh').startsWith('zh'))
const isKo = computed(() => String(locale.value || '').startsWith('ko'))
const rawCollapsed = ref(false)
const manualScriptMode = ref(false)

const hasFormattedScript = computed(() => Boolean(props.localScript?.trim() || props.scriptContent?.trim()))

function fillSampleStory() {
  const sample = `暴雨夜的旧城区霓虹闪烁。私家侦探林深站在“白噪音”咖啡馆屋檐下，手里捏着一枚停在十一点零五分的怀表。
一辆黑色轿车悄然停在积水路边，身穿米色风衣的苏晚撑着黑伞走下车，将一封印有暗金鸢尾花火漆的信封递到林深面前。
“三年前那场美术馆失火案，监控里最后出现的人根本不是馆长。”苏晚声音很轻，却带着不容置疑的冷静。
林深垂眸看着信封里露出的半张旧底片，瞳孔微缩——照片背影里的人，正戴着与他手中一模一样的怀表。`
  const sampleKo = `폭우가 쏟아지는 밤, 구시가지의 네온사인이 번쩍인다. 사립 탐정 임심은 ‘화이트 노이즈’ 카페 처마 밑에 서서 11시 5분에 멈춰 버린 회중시계를 쥐고 있다.
검은 세단 한 대가 물이 고인 길가에 조용히 멈춰 서고, 베이지색 트렌치코트를 입은 소완이 검은 우산을 쓰고 내려 암금색 붓꽃 봉랍이 찍힌 봉투를 임심 앞에 내민다.
“3년 전 미술관 화재 사건, CCTV에 마지막으로 찍힌 사람은 관장이 아니었어요.” 소완의 목소리는 나직했지만 흔들림 없는 냉정함이 배어 있었다.
임심은 봉투 사이로 드러난 낡은 필름 반쪽을 내려다보다 동공이 살짝 수축했다. 사진 속 뒷모습의 남자가 그의 손에 든 것과 똑같은 회중시계를 차고 있었다.`
  emit('update:localRaw', isKo.value ? sampleKo : sample)
}
</script>
