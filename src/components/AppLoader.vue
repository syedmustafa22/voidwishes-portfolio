<template>
  <div class="loader" ref="loaderEl">
    <div class="loader__bg"></div>
    <div class="loader__content">
      <div class="loader__logo" ref="logoEl">
        <span v-for="(char, i) in logoChars" :key="i" class="loader__char" :ref="el => charRefs[i] = el as HTMLSpanElement">{{ char }}</span>
      </div>
      <div class="loader__bar-wrap">
        <div class="loader__bar" ref="barEl"></div>
      </div>
      <span class="loader__count" ref="countEl">0</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'

const loaderEl = ref<HTMLElement | null>(null)
const logoEl = ref<HTMLElement | null>(null)
const barEl = ref<HTMLElement | null>(null)
const countEl = ref<HTMLElement | null>(null)
const charRefs = ref<HTMLSpanElement[]>([])

const logoChars = 'VOIDWISHES'.split('')

const emit = defineEmits<{ (e: 'done'): void }>()

onMounted(() => {
  const tl = gsap.timeline({
    onComplete: () => emit('done')
  })

  // Set initial states
  gsap.set(charRefs.value, { yPercent: 120, opacity: 0 })
  gsap.set(barEl.value, { scaleX: 0, transformOrigin: 'left' })
  gsap.set(countEl.value, { opacity: 0 })

  const counter = { val: 0 }

  tl
    // chars stagger in
    .to(charRefs.value, {
      yPercent: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.04,
      ease: 'power4.out'
    })
    // bar fills
    .to(barEl.value, {
      scaleX: 1,
      duration: 1.2,
      ease: 'power2.inOut'
    }, '-=0.4')
    // counter counts up
    .to(counter, {
      val: 100,
      duration: 1.2,
      ease: 'power2.inOut',
      onStart: () => gsap.set(countEl.value, { opacity: 1 }),
      onUpdate: () => {
        if (countEl.value) countEl.value.textContent = Math.round(counter.val).toString()
      }
    }, '<')
    // exit: chars fly up
    .to(charRefs.value, {
      yPercent: -120,
      opacity: 0,
      duration: 0.5,
      stagger: 0.03,
      ease: 'power3.in'
    }, '+=0.2')
    // curtain slides up
    .to(loaderEl.value, {
      yPercent: -100,
      duration: 0.9,
      ease: 'power4.inOut'
    }, '-=0.3')
})
</script>

<style scoped>
.loader {
  position: fixed;
  inset: 0;
  z-index: var(--z-loader);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}

.loader__bg {
  position: absolute;
  inset: 0;
  background: var(--bg);
}

.loader__content {
  position: relative;
  z-index: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-lg);
}

.loader__logo {
  display: flex;
  gap: 0.08em;
  overflow: hidden;
}

.loader__char {
  display: inline-block;
  font-family: var(--font-serif);
  font-size: clamp(2.5rem, 8vw, 6rem);
  color: var(--text-primary);
  letter-spacing: -0.02em;
  will-change: transform, opacity;
}

.loader__bar-wrap {
  width: clamp(180px, 30vw, 320px);
  height: 1px;
  background: var(--border);
  overflow: hidden;
}

.loader__bar {
  height: 100%;
  background: var(--accent);
  transform-origin: left;
  will-change: transform;
}

.loader__count {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: var(--accent);
}
</style>
