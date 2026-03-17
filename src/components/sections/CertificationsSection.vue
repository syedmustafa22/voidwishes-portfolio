<template>
  <section id="certifications" class="section certs-section" ref="sectionEl">
    <span class="section-number">06</span>
    <div class="certs-section__inner">

      <div class="certs-section__header">
        <span class="label" ref="labelEl">Verified Credentials</span>
        <h2 class="heading-lg" ref="titleEl">Certifications</h2>
      </div>

      <!-- Floating orbit layout container -->
      <div class="certs-grid" ref="gridEl">
        <a
          v-for="(cert, ci) in certs"
          :key="ci"
          :href="cert.link"
          target="_blank"
          rel="noopener noreferrer"
          class="cert-orb"
          :class="[`cert-orb--${cert.accentKey}`, { 'cert-orb--active': activeCert === ci }]"
          :ref="el => certRefs[ci] = el as HTMLElement"
          @mouseenter="activeCert = ci"
          @mouseleave="activeCert = null"
          :aria-label="`View ${cert.name} credential`"
        >
          <!-- Badge image or icon -->
          <div class="cert-orb__badge">
            <img v-if="cert.badge" :src="cert.badge" :alt="cert.name" class="cert-orb__img" />
            <div v-else class="cert-orb__icon" v-html="cert.icon"></div>
          </div>

          <!-- Tooltip card that expands on hover -->
          <div class="cert-orb__tooltip">
            <span class="cert-orb__tooltip-issuer">{{ cert.issuer }}</span>
            <p class="cert-orb__tooltip-name">{{ cert.name }}</p>
            <span class="cert-orb__tooltip-cta">
              Verify credential
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </span>
          </div>

          <!-- Glow ring -->
          <div class="cert-orb__ring"></div>
        </a>
      </div>

      <!-- Stats bar -->
      <div class="certs-stats" ref="statsEl">
        <div class="certs-stats__item" v-for="s in stats" :key="s.label">
          <span class="certs-stats__value">{{ s.value }}</span>
          <span class="certs-stats__label">{{ s.label }}</span>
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
const gridEl = ref<HTMLElement | null>(null)
const statsEl = ref<HTMLElement | null>(null)
const certRefs = ref<HTMLElement[]>([])
const activeCert = ref<number | null>(null)

const certs = [
  {
    name: 'Google Cybersecurity Professional Certificate V2',
    issuer: 'Google / Coursera',
    badge: '/cert-google.png',
    icon: null,
    accentKey: 'google',
    link: 'https://coursera.org/share/a650c5a9bd752698d12d77a34943efed'
  },
  {
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    badge: '/cert-comptia.png',
    icon: null,
    accentKey: 'comptia',
    link: 'https://www.credly.com/badges/16ae9e1d-4c6a-44b8-966b-9e1dd9db6901/linked_in_profile'
  },
  {
    name: 'SC-900: Microsoft Certified — Security, Compliance & Identity Fundamentals',
    issuer: 'Microsoft',
    badge: '/cert-sc900.png',
    icon: null,
    accentKey: 'microsoft',
    link: 'https://learn.microsoft.com/api/credentials/share/en-us/SyedMustafaHussain22/E777C00C976AD32?sharingId=ECBACCD6B66331BC'
  },
  {
    name: 'AZ-900: Microsoft Certified — Azure Fundamentals',
    issuer: 'Microsoft',
    badge: '/cert-az900.png',
    icon: null,
    accentKey: 'azure',
    link: 'https://learn.microsoft.com/api/credentials/share/en-us/SyedMustafaHussain22/DFEE48B0B5C1B3BE?sharingId=ECBACCD6B66331BC'
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 — Observability Professional',
    issuer: 'Oracle',
    badge: '/cert-oracle-obs.png',
    icon: null,
    accentKey: 'oracle',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=AB4C04F43C62AED33B1EA23650F71CC70C48FF1F4AE4957B21EB22590646E91A'
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 — Certified Generative AI Professional',
    issuer: 'Oracle',
    badge: '/cert-oracle-genai.png',
    icon: null,
    accentKey: 'oracle',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=C1AA06FB6FF982C438B494DED0B4F0104E71F7B147EDA0D74CFD056842B560F0'
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 — Certified Architect Associate',
    issuer: 'Oracle',
    badge: '/cert-oracle-arch.png',
    icon: null,
    accentKey: 'oracle',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=C8D7774FBAC67FBA3C971F94A2D9FAB19992A664A73DFAA92B5CBA06667D3F1E'
  },
  {
    name: 'ISO/IEC 27001:2022 Lead Auditor',
    issuer: 'Credly',
    badge: '/cert-iso27001.png',
    icon: null,
    accentKey: 'iso',
    link: 'https://www.credly.com/badges/d17e08f8-a70c-46fe-ba66-57e33fb66684/linked_in_profile'
  },
]

