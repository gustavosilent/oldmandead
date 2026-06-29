<script setup lang="ts">
const navLinks = [
  { label: 'Tour', href: '#tour' },
  { label: 'Music', href: '#' },
  { label: 'Merch', href: '#merch' },
  { label: 'News', href: '#transmission' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Use', href: '#' },
  { label: 'Contact', href: '#' },
]

const socialIcons = ['share', 'volume_up', 'play_circle']
</script>

<template>
  <footer class="bg-surface-container-lowest py-xl border-t border-white/5">
    <div class="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
      <!-- 3-column grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter items-start">
        <!-- Brand + tagline -->
        <div>
          <h2 class="font-headline-md text-headline-md font-black text-on-surface mb-md">OMD</h2>
          <p class="text-on-surface/50 text-sm max-w-xs font-body-md">
            Forging atmosphere from absolute silence. A performance-driven exploration of post-punk and electronic foundations.
          </p>
        </div>

        <!-- Navigation -->
        <div class="flex flex-col gap-sm">
          <h4 class="font-label-sm text-label-sm text-primary tracking-widest mb-sm uppercase">Navigation</h4>
          <a
            v-for="link in navLinks"
            :key="link.label"
            :href="link.href"
            class="text-on-surface-variant hover:text-primary transition-all hover:translate-x-1 font-label-sm text-label-sm uppercase"
          >
            {{ link.label }}
          </a>
        </div>

        <!-- Legal -->
        <div class="flex flex-col gap-sm">
          <h4 class="font-label-sm text-label-sm text-primary tracking-widest mb-sm uppercase">Legal</h4>
          <a
            v-for="link in legalLinks"
            :key="link.label"
            :href="link.href"
            class="text-on-surface-variant hover:text-primary transition-all hover:translate-x-1 font-label-sm text-label-sm uppercase"
          >
            {{ link.label }}
          </a>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="mt-xl pt-lg border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-md">
        <p class="font-label-sm text-label-sm text-on-surface/30">
          © 2026 OLD MAN DEAD. ALL RIGHTS RESERVED.
        </p>
        <div class="flex gap-lg">
          <span
            v-for="icon in socialIcons"
            :key="icon"
            class="material-symbols-outlined text-on-surface/30 hover:text-primary transition-colors cursor-pointer"
          >
            {{ icon }}
          </span>
        </div>
      </div>
    </div>
  </footer>
</template>
