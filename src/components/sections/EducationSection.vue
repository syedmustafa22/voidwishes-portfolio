<template>
  <section id="education" class="section education" ref="sectionEl">
    <span class="section-number">05</span>
    <div class="education__inner">
      <div class="education__header">
        <span class="label" ref="labelEl">Academic Background</span>
        <h2 class="heading-lg" ref="titleEl">Education</h2>
      </div>

      <div class="education__body">
        <!-- Degree card (left column) -->
        <div class="edu-card" ref="eduCardEl">
          <!-- Glow accent line -->
          <div class="edu-card__accent"></div>

          <div class="edu-card__top">
            <div class="edu-card__icon-wrap">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <span class="edu-card__badge label">Graduated Dec 2024</span>
          </div>

          <div class="edu-card__content">
            <h3 class="edu-card__degree">Computer Programming &amp; Analysis</h3>
            <p class="edu-card__school">Niagara College – Toronto</p>
            <span class="edu-card__date label">May 2023 – Dec 2024</span>
          </div>

          <p class="edu-card__desc">
            Specialized in <strong>Cybersecurity</strong> with hands-on coursework in network security, threat modelling, secure coding, system administration, and applied cryptography. Coursework was deliberately aligned with blue-team operational skills — building the analytical and technical foundation required for SOC Analyst and GRC roles.
          </p>

          <div class="edu-card__highlights">
            <div class="edu-highlight" v-for="h in highlights" :key="h.label">
              <span class="edu-highlight__icon" v-html="h.icon"></span>
              <span class="edu-highlight__label">{{ h.label }}</span>
            </div>
          </div>
        </div>

        <!-- Right column: relevant coursework + achievement -->
        <div class="education__right">
          <div class="edu-coursework" ref="courseworkEl">
            <h3 class="edu-section-label label">Core Coursework</h3>
            <div class="edu-coursework__grid">
              <div
                class="edu-course-pill"
                v-for="(course, ci) in courses"
                :key="ci"
                :ref="el => courseRefs[ci] = el as HTMLElement"
              >
                <span class="edu-course-pill__dot"></span>
                {{ course }}
              </div>
            </div>
          </div>

          <div class="edu-achievement" ref="achieveEl">
            <div class="edu-achievement__header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke-linejoin="round"/>
              </svg>
              <span>Academic &amp; Professional Distinction</span>
            </div>
            <p>Selected as <strong>Academic Peer Mentor</strong> by faculty for demonstrated proficiency in cybersecurity concepts and communication skills — mentoring 15+ international students on academic adaptation and professional development in a Canadian IT context.</p>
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
const eduCardEl = ref<HTMLElement | null>(null)
const courseworkEl = ref<HTMLElement | null>(null)
const achieveEl = ref<HTMLElement | null>(null)
const courseRefs = ref<HTMLElement[]>([])

const highlights = [
  { label: 'Cybersecurity Focus', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>` },
  { label: 'GRC Frameworks', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>` },
  { label: 'Blue Team Operations', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4"/></svg>` },
  { label: 'Peer Mentor Award', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke-linejoin="round"/></svg>` },
]

const courses = [
  'Network Security & Defence',
  'Threat Intelligence & Analysis',
  'Incident Response Fundamentals',
  'Risk Management & GRC',
  'Cloud Security Principles',
  'Security Information & Event Management (SIEM)',
  'Penetration Testing Concepts',
  'Database Security & SQL',
  'Python Scripting for Security',
  'Operating Systems & Hardening',
]

onMounted(() => {
  if (!sectionEl.value) return
  const ctx = gsap.context(() => {
    gsap.from([labelEl.value, titleEl.value], {
      opacity: 0, y: 30, stagger: 0.1, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' }
    })

    gsap.from(eduCardEl.value, {
      opacity: 0,
      x: -60,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: eduCardEl.value, start: 'top 85%' }
    })

    courseRefs.value.forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        scale: 0.85,
        y: 20,
        duration: 0.5,
        ease: 'back.out(1.5)',
        delay: i * 0.06,
        scrollTrigger: { trigger: courseworkEl.value, start: 'top 85%' }
      })
    })

    gsap.from(achieveEl.value, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: achieveEl.value, start: 'top 88%' }
    })
  }, sectionEl.value)

  return () => ctx.revert()
})
</script>

<style scoped>
.education {
  background: var(--bg);
}

.education__inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
}

.education__header {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.education__body {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: var(--space-2xl);
  align-items: start;
}

/* EDU CARD */
.edu-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  padding: var(--space-xl);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: border-color 0.3s;
  top: 0;
}

.edu-card:hover {
  border-color: var(--accent);
}

.edu-card__accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), var(--accent-2), transparent);
}

.edu-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.edu-card__icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  background: var(--accent-dim);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
}

.edu-card__badge {
  background: var(--accent-dim);
  color: var(--accent);
  border: 1px solid rgba(125, 249, 160, 0.25);
  border-radius: var(--radius-full);
  padding: 0.3rem 0.8rem;
  font-size: 0.68rem;
}

.edu-card__content {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.edu-card__degree {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
}

.edu-card__school {
  font-size: 0.9rem;
  color: var(--accent);
  font-weight: 500;
}

.edu-card__date {
  color: var(--text-muted);
  display: block;
  margin-top: 0.2rem;
}

.edu-card__desc {
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.75;
}

.edu-card__desc strong {
  color: var(--text-primary);
}

.edu-card__highlights {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-sm);
}

.edu-highlight {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: var(--surface-2);
  border-radius: var(--radius-md);
  font-size: 0.75rem;
  color: var(--text-muted);
}

.edu-highlight__icon {
  color: var(--accent);
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

/* RIGHT COLUMN */
.education__right {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

.edu-section-label {
  display: block;
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-sm);
  border-bottom: 1px solid var(--border);
}

.edu-coursework__grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.edu-course-pill {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.9rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  font-size: 0.78rem;
  color: var(--text-muted);
  cursor: default;
  transition: border-color 0.25s, color 0.25s, background 0.25s;
  will-change: transform, opacity;
}

.edu-course-pill:hover {
  border-color: var(--accent);
  color: var(--text-primary);
  background: var(--accent-dim);
}

.edu-course-pill__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}

.edu-achievement {
  padding: var(--space-lg);
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.edu-achievement__header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.edu-achievement p {
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.7;
}

.edu-achievement strong {
  color: var(--text-primary);
}

@media (max-width: 900px) {
  .education__body {
    grid-template-columns: 1fr;
  }

  .edu-card__highlights {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
