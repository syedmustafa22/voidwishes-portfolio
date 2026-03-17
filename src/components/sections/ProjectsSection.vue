<template>
  <section id="projects" class="section projects" ref="sectionEl">
    <span class="section-number">03</span>
    <div class="projects__inner">
      <div class="projects__header">
        <span class="label" ref="labelEl">Selected Work</span>
        <h2 class="heading-lg" ref="titleEl">Projects</h2>
      </div>

      <div class="projects__list">
        <article
          v-for="(project, pi) in projects"
          :key="pi"
          class="project-card"
          :ref="el => cardRefs[pi] = el as HTMLElement"
          @mousemove="onCardMove($event, pi)"
          @mouseleave="onCardLeave(pi)"
          data-cursor="VIEW"
        >
          <div class="project-card__inner" :ref="el => innerRefs[pi] = el as HTMLElement">
            <!-- Glow accent -->
            <div class="project-card__glow"></div>

            <div class="project-card__meta">
              <span class="project-card__index">{{ String(pi + 1).padStart(2, '0') }}</span>
              <a :href="project.github" target="_blank" class="project-card__link btn btn-outline" data-hover @click.stop>
                GitHub
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </a>
            </div>

            <!-- Category badge -->
            <span class="project-card__category">{{ project.category }}</span>

            <h3 class="project-card__title">{{ project.title }}</h3>
            <p class="project-card__desc">{{ project.description }}</p>

            <!-- Outcome highlight -->
            <div class="project-card__outcome">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
              </svg>
              <span>{{ project.outcome }}</span>
            </div>

            <div class="project-card__tags">
              <span class="tag" v-for="t in project.stack" :key="t">{{ t }}</span>
            </div>
          </div>
        </article>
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
const cardRefs = ref<HTMLElement[]>([])
const innerRefs = ref<HTMLElement[]>([])

const projects = [
  {
    title: 'Cybersecurity Homelab — End-to-End Attack & Detection',
    category: 'SOC | Threat Detection',
    description: 'Built a fully isolated virtual lab replicating a real attacker-vs-defender scenario. The attacker (Kali Linux) delivered a reverse-TCP payload to a Windows 10 endpoint instrumented with Sysmon and Splunk. Successfully detected the full kill chain — from recon and payload delivery to post-exploitation commands — using custom SPL queries that visualized parent/child process relationships and command-line arguments in real time.',
    outcome: 'Full kill-chain detection: recon → delivery → C2 — reconstructed and evidenced in Splunk.',
    stack: ['Kali Linux', 'Windows 10', 'Sysmon', 'Splunk', 'SPL', 'VirtualBox', 'Metasploit'],
    github: 'https://github.com/syedmustafa22/cybersecurity-homelab'
  },
  {
    title: 'Azure SOC Lab — Microsoft Sentinel Threat Monitoring',
    category: 'Cloud SOC | SIEM Engineering',
    description: 'Deployed a Windows 10 honeypot VM in Azure, deliberately exposed to the internet to simulate real-world brute-force and reconnaissance traffic. Configured Microsoft Sentinel with custom KQL-based analytic rules, alert thresholds, and GeoIP enrichment to detect and triage global attack patterns. Built a Power BI threat map dashboard that visualized attacker origins and attack vectors across regions, mirroring an enterprise SOC monitoring workflow.',
    outcome: 'Live threat map with KQL detection rules — mirroring a production-grade Azure SOC environment.',
    stack: ['Microsoft Azure', 'Microsoft Sentinel', 'KQL', 'Power BI', 'GeoIP', 'Log Analytics', 'Azure VM'],
    github: 'https://github.com/syedmustafa22/Azure-Sentinel-SOC-Lab'
  }
]

function onCardMove(e: MouseEvent, index: number) {
  const card = cardRefs.value[index]
  const inner = innerRefs.value[index]
  if (!card || !inner) return

  const rect = card.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5

  gsap.to(inner, {
    rotateX: -y * 8,
    rotateY: x * 8,
    duration: 0.4,
    ease: 'power2.out',
    transformPerspective: 1000,
  })

  const glow = card.querySelector('.project-card__glow') as HTMLElement
  if (glow) {
    glow.style.background = `radial-gradient(400px at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(125,249,160,0.1), transparent 70%)`
  }
}

function onCardLeave(index: number) {
  const inner = innerRefs.value[index]
  if (!inner) return
  gsap.to(inner, {
    rotateX: 0, rotateY: 0,
    duration: 0.7,
    ease: 'elastic.out(1, 0.5)',
  })
  const card = cardRefs.value[index]
  const glow = card?.querySelector('.project-card__glow') as HTMLElement
  if (glow) glow.style.background = 'transparent'
}

onMounted(() => {
  if (!sectionEl.value) return
  const ctx = gsap.context(() => {
    gsap.from([labelEl.value, titleEl.value], {
      opacity: 0, y: 30, stagger: 0.1, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' }
    })

    cardRefs.value.forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 80,
        duration: 0.9,
        ease: 'power3.out',
        delay: i * 0.15,
        scrollTrigger: { trigger: card, start: 'top 88%' }
      })
    })
  }, sectionEl.value)

  return () => ctx.revert()
})
</script>

<style scoped>
.projects {
  background: var(--bg);
}

.projects__inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
}

.projects__header {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.projects__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
  gap: var(--space-xl);
}

.project-card {
  perspective: 1000px;
  cursor: none;
}

.project-card__inner {
  position: relative;
  padding: var(--space-xl);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  overflow: hidden;
  transition: border-color 0.4s;
  will-change: transform;
}

.project-card:hover .project-card__inner {
  border-color: var(--accent);
}

.project-card__glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  transition: background 0.15s;
}

.project-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.project-card__index {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent);
  letter-spacing: 0.15em;
}

.project-card__link {
  font-size: 0.75rem;
  padding: 0.45rem 1rem;
}

.project-card__category {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-faint);
  padding: 0.3rem 0.7rem;
  background: var(--surface-2);
  border-radius: var(--radius-full);
  align-self: flex-start;
}

.project-card__title {
  font-family: var(--font-sans);
  font-size: clamp(1.05rem, 1.7vw, 1.4rem);
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.3;
}

.project-card__desc {
  font-size: 0.875rem;
  line-height: 1.75;
  color: var(--text-muted);
  flex: 1;
}

/* Outcome row */
.project-card__outcome {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.75rem var(--space-md);
  background: var(--accent-dim);
  border: 1px solid rgba(125, 249, 160, 0.2);
  border-radius: var(--radius-md);
  color: var(--accent);
  font-size: 0.82rem;
  line-height: 1.5;
  font-style: italic;
}

.project-card__outcome svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--accent);
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-top: auto;
}
</style>
