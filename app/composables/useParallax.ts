/**
 * Applies a CSS translateY parallax to a target element as the page scrolls.
 * `factor` controls how much the element moves (0.4 = 40% of scroll distance).
 */
export function useParallax(factor = 0.4) {
  const targetRef = ref<HTMLElement | null>(null)

  onMounted(() => {
    const el = targetRef.value
    if (!el) return

    const onScroll = () => {
      el.style.transform = `translateY(${window.pageYOffset * factor}px)`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onUnmounted(() => window.removeEventListener('scroll', onScroll))
  })

  return { targetRef }
}
