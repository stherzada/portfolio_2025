<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useResizeObserver } from '@vueuse/core'

const COLORS = ['red', 'green', 'gold', 'blue'] as const
const SPACING = 30
const SAG = 12

const el = ref<HTMLElement | null>(null)
const width = ref(0)
const unplugged = reactive(new Set<number>())

useResizeObserver(el, entries => {
  width.value = Math.round(entries[0]?.contentRect.width ?? 0)
})

const bulbCount = computed(() => Math.max(3, Math.floor(width.value / SPACING)))
const step = computed(() => width.value / bulbCount.value)

const wirePath = computed(() => {
  const s = step.value
  let d = 'M 0 1'
  for (let i = 0; i < bulbCount.value; i++) {
    d += ` Q ${(i + 0.5) * s} ${SAG} ${(i + 1) * s} 1`
  }
  return d
})

const bulbs = computed(() =>
  Array.from({ length: bulbCount.value }, (_, i) => ({
    x: (i + 0.5) * step.value,
    // Lowest point of each sag (midpoint of the quadratic curve).
    y: (2 + 2 * SAG) / 4,
    color: COLORS[i % COLORS.length],
    delay: `${(i % 3) * 0.5}s`,
  })),
)

function toggle(i: number) {
  if (unplugged.has(i)) unplugged.delete(i)
  else unplugged.add(i)
}
</script>

<template>
  <div ref="el" class="xmas-lights" aria-hidden="true">
    <svg v-if="width" :width="width" height="28" :viewBox="`0 0 ${width} 28`">
      <path :d="wirePath" class="xmas-wire" fill="none" />
      <g v-for="(b, i) in bulbs" :key="i" :transform="`translate(${b.x} ${b.y})`" class="xmas-bulb-group"
        @click="toggle(i)">
        <rect x="-2.5" y="-1" width="5" height="4" rx="1" class="xmas-socket" />
        <ellipse cx="0" cy="8.5" rx="3.6" ry="5.4" class="xmas-bulb"
          :class="[`xmas-${b.color}`, { 'is-off': unplugged.has(i) }]" :style="{ animationDelay: b.delay }" />
      </g>
    </svg>
  </div>
</template>

<style>
/* Not scoped: the dark-mode glow keys off the <html class="dark"> ancestor. */
.xmas-lights {
  position: absolute;
  left: 1.25rem;
  right: 1.25rem;
  top: calc(100% - 1px);
  height: 28px;
  pointer-events: none;
}

.xmas-lights svg {
  display: block;
  overflow: visible;
}

.xmas-wire {
  stroke: var(--color-neutral);
  stroke-width: 1.2;
  opacity: 0.7;
}

.xmas-socket {
  fill: var(--color-neutral);
}

.xmas-bulb-group {
  pointer-events: auto;
  cursor: pointer;
}

.xmas-bulb {
  animation: xmas-twinkle 1.5s ease-in-out infinite;
  transition: fill 0.2s ease;
}

.xmas-red { fill: #e53935; color: #e53935; }
.xmas-green { fill: #2e9d4f; color: #2e9d4f; }
.xmas-gold { fill: #f4b400; color: #f4b400; }
.xmas-blue { fill: #1e88e5; color: #1e88e5; }

.dark .xmas-bulb:not(.is-off) {
  filter: drop-shadow(0 0 3px currentColor) drop-shadow(0 0 6px currentColor);
}

.xmas-bulb.is-off {
  fill: var(--color-base-300);
  animation: none;
  opacity: 1;
}

@keyframes xmas-twinkle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

@media (prefers-reduced-motion: reduce) {
  .xmas-bulb {
    animation: none;
  }
}
</style>
