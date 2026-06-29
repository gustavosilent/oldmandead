/**
 * Attaches an IntersectionObserver to an array of elements.
 * Each element starts hidden (opacity-0 translate-y-4) and fades in
 * when it enters the viewport.
 */
export function useScrollReveal() {
  const containerRef = ref<HTMLElement | null>(null)

  onMounted(() => {
    const container = containerRef.value
    if (!container) return

    const targets = container.querySelectorAll<HTMLElement>('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-4')
            entry.target.classList.add('opacity-100', 'translate-y-0')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )

    targets.forEach((el) => {
      el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-4')
      observer.observe(el)
    })

    onUnmounted(() => observer.disconnect())
  })

  return { containerRef }
}
