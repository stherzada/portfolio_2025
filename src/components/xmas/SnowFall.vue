<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { isSnowing, isSnowVisible } from '@/composables/useChristmas'

const GLYPHS = ['*', '·', '❄', '+', '.']

interface Flake {
  x: number
  y: number
  size: number
  speed: number
  drift: number
  phase: number
  glyph: string
  alpha: number
}

const canvasEl = ref<HTMLCanvasElement | null>(null)
let flakes: Flake[] = []
let frame = 0
let lastTime = 0
let width = 0
let height = 0
let color = '#999999'

function resize() {
  const canvas = canvasEl.value
  if (!canvas) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = window.innerWidth
  height = window.innerHeight
  canvas.width = width * dpr
  canvas.height = height * dpr
  canvas.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function spawn(): Flake {
  const size = 10 + Math.random() * 14
  return {
    x: Math.random() * width,
    y: -size,
    size,
    speed: 40 + size * 4 + Math.random() * 30,
    drift: 15 + Math.random() * 25,
    phase: Math.random() * Math.PI * 2,
    glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!,
    alpha: 0.45 + Math.random() * 0.5,
  }
}

function tick(time: number) {
  const canvas = canvasEl.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return

  const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0
  lastTime = time

  if (isSnowing.value) {
    const perSecond = Math.max(20, width / 12)
    let toSpawn = perSecond * dt
    while (toSpawn > 0) {
      if (Math.random() < toSpawn) flakes.push(spawn())
      toSpawn -= 1
    }
  }

  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const t = time / 1000
  flakes = flakes.filter(f => {
    f.y += f.speed * dt
    const x = f.x + Math.sin(t + f.phase) * f.drift
    ctx.globalAlpha = f.alpha
    ctx.font = `${f.size}px 'IBM Plex Mono', ui-monospace, monospace`
    ctx.fillText(f.glyph, x, f.y)
    return f.y < height + f.size
  })
  ctx.globalAlpha = 1

  if (!isSnowing.value && flakes.length === 0) {
    isSnowVisible.value = false
    return
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  // White would vanish on the light theme.
  color = getComputedStyle(document.documentElement).getPropertyValue('--color-neutral').trim() || color
  resize()
  window.addEventListener('resize', resize)
  frame = requestAnimationFrame(tick)
})

onUnmounted(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <canvas ref="canvasEl" class="fixed inset-0 w-screen h-screen pointer-events-none z-[110]" aria-hidden="true" />
</template>
