<template>
  <section id="contact" class="section contact" ref="sectionEl">
    <span class="section-number">06</span>
    <div class="contact__inner">
      <div class="contact__heading-wrap">
        <h2
          class="contact__heading"
          ref="headingEl"
          :class="{ 'contact__heading--glitch': glitching }"
          data-text="GET IN TOUCH"
        >
          GET IN TOUCH
        </h2>
      </div>

      <p class="contact__sub" ref="subEl">
        I'm currently open to new opportunities in cybersecurity and IT.<br />
        Let's connect and build something secure together.
      </p>

      <div class="contact__links" ref="linksEl">
        <a href="mailto:mustafa.huss2211@gmail.com" class="contact__email" data-hover>
          <span class="contact__email-label label">Email</span>
          <span class="contact__email-addr">mustafa.huss2211@gmail.com</span>
          <svg class="contact__arrow" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </a>
        <a href="tel:+16473303483" class="contact__email" data-hover>
          <span class="contact__email-label label">Phone</span>
          <span class="contact__email-addr">+1 (647) 330-3483</span>
          <svg class="contact__arrow" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </a>
      </div>

      <div class="contact__social" ref="socialEl">
        <a href="https://github.com/syedmustafa22" target="_blank" class="contact__social-link" data-hover>GitHub</a>
        <span class="contact__social-sep">·</span>
        <a href="https://www.linkedin.com/in/mustafahussainsyed" target="_blank" class="contact__social-link" data-hover>LinkedIn</a>
        <span class="contact__social-sep">·</span>
        <a href="https://www.instagram.com/syeduknow/" target="_blank" class="contact__social-link" data-hover>Instagram</a>
      </div>
    </div>

    <!-- Footer -->
    <footer class="contact__footer">
      <p class="contact__footer-text">
        Designed &amp; built by <span class="highlight">Mustafa Hussain Syed</span> · {{ new Date().getFullYear() }}
      </p>
      <p class="contact__footer-copy">
        <a href="#hero" class="contact__back" @click.prevent="scrollToTop" data-hover>↑ Back to top</a>
      </p>
    </footer>
    <!-- Wave animation at bottom -->
    <div class="contact__wave" aria-hidden="true">
      <svg class="wave-svg" viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path class="wave-path wave-path--1"
          d="M0,60 C180,100 360,20 540,60 C720,100 900,20 1080,60 C1260,100 1350,40 1440,60 L1440,120 L0,120 Z"
          fill="rgba(125,249,160,0.04)"
        />
        <path class="wave-path wave-path--2"
          d="M0,75 C150,40 300,110 480,75 C660,40 840,110 1020,75 C1200,40 1320,90 1440,75 L1440,120 L0,120 Z"
          fill="rgba(125,249,160,0.06)"
        />
        <path class="wave-path wave-path--3"
          d="M0,90 C200,60 400,120 600,90 C800,60 1000,110 1200,85 C1300,72 1380,95 1440,90 L1440,120 L0,120 Z"
          fill="rgba(125,249,160,0.06)"
        />
        <!-- Accent line on top -->  
        <path class="wave-line"
          d="M0,60 C180,100 360,20 540,60 C720,100 900,20 1080,60 C1260,100 1350,40 1440,60"
          fill="none"
          stroke="rgba(125,249,160,0.25)"
          stroke-width="1.2"
        />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const sectionEl = ref<HTMLElement | null>(null)
const headingEl = ref<HTMLElement | null>(null)
const subEl = ref<HTMLElement | null>(null)
const linksEl = ref<HTMLElement | null>(null)
const socialEl = ref<HTMLElement | null>(null)
const glitching = ref(false)

function scrollToTop() {
  document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  if (!sectionEl.value) return
  const ctx = gsap.context(() => {
    // Heading glitch entrance
    ScrollTrigger.create({
      trigger: headingEl.value,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.from(headingEl.value, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          ease: 'power4.out',
          onStart: () => {
            // Trigger glitch bursts
            let count = 0
            const burst = setInterval(() => {
              glitching.value = true
              setTimeout(() => { glitching.value = false }, 80)
              count++
              if (count >= 4) clearInterval(burst)
            }, 180)
          }
        })
      }
    })

    gsap.from(subEl.value, {
      opacity: 0, y: 30, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: subEl.value, start: 'top 85%' }
    })

    gsap.from(linksEl.value?.children ?? [], {
      opacity: 0, x: -40, stagger: 0.15, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: linksEl.value, start: 'top 85%' }
    })

    gsap.from(socialEl.value, {
      opacity: 0, y: 20, duration: 0.6, ease: 'power3.out',
      scrollTrigger: { trigger: socialEl.value, start: 'top 90%' }
    })
  }, sectionEl.value)

  return () => ctx.revert()
})
</script>

