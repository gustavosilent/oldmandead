<script setup lang="ts">
const heroImageSrc = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl8Hgt5jWAIdKYJA-qFW4PKtimN4bO27QBa-2XGgviKGNyygtknSq3Z7AgjFP1G_day9DvtEzXES76qeL988VSDqFVtk_SpfzzUcPPSiiR1WSrkx-64QNLI4bTMXQ5BZy94rUGp6yamgZz2jEWmk2LVqRTQXTa0wep4hELFiqnJQa_i3ItCEApJ002X7KvWG-Fjo7QR5BL57QdnjL5R9s9wdnxc-4DTdHrKkZKz9XtSwsYjZURRJxD-x9LhhmHPwLOyeppwm_o'

const { targetRef } = useParallax(0.4)
</script>

<template>
  <section class="relative h-screen flex items-center overflow-hidden">
    <!-- Full-bleed background image with parallax -->
    <div class="absolute inset-0 z-0">
      <div
        ref="targetRef"
        class="w-full h-full bg-cover bg-center opacity-60"
        :style="{ backgroundImage: `url('${heroImageSrc}')` }"
        role="img"
        aria-label="A moody cinematic photograph of a post-punk band performing on stage with electric red laser beams"
      />
      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop w-full">
      <!-- Eyebrow -->
      <p class="font-label-sm text-label-sm text-primary mb-md tracking-[0.3em] animate-pulse uppercase">
        Established 2023
      </p>

      <!-- Hero title -->
      <h1 class="font-headline-xl text-[64px] md:text-[120px] leading-none mb-lg drop-shadow-2xl uppercase text-on-background">
        OLD<br />MAN<br />DEAD
      </h1>

      <!-- CTA + social row -->
      <div class="flex flex-col md:flex-row md:items-center gap-md">
        <button class="accent-gradient group flex items-center gap-sm px-xl py-md font-label-sm text-label-sm font-bold text-white tracking-widest hover:shadow-[0_0_30px_rgba(230,0,57,0.3)] transition-all w-fit">
          LATEST RELEASE
          <AppIcon name="arrow_forward" size="md" class="group-hover:translate-x-1 transition-transform" />
        </button>

        <div class="flex items-center gap-md px-md">
          <span class="text-on-surface/50 font-label-sm text-label-sm">LIKE IS WAS YESTERDAY —</span>
          <div class="flex gap-sm">
            <!-- URL'S TO STREAMING -->
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
