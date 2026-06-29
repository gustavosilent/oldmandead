<script setup lang="ts">
defineProps<{
  date: string
  headline: string
  excerpt: string
  href?: string
  imageSrc?: string
  imageAlt?: string
}>()
</script>

<template>
  <div class="glass-card group flex flex-col md:flex-row overflow-hidden h-fit" data-reveal>
    <!-- Optional image -->
    <div
      v-if="imageSrc"
      class="w-full md:w-64 h-48 overflow-hidden flex-shrink-0"
    >
      <img
        :src="imageSrc"
        :alt="imageAlt || headline"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    <!-- Content -->
    <div class="p-lg flex-grow">
      <span class="font-label-sm text-[10px] text-primary/60 mb-xs block uppercase tracking-widest">
        {{ date }}
      </span>
      <h3 class="font-headline-md text-headline-md mb-sm group-hover:text-primary-container transition-colors uppercase">
        {{ headline }}
      </h3>
      <p class="text-on-surface/70 font-body-md text-body-md line-clamp-2">
        {{ excerpt }}
      </p>
      <a
        :href="href || '#'"
        class="mt-md inline-block font-label-sm text-label-sm text-white/50 group-hover:text-white transition-colors border-b border-transparent hover:border-white"
      >
        READ MORE
      </a>
    </div>
  </div>
</template>