<style scoped>
.contact {
  background: var(--bg-2);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 70vh;
  position: relative;
  overflow: hidden;
}

.contact__inner {
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

/* Glitch heading */
.contact__heading {
  font-family: var(--font-serif);
  font-size: clamp(3rem, 10vw, 10rem);
  font-weight: 400;
  line-height: 0.95;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  position: relative;
  display: inline-block;
}

.contact__heading--glitch::before,
.contact__heading--glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.contact__heading--glitch::before {
  color: var(--accent);
  clip-path: polygon(0 30%, 100% 30%, 100% 50%, 0 50%);
  transform: translate(-3px, 2px);
  animation: glitch-a 0.08s steps(1) forwards;
}

.contact__heading--glitch::after {
  color: var(--accent-2);
  clip-path: polygon(0 60%, 100% 60%, 100% 80%, 0 80%);
  transform: translate(3px, -2px);
  animation: glitch-b 0.08s steps(1) forwards;
}

@keyframes glitch-a {
  0%   { transform: translate(-3px, 2px); }
  50%  { transform: translate(3px, -1px); }
  100% { transform: translate(0px, 0px); }
}

@keyframes glitch-b {
  0%   { transform: translate(3px, -2px); }
  50%  { transform: translate(-3px, 1px); }
  100% { transform: translate(0px, 0px); }
}

.contact__sub {
  font-size: clamp(1rem, 1.5vw, 1.2rem);
  color: var(--text-muted);
  line-height: 1.7;
  max-width: 520px;
}

.contact__links {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.contact__email {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-lg) 0;
  border-bottom: 1px solid var(--border);
  transition: border-color 0.3s, padding 0.3s var(--ease-out-expo);
  group: true;
}

.contact__email:hover {
  border-color: var(--accent);
  padding-left: var(--space-md);
}

.contact__email:hover .contact__arrow {
  color: var(--accent);
  transform: translate(4px, -4px) rotate(0deg);
}

.contact__email-label {
  width: 60px;
  flex-shrink: 0;
  color: var(--text-muted);
}

.contact__email-addr {
  flex: 1;
  font-size: clamp(0.95rem, 1.5vw, 1.2rem);
  font-weight: 500;
  color: var(--text-primary);
  transition: color 0.25s;
}

.contact__email:hover .contact__email-addr {
  color: var(--accent);
}

.contact__arrow {
  color: var(--text-muted);
  transition: color 0.25s, transform 0.35s var(--ease-out-expo);
}

.contact__social {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  flex-wrap: wrap;
  width: 100%;
}

.contact__social-link {
  font-size: 0.9rem;
  color: var(--text-muted);
  transition: color 0.25s;
  position: relative;
}

.contact__social-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s var(--ease-out-expo);
}

.contact__social-link:hover {
  color: var(--accent);
}

.contact__social-link:hover::after {
  transform: scaleX(1);
}

.contact__social-sep {
  color: var(--text-faint);
}

/* Footer */
.contact__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-xl) var(--space-2xl);
  border-top: 1px solid var(--border);
  flex-wrap: wrap;
  gap: var(--space-md);
  max-width: 100%;
}

.contact__footer-text {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.contact__back {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  letter-spacing: 0.1em;
  transition: color 0.25s;
}

.contact__back:hover {
  color: var(--accent);
}

@media (max-width: 768px) {
  .contact__footer {
    padding: var(--space-xl) var(--space-lg);
    flex-direction: column;
    text-align: center;
  }

  .contact__email {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-sm);
  }

  .contact__arrow {
    display: none;
  }
}
/* Wave animation */
.contact__wave {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 120px;
  pointer-events: none;
  overflow: hidden;
}

.wave-svg {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 200%;
  height: 100%;
}

.wave-path--1 {
  animation: waveDrift 8s ease-in-out infinite;
}

.wave-path--2 {
  animation: waveDrift 11s ease-in-out infinite reverse;
}

.wave-path--3 {
  animation: waveDrift 14s ease-in-out infinite;
}

.wave-line {
  animation: waveDrift 9s ease-in-out infinite;
}

@keyframes waveDrift {
  0%   { transform: translateX(0); }
  50%  { transform: translateX(-8%); }
  100% { transform: translateX(0); }
}
</style>
