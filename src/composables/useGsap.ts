import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Create a scoped GSAP context tied to a Vue component's lifecycle.
 * Automatically reverts (cleans up) animations on unmount.
 */
export function useGsap(scope: () => Element | null) {
  let ctx: gsap.Context | null = null

  onMounted(() => {
    const el = scope()
    if (!el) return
    ctx = gsap.context(() => {}, el)
  })

  onUnmounted(() => {
    ctx?.revert()
  })

  return {
    gsap,
    ScrollTrigger,
  }
}

export { gsap, ScrollTrigger }