const stats = [
  { value: '8', label: 'Certifications' },
  { value: '4', label: 'Issuers' },
  { value: 'ISO 27001', label: 'GRC Standard' },
]

onMounted(() => {
  if (!sectionEl.value) return
  const ctx = gsap.context(() => {
    gsap.from([labelEl.value, titleEl.value], {
      opacity: 0, y: 30, stagger: 0.1, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: sectionEl.value, start: 'top 80%' }
    })

    certRefs.value.forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 60, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'back.out(1.3)',
          delay: i * 0.09,
          scrollTrigger: { trigger: gridEl.value, start: 'top 85%' }
        }
      )
    })

    gsap.from(statsEl.value?.children ?? [], {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: statsEl.value, start: 'top 90%' }
    })
  }, sectionEl.value)

  return () => ctx.revert()
})
</script>

<style scoped>
.certs-section {
  background: var(--bg-2);
  overflow: hidden;
}

.certs-section__inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
}

.certs-section__header {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

/* ── Cert grid ─────────────────────────────────── */
.certs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}

/* Individual cert orb card */
.cert-orb {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-xl) var(--space-lg);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  cursor: pointer;
  text-decoration: none;
  overflow: hidden;
  transition: transform 0.35s var(--ease-out-expo), border-color 0.3s;
  will-change: transform;
  gap: var(--space-md);
}

.cert-orb:hover {
  transform: translateY(-8px) scale(1.02);
}

/* Accent colours per issuer */
.cert-orb--google:hover   { border-color: #4285F4; }
.cert-orb--comptia:hover  { border-color: #e83e3e; }
.cert-orb--microsoft:hover { border-color: #00a4ef; }
.cert-orb--azure:hover    { border-color: #0089d6; }
.cert-orb--oracle:hover   { border-color: #e2440a; }
.cert-orb--iso:hover      { border-color: var(--accent); }

.cert-orb--google .cert-orb__ring   { border-color: rgba(66, 133, 244, 0.2); }
.cert-orb--comptia .cert-orb__ring  { border-color: rgba(232, 62, 62, 0.2); }
.cert-orb--microsoft .cert-orb__ring { border-color: rgba(0, 164, 239, 0.2); }
.cert-orb--azure .cert-orb__ring    { border-color: rgba(0, 137, 214, 0.2); }
.cert-orb--oracle .cert-orb__ring   { border-color: rgba(226, 68, 10, 0.2); }
.cert-orb--iso .cert-orb__ring      { border-color: rgba(125, 249, 160, 0.2); }

/* Oracle badges — keep original colors, completely transparent background, scaled very large */
.cert-orb--oracle .cert-orb__badge {
  background: transparent;
  width: 320px;
  height: 320px;
}

/* Animated glow ring */
.cert-orb__ring {
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  border: 1px solid transparent;
  transition: border-color 0.3s, box-shadow 0.3s;
  pointer-events: none;
}

.cert-orb:hover .cert-orb__ring {
  box-shadow: 0 0 30px -8px currentColor;
}

/* Badge / icon area — uniform large size, centered */
.cert-orb__badge {
  width: 220px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-bottom: auto; /* Pushes the text to the bottom, keeping images vertically centered in their allotted space */
}

.cert-orb__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 4px 12px rgba(0,0,0,0.3));
  transition: transform 0.35s var(--ease-out-expo);
}

.cert-orb:hover .cert-orb__img {
  transform: scale(1.1) rotate(-2deg);
}

.cert-orb__icon {
  color: var(--accent);
  opacity: 0.8;
}

/* Tooltip card content */
.cert-orb__tooltip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
  margin-top: auto; /* Aligns text block to the bottom consistently */
  height: 100px; /* Fixed height for text area so cards align perfectly */
  justify-content: flex-end;
}

.cert-orb__tooltip-issuer {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.cert-orb__tooltip-name {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.4;
}

.cert-orb__tooltip-cta {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.68rem;
  font-family: var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--accent);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.25s, transform 0.25s;
}

.cert-orb:hover .cert-orb__tooltip-cta {
  opacity: 1;
  transform: translateY(0);
}

/* Stats bar */
.certs-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--border);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.certs-stats__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: var(--space-lg);
  background: var(--surface);
  transition: background 0.25s;
}

.certs-stats__item:hover {
  background: var(--accent-dim);
}

.certs-stats__value {
  font-family: var(--font-mono);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.certs-stats__label {
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-faint);
}

/* Responsive */
@media (max-width: 1100px) {
  .certs-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .certs-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .certs-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .certs-grid {
    grid-template-columns: 1fr;
  }
}
</style>
