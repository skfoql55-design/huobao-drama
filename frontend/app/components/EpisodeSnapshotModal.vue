<template>
  <div v-if="open" class="overlay" @click.self="$emit('close')">
    <div class="dialog snapshot-dialog" role="dialog" aria-modal="true">
      <header class="dialog-head">
        <div>
          <h2 class="dialog-title">
            {{ isZh ? (type === 'storyboards' ? '分镜历史版本快照' : '剧本历史版本快照') : isKo ? (type === 'storyboards' ? '스토리보드 버전 스냅샷' : '대본 버전 스냅샷') : (type === 'storyboards' ? 'Storyboard Snapshots' : 'Script Snapshots') }}
          </h2>
          <div class="snapshot-sub">
            {{ isZh ? 'AI 覆盖改写或重拆整集前会自动创建备份（最多保留最近 10 版），回滚前也会自动保存当前状态' : isKo ? 'AI가 덮어쓰거나 전체를 다시 분해하기 전에 자동으로 백업됩니다(최근 10개 보관). 복원 전에도 현재 상태가 자동 저장됩니다' : 'Auto-saved before AI overwrites (keeps latest 10). Restoring also backs up current state.' }}
          </div>
        </div>
        <button class="btn btn-sm ml-auto" :disabled="creating" @click="saveManualSnapshot">
          <Loader2 v-if="creating" :size="12" class="animate-spin" />
          {{ isZh ? '保存当前快照' : isKo ? '현재 스냅샷 저장' : 'Save Snapshot' }}
        </button>
        <button class="btn btn-ghost btn-icon" @click="$emit('close')">
          <X :size="14" />
        </button>
      </header>

      <div class="dialog-body snapshot-body">
        <div v-if="loading" class="snapshot-empty">
          <Loader2 :size="18" class="animate-spin" />
        </div>
        <div v-else-if="!items.length" class="snapshot-empty">
          {{ isZh ? '暂无历史快照记录' : isKo ? '스냅샷 기록이 없습니다' : 'No snapshots yet' }}
        </div>
        <div v-else class="snapshot-list">
          <div v-for="item in items" :key="item.id" class="snapshot-item">
            <div class="snapshot-main">
              <div class="snapshot-line">
                <strong>{{ item.label || (isZh ? '自动快照' : isKo ? '자동 스냅샷' : 'Auto Snapshot') }}</strong>
                <span class="tag mono">
                  {{ type === 'storyboards' ? (isZh ? `${item.count} 镜` : isKo ? `${item.count}샷` : `${item.count} shots`) : (isZh ? `${item.count} 字` : isKo ? `${item.count}자` : `${item.count} chars`) }}
                </span>
                <span class="snapshot-time mono">{{ formatTime(item.created_at) }}</span>
              </div>
              <div v-if="item.summary" class="snapshot-preview">{{ item.summary }}</div>
            </div>
            <button
              class="btn btn-sm"
              :disabled="restoringId === item.id"
              @click="restore(item.id)"
            >
              <Loader2 v-if="restoringId === item.id" :size="11" class="animate-spin" />
              {{ isZh ? '回滚到此版' : isKo ? '이 버전으로 복원' : 'Restore' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Loader2, X } from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import { useI18n } from 'vue-i18n'
import { episodeAPI } from '~/composables/useApi'
import { toastError } from '~/composables/useToast'

const props = defineProps<{
  open: boolean
  episodeId: number
  type: 'script' | 'storyboards'
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'restored'): void
}>()

const { locale } = useI18n()
const isZh = computed(() => String(locale.value || 'zh').startsWith('zh'))
const isKo = computed(() => String(locale.value || '').startsWith('ko'))

const loading = ref(false)
const creating = ref(false)
const restoringId = ref<number | null>(null)
const items = ref<any[]>([])

function formatTime(iso: string): string {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleString()
  } catch {
    return iso
  }
}

async function loadList() {
  if (!props.episodeId) return
  loading.value = true
  try {
    items.value = await episodeAPI.snapshots(props.episodeId, props.type) || []
  } catch (err) {
    toastError(err)
  } finally {
    loading.value = false
  }
}

async function saveManualSnapshot() {
  if (!props.episodeId || creating.value) return
  creating.value = true
  try {
    await episodeAPI.createSnapshot(props.episodeId, props.type, isZh.value ? '手动保存版本' : isKo.value ? '수동 저장 버전' : 'Manual snapshot')
    toast.success(isZh.value ? '已保存当前版本快照' : isKo.value ? '현재 버전 스냅샷을 저장했습니다' : 'Snapshot saved')
    await loadList()
  } catch (err) {
    toastError(err)
  } finally {
    creating.value = false
  }
}

async function restore(snapshotId: number) {
  if (!props.episodeId || restoringId.value) return
  restoringId.value = snapshotId
  try {
    await episodeAPI.restoreSnapshot(props.episodeId, snapshotId)
    toast.success(isZh.value ? '已回滚至所选历史版本' : isKo.value ? '선택한 버전으로 복원했습니다' : 'Snapshot restored')
    emit('restored')
    emit('close')
  } catch (err) {
    toastError(err)
  } finally {
    restoringId.value = null
  }
}

watch(() => [props.open, props.episodeId, props.type], ([isOpen]) => {
  if (isOpen) void loadList()
})
</script>

<style scoped>
.snapshot-dialog {
  width: min(640px, calc(100vw - 32px));
}
.snapshot-sub {
  font-size: 11.5px;
  color: var(--text-2);
  margin-top: 3px;
}
.snapshot-body {
  max-height: min(62vh, 520px);
  overflow-y: auto;
}
.snapshot-empty {
  padding: 36px 16px;
  text-align: center;
  color: var(--text-3);
  font-size: 13px;
  display: flex;
  justify-content: center;
}
.snapshot-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.snapshot-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--bg-1);
}
.snapshot-main {
  flex: 1;
  min-width: 0;
}
.snapshot-line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--text-0);
}
.snapshot-time {
  font-size: 11px;
  color: var(--text-3);
  margin-left: auto;
}
.snapshot-preview {
  margin-top: 4px;
  font-size: 11.5px;
  color: var(--text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
