<template>
  <div class="cursor" ref="cursorEl">
    <div class="cursor__dot" ref="dotEl"></div>
    <div class="cursor__ring" ref="ringEl" :class="{ 'cursor__ring--hover': isHover, 'cursor__ring--text': isText }">
      <span v-if="isText" class="cursor__label">{{ textLabel }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

const dotEl = ref<HTMLElement | null>(null)
const ringEl = ref<HTMLElement | null>(null)
const cursorEl = ref<HTMLElement | null>(null)
const isHover = ref(false)
const isText = ref(false)
const textLabel = ref('')

let xDot = { x: -100, y: -100 }
let xRing = { x: -100, y: -100 }
let dotX: ReturnType<typeof gsap.quickTo>
let dotY: ReturnType<typeof gsap.quickTo>
let ringX: ReturnType<typeof gsap.quickTo>
let ringY: ReturnType<typeof gsap.quickTo>

onMounted(() => {
  if (!dotEl.value || !ringEl.value) return

  dotX = gsap.quickTo(dotEl.value, 'x', { duration: 0.1, ease: 'power3' })
  dotY = gsap.quickTo(dotEl.value, 'y', { duration: 0.1, ease: 'power3' })
  ringX = gsap.quickTo(ringEl.value, 'x', { duration: 0.55, ease: 'power3' })
  ringY = gsap.quickTo(ringEl.value, 'y', { duration: 0.55, ease: 'power3' })

  window.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseenter', onEnter)
  document.addEventListener('mouseleave', onLeave)

  // Detect hoverable elements
  document.addEventListener('mouseover', onElementOver)
  document.addEventListener('mouseout', onElementOut)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseenter', onEnter)
  document.removeEventListener('mouseleave', onLeave)
  document.removeEventListener('mouseover', onElementOver)
  document.removeEventListener('mouseout', onElementOut)
})

function onMouseMove(e: MouseEvent) {
  dotX(e.clientX)
  dotY(e.clientY)
  ringX(e.clientX)
  ringY(e.clientY)
}

function onEnter() {
  if (cursorEl.value) gsap.to(cursorEl.value, { opacity: 1, duration: 0.3 })
}

function onLeave() {
  if (cursorEl.value) gsap.to(cursorEl.value, { opacity: 0, duration: 0.3 })
}

function onElementOver(e: MouseEvent) {
  const target = e.target as HTMLElement
  if (!ringEl.value) return

  const dataLabel = target.closest('[data-cursor]')?.getAttribute('data-cursor')
  if (dataLabel) {
    isText.value = true
    isHover.value = false
    textLabel.value = dataLabel
    gsap.to(ringEl.value, { scale: 2.5, duration: 0.35, ease: 'power3.out' })
    return
  }

  const isLink = target.closest('a, button, [data-hover]')
  if (isLink) {
    isHover.value = true
    isText.value = false
    gsap.to(ringEl.value, { scale: 1.8, duration: 0.35, ease: 'power3.out' })
  }
}

function onElementOut(e: MouseEvent) {
  if (!ringEl.value) return
  const related = e.relatedTarget as HTMLElement
  const stillHovering = related?.closest('a, button, [data-hover], [data-cursor]')
  if (!stillHovering) {
    isHover.value = false
    isText.value = false
    textLabel.value = ''
    gsap.to(ringEl.value, { scale: 1, duration: 0.35, ease: 'power3.out' })
  }
}
</script>

<style scoped>
.cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: var(--z-cursor);
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: difference;
}

.cursor__dot {
  position: absolute;
  top: -4px;
  left: -4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--text-primary);
  will-change: transform;
}

.cursor__ring {
  position: absolute;
  top: -20px;
  left: -20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1.5px solid var(--text-primary);
  will-change: transform;
  transition: background 0.3s, border-color 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cursor__ring--hover {
  background: var(--accent);
  border-color: var(--accent);
  mix-blend-mode: normal;
}

.cursor__ring--text {
  background: var(--accent);
  border-color: var(--accent);
  mix-blend-mode: normal;
}

.cursor__label {
  font-family: var(--font-mono);
  font-size: 0.5rem;
  letter-spacing: 0.1em;
  font-weight: 700;
  color: var(--bg);
  text-transform: uppercase;
  white-space: nowrap;
}
</style>
