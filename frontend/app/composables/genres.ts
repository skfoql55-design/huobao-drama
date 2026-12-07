/**
 * Project genres. The stored value (dramas.genre) is a language-neutral key; the script
 * rewriter skill maps each key to its own episode structure and cliffhanger rules.
 */
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export const GENRE_KEYS = ['romance', 'revenge', 'thriller', 'fantasy', 'comedy', 'family'] as const
export type GenreKey = typeof GENRE_KEYS[number]

export const EPISODE_FORMATS = ['standard', 'short'] as const
export type EpisodeFormat = typeof EPISODE_FORMATS[number]

export function useEpisodeFormatOptions() {
  const { t } = useI18n()
  return computed(() => EPISODE_FORMATS.map(f => ({ label: t(`episodeFormat.${f}`), value: f })))
}

export function useGenreOptions() {
  const { t } = useI18n()
  return computed(() => [
    { label: t('genre.none'), value: '' },
    ...GENRE_KEYS.map(k => ({ label: t(`genre.${k}`), value: k })),
  ])
}
