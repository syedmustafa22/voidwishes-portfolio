import { ref, onMounted, onUnmounted } from 'vue'

export function useMagnet(strength = 0.4) {
  const el = ref<HTMLElement | null>(null)
  let raf: number

  function onMove(e: MouseEvent) {
    if (!el.value) return
    const rect = el.value.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * strength
    const dy = (e.clientY - cy) * strength
    el.value.style.transform = `translate(${dx}px, ${dy}px)`
  }

  function onLeave() {
    if (!el.value) return
    el.value.style.transform = 'translate(0,0)'
    el.value.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)'
    raf = requestAnimationFrame(() => {
      if (el.value) el.value.style.transition = ''
    })
  }

  onMounted(() => {
    if (!el.value) return
    el.value.addEventListener('mousemove', onMove)
    el.value.addEventListener('mouseleave', onLeave)
  })

  onUnmounted(() => {
    cancelAnimationFrame(raf)
    if (!el.value) return
    el.value.removeEventListener('mousemove', onMove)
    el.value.removeEventListener('mouseleave', onLeave)
  })

  return { el }
}
