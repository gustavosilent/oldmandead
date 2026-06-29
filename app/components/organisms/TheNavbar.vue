<script setup lang="ts">
const isScrolled = ref(false)
const mobileOpen = ref(false)

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 50
  }, { passive: true })
})

const navLinks = [
  { label: 'MUSIC', href: '#', active: true },
  { label: 'MERCH', href: '#merch' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'TRANSMISSION', href: '#transmission' },
  { label: 'TOUR', href: '#tour' },
]
</script>

<template>
  <nav
    :class="[
      'fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10 transition-all duration-300',
      isScrolled ? 'shadow-xl shadow-primary/5' : '',
    ]"
  >
    <div class="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop h-20 flex items-center justify-between">
      <!-- Brand -->
      <a
        href="#"
        class="font-headline-md text-headline-md font-bold tracking-tighter text-primary"
      >
        OMD
      </a>

      <!-- Desktop links -->
      <div class="hidden md:flex items-center space-x-lg">
        <a
          v-for="link in navLinks"
          :key="link.label"
          :href="link.href"
          :class="[
            'font-label-sm text-label-sm font-medium transition-colors',
            link.active
              ? 'text-primary font-bold border-b-2 border-primary pb-1'
              : 'text-on-surface/70 hover:text-on-surface',
          ]"
        >
          {{ link.label }}
        </a>
      </div>

      <!-- Mobile toggle -->
      <button
        class="md:hidden text-on-surface hover:text-primary transition-colors"
        @click="mobileOpen = !mobileOpen"
        aria-label="Toggle menu"
      >
        <AppIcon :name="mobileOpen ? 'close' : 'menu'" size="lg" />
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="slide-down">
      <div
        v-if="mobileOpen"
        class="md:hidden bg-background/95 backdrop-blur-xl border-b border-white/10 px-margin-mobile py-6 flex flex-col gap-6"
      >
        <a
          v-for="link in navLinks"
          :key="link.label"
          :href="link.href"
          :class="[
            'font-label-sm text-label-sm transition-colors',
            link.active ? 'text-primary font-bold' : 'text-on-surface/70',
          ]"
          @click="mobileOpen = false"
        >
          {{ link.label }}
        </a>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
