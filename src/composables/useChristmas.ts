import { onMounted, onUnmounted, ref } from 'vue'
import { isTypingTarget } from './useTerminal'
import { prefersReducedMotion } from './useReducedMotion'

// Dec 1–26 by the visitor's local date; `?xmas=1` / `?xmas=0` force it for testing.
function computeSeason(): boolean {
  if (typeof window === 'undefined') return false
  const override = new URLSearchParams(window.location.search).get('xmas')
  if (override === '1') return true
  if (override === '0') return false
  const now = new Date()
  return now.getMonth() === 11 && now.getDate() <= 26
}

// Decided once per page load: decorations shouldn't pop in/out at midnight.
export const isChristmasSeason = computeSeason()

const SNOW_DURATION_MS = 6000

export const isSnowing = ref(false)
// Stays true after spawning stops, until the last flake has fallen.
export const isSnowVisible = ref(false)

let snowTimeout: ReturnType<typeof setTimeout> | null = null

export function letItSnow() {
  if (prefersReducedMotion()) return
  isSnowing.value = true
  isSnowVisible.value = true
  if (snowTimeout) clearTimeout(snowTimeout)
  snowTimeout = setTimeout(() => {
    isSnowing.value = false
    snowTimeout = null
  }, SNOW_DURATION_MS)
}

const SECRET_WORD = 'natal'

export function useChristmasCode() {
  let position = 0

  const handleKeydown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (isTypingTarget(event.target)) return
    const key = event.key.toLowerCase()

    if (key === SECRET_WORD[position]) {
      position += 1
      if (position === SECRET_WORD.length) {
        position = 0
        letItSnow()
      }
    } else {
      position = key === SECRET_WORD[0] ? 1 : 0
    }
  }

  onMounted(() => window.addEventListener('keydown', handleKeydown))
  onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
}
