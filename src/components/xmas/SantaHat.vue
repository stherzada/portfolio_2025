<script setup lang="ts">
defineProps<{ colored: boolean }>()
</script>

<template>
  <svg class="santa-hat" :class="colored ? 'grayscale-0' : 'grayscale'" viewBox="0 0 200 140" aria-hidden="true">
    <path d="M 22 108 C 30 52 78 12 138 14 C 166 15 186 36 192 70 L 178 68 C 172 50 160 40 146 40 C 158 62 168 84 178 108 Z"
      fill="#c62828" />
    <path d="M 146 40 C 160 40 172 50 178 68 L 192 70 C 186 50 172 36 150 34 Z" fill="#8e1b1b" />
    <path d="M 60 104 C 70 70 96 42 132 30" stroke="#e53935" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.6" />
    <rect x="8" y="96" width="184" height="34" rx="17" fill="#f5f5f5" stroke="#d4d4d4" stroke-width="2" />
    <path d="M 22 104 Q 30 100 38 106 Q 48 100 58 106 Q 70 99 80 106 Q 92 100 104 106 Q 116 99 128 106 Q 140 100 152 106 Q 164 99 176 105"
      stroke="#d9d9d9" stroke-width="3" fill="none" stroke-linecap="round" />
    <g class="santa-hat-pompom">
      <circle cx="186" cy="80" r="15" fill="#f5f5f5" stroke="#d4d4d4" stroke-width="2" />
      <circle cx="181" cy="75" r="5" fill="#ffffff" />
    </g>
  </svg>
</template>

<style scoped>
.santa-hat {
  position: absolute;
  /* Tuned to the photo (400x400): brim on the top of the hair, ~ x200 y60. */
  left: 33%;
  top: -10%;
  width: 40%;
  z-index: 30;
  overflow: visible;
  pointer-events: none;
  transform: rotate(11deg);
  transform-origin: 50% 80%;
  transition: filter 0.3s ease-in-out;
}

.santa-hat-pompom {
  transform-origin: 185px 66px;
  animation: pompom-swing 2.8s ease-in-out infinite;
}

@keyframes pompom-swing {
  0%, 100% { transform: rotate(-6deg); }
  50% { transform: rotate(8deg); }
}

@media (prefers-reduced-motion: reduce) {
  .santa-hat-pompom {
    animation: none;
  }
}
</style>
