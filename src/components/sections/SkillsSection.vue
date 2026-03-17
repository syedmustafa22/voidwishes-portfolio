<template>
  <section id="skills" class="section skills" ref="sectionEl">
    <span class="section-number">02</span>
    <div class="skills__inner">
      <div class="skills__header">
        <div class="clip-wrap">
          <span class="label" ref="labelEl">Technical Arsenal</span>
        </div>
        <h2 class="heading-lg skills__title" ref="titleEl">Skills <span class="highlight">&amp;</span> Tools</h2>
      </div>

      <div class="skills__groups">
        <div
          v-for="(group, gi) in skillGroups"
          :key="gi"
          class="skills__group"
          :ref="el => groupRefs[gi] = el as HTMLElement"
        >
          <h3 class="skills__group-title">{{ group.category }}</h3>
          <div class="skills__list">
            <div
              v-for="(skill, si) in group.items"
              :key="si"
              class="skill-card"
              :ref="el => cardRefs.push(el as HTMLElement)"
            >
              <div class="skill-card__icon" v-html="skill.icon"></div>
              <span class="skill-card__name">{{ skill.name }}</span>
              <div class="skill-card__bar">
                <div class="skill-card__bar-fill" :style="{ '--pct': skill.pct + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const sectionEl = ref<HTMLElement | null>(null)
const labelEl = ref<HTMLElement | null>(null)
const titleEl = ref<HTMLElement | null>(null)
const groupRefs = ref<HTMLElement[]>([])
const cardRefs: HTMLElement[] = []

const shieldIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>`
const codeIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>`
const cloudIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/></svg>`
const dbIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5zm0 2c4.42 0 8 1.79 8 4s-3.58 4-8 4-8-1.79-8-4 3.58-4 8-4zm0 16c-4.42 0-8-1.79-8-4v-2.18C5.52 15.12 8.58 16 12 16s6.48-.88 8-2.18V16c0 2.21-3.58 4-8 4z"/></svg>`
const clipIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-2.18c.07-.44.18-.88.18-1.36C18 2.52 15.48 0 12.36 0c-1.5 0-2.86.64-3.86 1.64L4 6H2a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2zM7.83 4.41l2.85-2.85a3.37 3.37 0 012.38-.98A3.64 3.64 0 0116.64 4c0 .47-.09.91-.24 1.32L7.83 4.41z"/></svg>`
const termIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm-9.5 10.5l-1.42 1.42L5.66 12l3.42-3.42L10.5 10l-2 2 2 2zM18.34 12l-3.42 3.42L13.5 14l2-2-2-2 1.42-1.42L18.34 12z"/></svg>`
const globeIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`
const chartIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3v18h18V3H3zm16 16H5V5h14v14zM11 7h2v8h-2V7zM7 11h2v4H7v-4zm8-2h2v6h-2V9z"/></svg>`
const netIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 2a8 8 0 0 1 8 8 8 8 0 0 1-8 8 8 8 0 0 1-8-8 8 8 0 0 1 8-8m0 2a6 6 0 0 0-6 6 6 6 0 0 0 6 6 6 6 0 0 0 6-6 6 6 0 0 0-6-6m0 2a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4z"/></svg>`
const toolIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>`

const skillGroups = [
  {
    category: 'Languages & Query',
    items: [
      { name: 'Python', pct: 85, icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>` },
      { name: 'SQL', pct: 80, icon: dbIcon },
      { name: 'KQL', pct: 82, icon: codeIcon },
      { name: 'Bash / PowerShell', pct: 70, icon: termIcon },
    ]
  },
  {
    category: 'Security & SIEM',
    items: [
      { name: 'Microsoft Sentinel', pct: 84, icon: shieldIcon },
      { name: 'Splunk (SPL)', pct: 80, icon: chartIcon },
      { name: 'Sysmon', pct: 76, icon: shieldIcon },
      { name: 'Threat Analysis', pct: 82, icon: netIcon },
    ]
  },
  {
    category: 'Cloud & Platforms',
    items: [
      { name: 'Microsoft Azure', pct: 80, icon: cloudIcon },
      { name: 'Oracle Cloud (OCI)', pct: 72, icon: cloudIcon },
      { name: 'Power BI', pct: 73, icon: chartIcon },
      { name: 'Log Analytics', pct: 78, icon: dbIcon },
    ]
  },
  {
    category: 'GRC & Compliance',
    items: [
      { name: 'Risk Assessment', pct: 78, icon: clipIcon },
      { name: 'NIST CSF', pct: 76, icon: shieldIcon },
      { name: 'ISO 27001 Awareness', pct: 70, icon: clipIcon },
      { name: 'Incident Response', pct: 82, icon: shieldIcon },
    ]
  },
  {
    category: 'Tools & Practice',
    items: [
      { name: 'Nmap', pct: 76, icon: globeIcon },
      { name: 'Kali Linux', pct: 80, icon: termIcon },
      { name: 'VirtualBox', pct: 82, icon: toolIcon },
      { name: 'Wireshark', pct: 70, icon: netIcon },
    ]
  }
]

onMounted(() => {
  if (!sectionEl.value) return

  const ctx = gsap.context(() => {
    gsap.from([labelEl.value, titleEl.value], {
      opacity: 0, y: 30, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' }
    })

    groupRefs.value.forEach((group, gi) => {
      const cards = group.querySelectorAll('.skill-card')
      gsap.from(cards, {
        opacity: 0,
        y: 50,
        scale: 0.92,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 85%' },
        delay: gi * 0.1
      })

      const bars = group.querySelectorAll('.skill-card__bar-fill')
      gsap.from(bars, {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 80%' }
      })
    })
  }, sectionEl.value)

  return () => ctx.revert()
})
</script>

<style scoped>
.skills {
  background: var(--bg-2);
}

.skills__inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
}

.skills__header {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.skills__title {
  color: var(--text-primary);
}

.skills__groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-xl);
}

.skills__group {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.skills__group-title {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  padding-bottom: var(--space-sm);
  border-bottom: 1px solid var(--border);
}

.skills__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.skill-card {
  display: grid;
  grid-template-columns: 28px 1fr;
  grid-template-rows: auto auto;
  gap: 0.4rem var(--space-sm);
  padding: var(--space-md);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  transition: border-color 0.3s, background 0.3s, transform 0.3s var(--ease-out-expo);
  cursor: default;
}

.skill-card:hover {
  border-color: var(--accent);
  background: var(--accent-dim);
  transform: translateY(-3px);
}

.skill-card__icon {
  grid-row: span 2;
  display: flex;
  align-items: center;
  color: var(--accent);
  opacity: 0.8;
}

.skill-card__name {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);
  align-self: end;
}

.skill-card__bar {
  background: var(--surface-2);
  height: 3px;
  border-radius: var(--radius-full);
  overflow: hidden;
}

.skill-card__bar-fill {
  height: 100%;
  width: var(--pct);
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  border-radius: var(--radius-full);
  will-change: transform;
}
</style>
