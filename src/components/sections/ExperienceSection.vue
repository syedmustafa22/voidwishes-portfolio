<template>
  <section id="experience" class="section experience" ref="sectionEl">
    <span class="section-number">04</span>
    <div class="experience__inner">
      <div class="experience__header">
        <span class="label" ref="labelEl">Work History</span>
        <h2 class="heading-lg" ref="titleEl">Experience</h2>
      </div>

      <div class="experience__timeline">
        <!-- Animated vertical line -->
        <div class="experience__line" ref="lineEl"></div>

        <div
          v-for="(job, ji) in jobs"
          :key="ji"
          class="exp-item"
          :ref="el => itemRefs[ji] = el as HTMLElement"
        >
          <div class="exp-item__dot" :ref="el => dotRefs[ji] = el as HTMLElement">
            <div class="exp-item__dot-inner"></div>
          </div>
          <div class="exp-item__content">
            <div class="exp-item__top">
              <div>
                <h3 class="exp-item__role">{{ job.role }}</h3>
                <p class="exp-item__company">{{ job.company }}</p>
              </div>
              <span class="exp-item__date label">{{ job.date }}</span>
            </div>

            <!-- Impact badges -->
            <div class="exp-item__badges">
              <span
                class="exp-badge"
                v-for="badge in job.badges"
                :key="badge"
              >{{ badge }}</span>
            </div>

            <ul class="exp-item__duties">
              <li v-for="(duty, di) in job.duties" :key="di">{{ duty }}</li>
            </ul>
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
const lineEl = ref<HTMLElement | null>(null)
const itemRefs = ref<HTMLElement[]>([])
const dotRefs = ref<HTMLElement[]>([])

const jobs = [
  {
    role: 'Coffee Specialist / Customer Service Representative',
    company: 'Nespresso',
    date: 'May 2025 – Present',
    badges: ['Transferable: Stakeholder Communication', 'Transferable: Operational Discipline'],
    duties: [
      'Translated complex technical product data (machine specs, extraction profiles, sustainability certifications) into clear, tailored recommendations for diverse customers — mirroring how a SOC analyst must translate threat intelligence into actionable, non-technical stakeholder reports.',
      'Executed daily safety and inventory checklists with zero-deviation discipline, maintaining 100% operational accuracy — directly aligned with the structured control-testing and evidence-gathering mindset core to GRC work.',
      'Enrolled 30+ customers per month in loyalty programs using consultative, trust-based communication, demonstrating the stakeholder engagement skills essential in risk advisory and compliance roles.',
      'Upheld brand and regulatory standards under high-footfall retail conditions, consistently maintaining professional conduct in fast-paced, unpredictable environments.',
    ]
  },
  {
    role: 'Retail Sales Associate',
    company: 'Toronto Blue Jays',
    date: 'Jul 2023 – Jul 2025',
    badges: ['Transferable: Incident-Response Readiness', 'Transferable: High-Pressure Operations'],
    duties: [
      'Operated under sustained high-volume, high-pressure game-day conditions serving thousands of fans — reflecting the composure and rapid decision-making required during live security incidents and SOC escalations.',
      'Independently diagnosed and resolved inventory discrepancies across multiple SKUs, maintaining accurate real-time stock records — mirroring the root-cause analysis and documentation workflows in incident response.',
      'Coordinated cross-functionally with warehouse, management, and event teams in a large-scale enterprise environment, demonstrating the collaborative communication skills essential in multi-team SOC or GRC engagements.',
      'Adapted rapidly to shifting operational demands during sold-out events, reinforcing a mindset of resilience and adaptability under abnormal/high-load conditions.',
    ]
  },
  {
    role: 'Academic Peer Mentor',
    company: 'Niagara College – Toronto',
    date: 'May 2024 – Dec 2024',
    badges: ['Transferable: GRC Documentation', 'Transferable: Structured Risk Communication'],
    duties: [
      'Delivered structured one-on-one mentorship to 15+ international students navigating the transition to Canadian academic and professional environments — developing the structured, policy-aware communication approach valued in GRC report writing and compliance consulting.',
      'Facilitated group workshops on academic success strategies, career planning, and professional communication, creating and maintaining organized session templates and progress records that mirror policy documentation workflows.',
      'Built reusable resource libraries, workshop curricula, and tracking schedules — directly comparable to creating GRC control libraries, risk registers, and compliance monitoring frameworks.',
      'Identified at-risk students through proactive check-ins and escalated concerns to the appropriate academic advisors, demonstrating the risk-identification and escalation protocols central to any governance program.',
    ]
  }
]

onMounted(() => {
  if (!sectionEl.value) return
  const ctx = gsap.context(() => {
    gsap.from([labelEl.value, titleEl.value], {
      opacity: 0, y: 30, stagger: 0.1, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' }
    })

    gsap.fromTo(lineEl.value,
      { scaleY: 0, transformOrigin: 'top' },
      {
        scaleY: 1,
        duration: 2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: lineEl.value,
          start: 'top 75%',
          end: 'bottom 80%',
          scrub: 1
        }
      }
    )

    itemRefs.value.forEach((item, i) => {
      gsap.from(item.querySelector('.exp-item__content'), {
        opacity: 0,
        x: 60,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 85%' }
      })
      gsap.from(dotRefs.value[i], {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: item, start: 'top 85%' }
      })
    })
  }, sectionEl.value)

  return () => ctx.revert()
})
</script>

<style scoped>
.experience {
  background: var(--bg-2);
}

.experience__inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
}

.experience__header {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.experience__timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding-left: 2rem;
}

.experience__line {
  position: absolute;
  left: 7px;
  top: 12px;
  bottom: 12px;
  width: 1px;
  background: linear-gradient(to bottom, var(--accent), var(--accent-2), transparent);
  will-change: transform;
}

.exp-item {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: var(--space-xl);
  padding: var(--space-xl) 0;
  border-bottom: 1px solid var(--border);
}

.exp-item:last-child {
  border-bottom: none;
}

.exp-item__dot {
  position: absolute;
  left: -2rem;
  top: calc(var(--space-xl) + 4px);
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform, opacity;
}

.exp-item__dot-inner {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
}

.exp-item__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  will-change: transform, opacity;
}

.exp-item__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-lg);
  flex-wrap: wrap;
}

.exp-item__role {
  font-size: clamp(1rem, 1.5vw, 1.2rem);
  font-weight: 600;
  color: var(--text-primary);
}

.exp-item__company {
  font-size: 0.9rem;
  color: var(--accent);
  margin-top: 0.25rem;
  font-weight: 500;
}

.exp-item__date {
  white-space: nowrap;
  flex-shrink: 0;
  color: var(--text-muted);
}

/* Impact / transferable skill badges */
.exp-item__badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.exp-badge {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  background: var(--accent-dim);
  border: 1px solid rgba(125, 249, 160, 0.25);
  border-radius: var(--radius-full);
  padding: 0.25rem 0.7rem;
}

.exp-item__duties {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.exp-item__duties li {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.7;
  padding-left: var(--space-md);
  position: relative;
}

.exp-item__duties li::before {
  content: '—';
  position: absolute;
  left: 0;
  color: var(--text-faint);
}
</style>
