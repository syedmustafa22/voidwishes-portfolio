<template>
  <section id="about" class="section about" ref="sectionEl">
    <span class="section-number">01</span>
    <div class="about__inner">
      <!-- Header -->
      <div class="about__header">
        <div class="clip-wrap">
          <span class="label" ref="labelEl">About /&gt;</span>
        </div>
        <svg class="about__divider-svg" ref="svgEl" viewBox="0 0 800 2" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <line x1="0" y1="1" x2="800" y2="1" stroke="rgba(255,255,255,0.12)" stroke-width="1" ref="lineEl"/>
        </svg>
      </div>

      <!-- Two-column layout: paragraphs left, stats right -->
      <div class="about__body">
        <div class="about__paragraphs">
          <p
            v-for="(para, i) in paragraphs"
            :key="i"
            class="about__para"
            :ref="el => paraRefs[i] = el as HTMLElement"
            v-html="para"
          ></p>
        </div>

        <!-- Stats sidebar -->
        <div class="about__stats" ref="statsEl">
          <div v-for="stat in stats" :key="stat.label" class="about__stat">
            <span class="about__stat-value">{{ stat.value }}</span>
            <span class="about__stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </div>

      <!-- Signature tags -->
      <div class="about__tags" ref="tagsEl">
        <span class="tag" v-for="t in tags" :key="t">{{ t }}</span>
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
const svgEl = ref<SVGElement | null>(null)
const tagsEl = ref<HTMLElement | null>(null)
const statsEl = ref<HTMLElement | null>(null)
const paraRefs = ref<HTMLElement[]>([])

const paragraphs = [
  `I'm a Cybersecurity graduate from <strong>Niagara College Toronto</strong> with a focused specialization in <em>Security Operations (SOC)</em> and <em>Governance, Risk & Compliance (GRC)</em>. I don't just study security—I build labs, hunt threats, and think like both an attacker and a defender. My work is grounded in real detection engineering, not just certifications.`,
  `My hands-on projects span end-to-end attack simulation on isolated virtual networks, custom <strong>Splunk SPL</strong> detections that reconstruct full kill chains, and cloud-native SOC monitoring using <strong>Microsoft Sentinel</strong> and <strong>KQL</strong>. I've deliberately built the same stack enterprises rely on—because day one shouldn't be a learning curve, it should be a head start.`,
  `On the compliance side, I approach <strong>GRC</strong> with the same methodical precision I bring to threat detection. Risk is a framework, not a feeling. Whether it's mapping controls to NIST CSF, documenting incident response procedures, or identifying gaps in an access management model—I think in systems and communicate in clarity.`,
  `What sets me apart is the intersection: I can read a Splunk alert, trace it back to a MITRE technique, document it for a risk register, and present it to a non-technical stakeholder. I'm not just ready for a SOC or GRC role. <em>I'm built for it.</em>`
]

const stats = [
  { value: '2+', label: 'Cloud SOC Labs' },
  { value: '5+', label: 'Security Tools Mastered' },
  { value: 'NIST', label: 'Framework Experience' },
  { value: 'Blue Team', label: 'Core Focus' },
]

const tags = ['SOC Analyst', 'Blue Team', 'GRC', 'Threat Detection', 'SIEM Engineering', 'KQL', 'Microsoft Sentinel', 'Risk Management', 'Python', 'Incident Response']

onMounted(() => {
  if (!sectionEl.value) return

  const ctx = gsap.context(() => {
    // Line draw
    const line = sectionEl.value?.querySelector('.about__divider-svg line')
    if (line) {
      const len = 800
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len })
      gsap.to(line, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionEl.value, start: 'top 75%' }
      })
    }

    // Label
    gsap.from(labelEl.value, {
      opacity: 0,
      y: 24,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' }
    })

    // Paragraphs stagger
    paraRefs.value.forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
        },
        delay: i * 0.08
      })
    })

    // Stats
    const statEls = statsEl.value?.querySelectorAll('.about__stat') ?? []
    gsap.from(statEls, {
      opacity: 0,
      y: 30,
      scale: 0.92,
      duration: 0.7,
      stagger: 0.1,
      ease: 'back.out(1.5)',
      scrollTrigger: { trigger: statsEl.value, start: 'top 85%' }
    })

    // Tags
    const tagEls = tagsEl.value?.querySelectorAll('.tag') ?? []
    gsap.from(tagEls, {
      opacity: 0,
      y: 20,
      scale: 0.9,
      duration: 0.6,
      stagger: 0.08,
      ease: 'back.out(1.5)',
      scrollTrigger: { trigger: tagsEl.value, start: 'top 90%' }
    })
  }, sectionEl.value)

  return () => ctx.revert()
})
</script>

<style scoped>
.about {
  background: var(--bg);
}

.about__inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

.about__header {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.about__divider-svg {
  width: 100%;
  height: 2px;
}

.about__body {
  display: grid;
  grid-template-columns: 1fr 220px;
  gap: var(--space-2xl);
  align-items: start;
}

.about__paragraphs {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.about__para {
  font-size: clamp(1rem, 1.55vw, 1.25rem);
  line-height: 1.8;
  color: var(--text-muted);
  font-weight: 300;
  border-left: 2px solid var(--surface-2);
  padding-left: var(--space-lg);
  transition: border-color 0.3s;
}

.about__para :deep(strong) {
  color: var(--text-primary);
  font-weight: 600;
}

.about__para :deep(em) {
  color: var(--accent);
  font-style: normal;
}

.about__para:hover {
  border-color: var(--accent);
  color: var(--text-primary);
}

/* Stats sidebar */
.about__stats {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  padding-top: 0.3rem;
}

.about__stat {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: var(--space-md);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  transition: border-color 0.3s;
}

.about__stat:hover {
  border-color: var(--accent);
}

.about__stat-value {
  font-family: var(--font-mono);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.about__stat-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text-faint);
}

.about__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
}

@media (max-width: 768px) {
  .about__body {
    grid-template-columns: 1fr;
  }

  .about__stats {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .about__stat {
    flex: 1 1 120px;
  }
}
</style>
