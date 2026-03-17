<template>
  <header class="nav" ref="navEl" :class="{ 'nav--scrolled': scrolled }">
    <div class="nav__inner">
      <!-- Logo -->
      <a href="#hero" class="nav__logo" @click.prevent="scrollTo('#hero')">
        Voidwishes <span class="nav__logo-bracket">/&gt;</span>
      </a>

      <!-- Links -->
      <nav class="nav__links" aria-label="Primary navigation">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="nav__link"
          :class="{ 'nav__link--active': activeSection === item.href.slice(1) }"
          @click.prevent="scrollTo(item.href)"
        >
          {{ item.label }}
          <span class="nav__link-underline"></span>
        </a>
      </nav>

      <!-- CTA -->
      <a href="/resume_mustafa_hussain_syed.pdf" target="_blank" class="btn btn-outline nav__cta" data-hover>
        Résumé
      </a>

      <!-- Mobile toggle -->
      <button class="nav__burger" @click="mobileOpen = !mobileOpen" :aria-expanded="mobileOpen" aria-label="Toggle menu">
        <span class="nav__burger-line" :class="{ open: mobileOpen }"></span>
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="mobile-menu">
      <div v-if="mobileOpen" class="nav__mobile">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="nav__mobile-link"
          @click.prevent="scrollTo(item.href); mobileOpen = false"
        >
          {{ item.label }}
        </a>
        <a href="/resume_mustafa_hussain_syed.pdf" target="_blank" class="btn btn-primary nav__mobile-cta">
          Résumé
        </a>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { useScroll } from '@vueuse/core'

const navEl = ref<HTMLElement | null>(null)
const mobileOpen = ref(false)
const activeSection = ref('hero')

const { y } = useScroll(window)
const scrolled = ref(false)

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

function scrollTo(selector: string) {
  const el = document.querySelector(selector)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function onScroll() {
  scrolled.value = window.scrollY > 60

  // Active section tracking
  const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'certifications', 'contact']
  for (const id of [...sections].reverse()) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= 120) {
      activeSection.value = id
      break
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })

  // Animate nav in after loader
  gsap.fromTo(navEl.value,
    { yPercent: -100, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 3.5 }
  )
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-nav);
  padding: 1.25rem var(--space-2xl);
  transition: background 0.4s var(--ease-out-expo), backdrop-filter 0.4s, padding 0.4s;
}

.nav--scrolled {
  background: rgba(8, 8, 8, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  padding: 0.9rem var(--space-2xl);
}

.nav__inner {
  display: flex;
  align-items: center;
  gap: var(--space-xl);
  max-width: 1400px;
  margin: 0 auto;
}

.nav__logo {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--text-primary);
  white-space: nowrap;
  transition: color 0.25s;
}

.nav__logo:hover { color: var(--accent); }

.nav__logo-bracket {
  color: var(--accent);
}

.nav__links {
  display: flex;
  gap: var(--space-lg);
  margin-left: auto;
}

.nav__link {
  position: relative;
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color 0.25s;
  padding-bottom: 2px;
}

.nav__link:hover,
.nav__link--active {
  color: var(--text-primary);
}

.nav__link-underline {
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s var(--ease-out-expo);
}

.nav__link:hover .nav__link-underline,
.nav__link--active .nav__link-underline {
  transform: scaleX(1);
}

.nav__cta {
  margin-left: auto;
  font-size: 0.8rem;
  padding: 0.6rem 1.4rem;
  white-space: nowrap;
}

.nav__burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;
  gap: 5px;
  width: 32px;
  height: 32px;
  padding: 4px;
}

.nav__burger-line,
.nav__burger-line::before,
.nav__burger-line::after {
  display: block;
  width: 22px;
  height: 1.5px;
  background: var(--text-primary);
  transition: transform 0.35s var(--ease-out-expo), opacity 0.25s;
}

.nav__burger-line {
  position: relative;
}

.nav__burger-line::before,
.nav__burger-line::after {
  content: '';
  position: absolute;
}

.nav__burger-line::before { top: -6px; }
.nav__burger-line::after  { top: 6px; }

.nav__burger-line.open { background: transparent; }
.nav__burger-line.open::before { transform: rotate(45deg) translate(4px, 4px); }
.nav__burger-line.open::after  { transform: rotate(-45deg) translate(4px, -4px); }

/* Mobile menu */
.nav__mobile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-xl) var(--space-lg);
  background: var(--bg-2);
  border-top: 1px solid var(--border);
}

.nav__mobile-link {
  font-size: 1.25rem;
  font-weight: 500;
  color: var(--text-muted);
  transition: color 0.25s;
}

.nav__mobile-link:hover { color: var(--accent); }

.nav__mobile-cta {
  margin-top: var(--space-sm);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.3s, transform 0.3s var(--ease-out-expo);
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

@media (max-width: 900px) {
  .nav__links, .nav__cta { display: none; }
  .nav__burger { display: flex; }
  .nav__logo { margin-right: auto; }
}

@media (max-width: 768px) {
  .nav {
    padding: 1rem var(--space-lg);
  }
}
</style>
