<template>
  <section id="hero" class="hero" ref="heroEl">
    <canvas class="hero__canvas" ref="canvasEl"></canvas>

    <!-- Grid overlay -->
    <div class="hero__grid"></div>

    <div class="hero__vignette"></div>

    <div class="hero__inner">

      <!-- ── LEFT: Text ────────────────────────────────── -->
      <div class="hero__text">

        <div class="clip-wrap" ref="labelEl">
          <span class="label">Cybersecurity Professional</span>
        </div>

        <div class="hero__rule" ref="ruleEl"></div>

        <h1 class="hero__name" ref="nameEl">
          <span class="clip-wrap" v-for="(word, wi) in ['MUSTAFA', 'HUSSAIN', 'SYED']" :key="wi">
            <span class="hero__word">{{ word }}</span>
          </span>
        </h1>

        <p class="hero__tagline" ref="taglineEl">
          Securing systems through detection,<br />
          <em>intelligence, and precision.</em>
        </p>

        <div class="hero__ctas" ref="ctasEl">
          <a href="/resume_mustafa_hussain_syed.pdf" target="_blank" class="btn btn-primary" data-hover>
            <span>Download Résumé</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v8M3 9l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <div class="hero__socials">
            <a href="https://github.com/syedmustafa22" target="_blank" class="hero__social-link" data-hover aria-label="GitHub">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/mustafahussainsyed" target="_blank" class="hero__social-link" data-hover aria-label="LinkedIn">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://www.instagram.com/syeduknow/" target="_blank" class="hero__social-link" data-hover aria-label="Instagram">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <!-- ── RIGHT: Avatar + orbit art ─────────────────── -->
      <div class="hero__avatar-col" ref="avatarWrapEl">

        <!--
          The orbit SVG lives AROUND the avatar frame.
          It is an oversized SVG (larger than the photo) placed
          absolutely, centered on the photo, pointer-events: none.
          It never overlaps the photo content — the avatar frame
          clips its own interior. The SVG arcs exist only in the
          space outside the circular crop.
        -->
        <svg class="hero__orbit" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <!-- Soft gradient along the outer ring -->
            <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stop-color="#7DF9A0" stop-opacity="0"/>
              <stop offset="30%"  stop-color="#7DF9A0" stop-opacity="0.55"/>
              <stop offset="60%"  stop-color="#a8edea" stop-opacity="0.4"/>
              <stop offset="100%" stop-color="#7DF9A0" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="innerOrbitGrad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stop-color="#ffffff"  stop-opacity="0"/>
              <stop offset="40%"  stop-color="#ffffff"  stop-opacity="0.12"/>
              <stop offset="100%" stop-color="#ffffff"  stop-opacity="0"/>
            </linearGradient>
          </defs>

          <!-- Outer orbit ring — dashed, fading gradient stroke -->
          <circle
            cx="250" cy="250" r="224"
            stroke="url(#orbitGrad)"
            stroke-width="0.8"
            stroke-dasharray="6 18"
            class="orbit-ring orbit-ring--outer"
          />

          <!-- Middle ring — solid but very faint -->
          <circle
            cx="250" cy="250" r="196"
            stroke="url(#innerOrbitGrad)"
            stroke-width="0.5"
            stroke-dasharray="2 28"
            class="orbit-ring orbit-ring--mid"
          />

          <!-- Glowing accent node — top of orbit (12 o'clock) -->
          <circle cx="250" cy="26" r="3.5" fill="#7DF9A0" opacity="0.9" class="orbit-node orbit-node--top"/>
          <circle cx="250" cy="26" r="10" fill="#7DF9A0" opacity="0.12" class="orbit-node-halo"/>

          <!-- Small accent at 4 o'clock — lives in corner gap outside avatar crop -->
          <circle cx="444" cy="362" r="2" fill="#a8edea" opacity="0.7" class="orbit-node orbit-node--br"/>

          <!-- Tiny cross-hair at 8 o'clock -->
          <line x1="46" y1="348" x2="58" y2="348" stroke="rgba(125,249,160,0.5)" stroke-width="0.8"/>
          <line x1="52" y1="342" x2="52" y2="354" stroke="rgba(125,249,160,0.5)" stroke-width="0.8"/>

          <!-- Single clean tangent line — bottom-right, outside avatar, pure art -->
          <line
            x1="362" y1="440"
            x2="470" y2="440"
            stroke="rgba(125,249,160,0.22)"
            stroke-width="0.6"
          />
          <line
            x1="420" y1="440"
            x2="420" y2="490"
            stroke="rgba(125,249,160,0.15)"
            stroke-width="0.6"
          />
        </svg>

        <!-- Avatar photo — pristine, no filters -->
        <div class="hero__avatar-frame" ref="avatarEl">
          <img src="/avatar.png" alt="Mustafa Hussain Syed" class="hero__avatar-img" />
        </div>

        <!-- Small floating label — bottom-right of column, outside photo -->
        <div class="hero__avatar-meta">
          <span>MHS</span>
          <span class="hero__avatar-meta-line"></span>
          <span>001</span>
        </div>

      </div>
    </div>

    <!-- Scroll hint -->
    <div class="hero__scroll-hint" ref="scrollHintEl">
      <div class="hero__scroll-line"></div>
      <span class="label">Scroll</span>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import * as THREE from 'three'

const canvasEl     = ref<HTMLCanvasElement | null>(null)
const labelEl      = ref<HTMLElement | null>(null)
const ruleEl       = ref<HTMLElement | null>(null)
const nameEl       = ref<HTMLElement | null>(null)
const taglineEl    = ref<HTMLElement | null>(null)
const ctasEl       = ref<HTMLElement | null>(null)
const scrollHintEl = ref<HTMLElement | null>(null)
const avatarWrapEl = ref<HTMLElement | null>(null)
const avatarEl     = ref<HTMLElement | null>(null)

// ─── Three.js — quiet silver void ─────────────────────────
let renderer: THREE.WebGLRenderer
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let particles: THREE.Points
let animFrame: number
let mouse = { x: 0, y: 0 }

function initThree() {
  const canvas = canvasEl.value!
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  renderer.setSize(window.innerWidth, window.innerHeight)

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 300

  const count = window.innerWidth < 768 ? 600 : 2000
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 800
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

  const mat = new THREE.PointsMaterial({
    color: 0x7DF9A0,
    size: 1.2,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.55,
  })

  particles = new THREE.Points(geo, mat)
  scene.add(particles)

  window.addEventListener('resize', onResize)
  window.addEventListener('mousemove', onMouseMove)
  animate()
}

function animate() {
  animFrame = requestAnimationFrame(animate)
  particles.rotation.y += 0.0002
  particles.rotation.x += 0.00008
  camera.position.x += (mouse.x * 20 - camera.position.x) * 0.02
  camera.position.y += (-mouse.y * 20 - camera.position.y) * 0.02
  camera.lookAt(scene.position)
  renderer.render(scene, camera)
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

function onMouseMove(e: MouseEvent) {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1
  mouse.y = (e.clientY / window.innerHeight) * 2 - 1
}

function destroyThree() {
  cancelAnimationFrame(animFrame)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('mousemove', onMouseMove)
  renderer?.dispose()
}

// ─── GSAP ─────────────────────────────────────────────────
onMounted(() => {
  initThree()

  const words = nameEl.value?.querySelectorAll('.hero__word') ?? []

  gsap.set([labelEl.value, ruleEl.value, words, taglineEl.value, ctasEl.value, scrollHintEl.value], {
    opacity: 0, y: 24,
  })
  gsap.set(avatarWrapEl.value, { opacity: 0, scale: 0.94 })
  gsap.set('.hero__orbit', { opacity: 0 })
  gsap.set('.hero__avatar-meta', { opacity: 0 })

  const tl = gsap.timeline({ delay: 3.2 })

  tl.to(labelEl.value, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
    .to(ruleEl.value,  { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2')
    .to(words, { opacity: 1, y: 0, duration: 0.9,  stagger: 0.1, ease: 'power4.out' }, '-=0.25')
    .to(taglineEl.value, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.55')
    .to(ctasEl.value,    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.5')
    // Avatar fades in gently — no slide, just a slow materialize
    .to(avatarWrapEl.value, { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, '-=0.9')
    // Orbit rings draw in after avatar
    .to('.hero__orbit', { opacity: 1, duration: 1.2, ease: 'power2.out' }, '-=0.6')
    .to('.hero__avatar-meta', { opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4')
    .to(scrollHintEl.value, { opacity: 1, y: 0, duration: 0.5 }, '-=0.4')

  // Orbit rings rotate — slow and meditative
  gsap.to('.orbit-ring--outer', {
    rotation: 360,
    transformOrigin: '250px 250px',
    duration: 60,
    repeat: -1,
    ease: 'none',
    delay: 5.0,
  })
  gsap.to('.orbit-ring--mid', {
    rotation: -360,
    transformOrigin: '250px 250px',
    duration: 40,
    repeat: -1,
    ease: 'none',
    delay: 5.0,
  })

  // Top node breathes
  gsap.to('.orbit-node--top', {
    opacity: 0.35,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 5.2,
  })
  gsap.to('.orbit-node-halo', {
    opacity: 0.35,
    scale: 1.6,
    transformOrigin: '250px 26px',
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 5.2,
  })
  // Corner node pulses
  gsap.to('.orbit-node--br', {
    opacity: 0.2,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 5.5,
  })

  // Avatar very slow gentle bob
  gsap.to(avatarEl.value, {
    y: -7,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 4.8,
  })

  // Scroll line
  gsap.to('.hero__scroll-line', {
    scaleY: 0.3,
    duration: 1.2,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    delay: 4.5,
  })
})

onUnmounted(() => destroyThree())
</script>

<style scoped>
/* ─── Shell ──────────────────────────────────────────────── */
.hero {
  position: relative;
  width: 100%;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--bg);
}

.hero__canvas {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

/* Original grid overlay */
.hero__grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(var(--border) 1px, transparent 1px),
    linear-gradient(90deg, var(--border) 1px, transparent 1px);
  background-size: 80px 80px;
  mask-image: radial-gradient(ellipse 90% 80% at 50% 50%, black 20%, transparent 100%);
}

/* Edge vignette */
.hero__vignette {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(ellipse 130% 110% at 50% 50%, transparent 20%, rgba(0,0,0,0.75) 100%);
}

/* ─── Layout ─────────────────────────────────────────────── */
.hero__inner {
  position: relative;
  z-index: 1;
  padding: 120px clamp(2rem, 5vw, 6rem) 60px;
  max-width: 1440px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xl);
  box-sizing: border-box;
}

/* ─── Text column ────────────────────────────────────────── */
.hero__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  flex: 1;
  min-width: 0;
  max-width: 660px;
}

/* Accent chapter rule */
.hero__rule {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, var(--accent) 0%, rgba(125,249,160,0.2) 60%, transparent 100%);
}

/* ─── Name — clean flush-left stack ─────────────────────── */
.hero__name {
  display: flex;
  flex-direction: column;
  gap: 0;
  font-family: var(--font-serif);
  font-size: clamp(3rem, 6.5vw, 8rem);
  font-weight: 400;
  line-height: 0.9;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: var(--space-xs) 0;
}

.hero__word {
  display: block;
  will-change: transform, opacity;
}

/* ─── Tagline ─────────────────────────────────────────────── */
.hero__tagline {
  font-family: var(--font-sans);
  font-size: clamp(0.95rem, 1.4vw, 1.15rem);
  color: #7a7a7a;
  line-height: 1.7;
  max-width: 360px;
  font-weight: 300;
  letter-spacing: 0.01em;
}

.hero__tagline em {
  color: var(--accent);
  font-style: normal;
}

/* ─── CTAs ───────────────────────────────────────────────── */
.hero__ctas {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  flex-wrap: wrap;
  margin-top: var(--space-sm);
}

.hero__socials { display: flex; gap: var(--space-md); }

.hero__social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.1);
  color: #555;
  transition: border-color 0.25s, color 0.25s, background 0.25s;
}

.hero__social-link:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-dim);
}

/* ─── Avatar column ──────────────────────────────────────── */
.hero__avatar-col {
  position: relative;
  flex-shrink: 0;
  /* give the orbit room above/below by adding vertical padding */
  width: clamp(220px, 26vw, 380px);
  padding: 60px 0;
  will-change: transform, opacity;
}

/* ─── Orbit SVG — lives around the avatar, never clipped ── */
.hero__orbit {
  position: absolute;
  /*
    The orbit SVG viewBox is 500x500.
    We want it centred on the avatar frame.
    The avatar frame is the inner div inside hero__avatar-col
    (it fills the col width). We make the orbit slightly wider
    than the col via negative left/right margins and set its
    height to match, so it truly wraps the circular avatar.
  */
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  will-change: opacity;
}

/* ─── Avatar frame — circular, zero filters ─────────────── */
.hero__avatar-frame {
  position: relative;
  z-index: 1;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  overflow: hidden;
  /* Soft glow backing — NOT on the image, behind it */
  background: radial-gradient(ellipse at center, rgba(125,249,160,0.05) 0%, transparent 70%);
  will-change: transform;
}

.hero__avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
  /* NO FILTERS — preserve the original illustration quality */
}

/* ─── Floating meta label ────────────────────────────────── */
.hero__avatar-meta {
  position: absolute;
  bottom: 10px;
  right: -12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.18em;
  color: rgba(125, 249, 160, 0.45);
  text-transform: uppercase;
  pointer-events: none;
  will-change: opacity;
}

.hero__avatar-meta-line {
  display: block;
  width: 24px;
  height: 1px;
  background: rgba(125,249,160,0.3);
}

/* ─── Scroll hint ────────────────────────────────────────── */
.hero__scroll-hint {
  position: absolute;
  bottom: var(--space-xl);
  left: clamp(2rem, 5vw, 6rem);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  z-index: 2;
}

.hero__scroll-line {
  width: 1px;
  height: 60px;
  background: linear-gradient(transparent, var(--accent));
  transform-origin: top;
  will-change: transform;
}

/* ─── Responsive ─────────────────────────────────────────── */
@media (max-width: 900px) {
  .hero__inner {
    flex-direction: column-reverse;
    align-items: center;
    padding: 100px var(--space-lg) var(--space-2xl);
    gap: var(--space-xl);
  }

  .hero__text {
    align-items: center;
    text-align: center;
    max-width: 100%;
  }

  .hero__tagline { max-width: 100%; }

  .hero__name {
    align-items: center;
    font-size: clamp(2.8rem, 12vw, 5rem);
  }

  .hero__rule {
    background: linear-gradient(90deg, transparent 0%, var(--accent) 50%, transparent 100%);
  }

  .hero__avatar-col {
    width: clamp(180px, 55vw, 280px);
    padding: 40px 0;
  }

  .hero__scroll-hint { left: var(--space-lg); }
}

@media (max-width: 480px) {
  .hero__name { font-size: clamp(2.4rem, 13vw, 3.6rem); }
}
</style>
