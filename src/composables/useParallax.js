import { ref, computed, onMounted, onUnmounted } from 'vue'

export function useParallax(targetRef, speed = 0.06) {
  const offset = ref(0)
  let ticking = false

  const updatePosition = () => {
    ticking = false
    if (!targetRef.value) return

    const rect = targetRef.value.getBoundingClientRect()
    const viewportHeight = window.innerHeight

    if (rect.bottom < -120 || rect.top > viewportHeight + 120) {
      return
    }

    const elementCenter = rect.top + rect.height / 2
    const viewportCenter = viewportHeight / 2
    const rawOffset = (elementCenter - viewportCenter) * speed

    offset.value = Math.max(-35, Math.min(35, rawOffset))
  }

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updatePosition)
      ticking = true
    }
  }

  onMounted(() => {
    updatePosition()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
  })

  const parallaxStyle = computed(() => ({
    transform: `translate3d(0, ${offset.value.toFixed(1)}px, 0)`,
  }))

  return { parallaxStyle }
}