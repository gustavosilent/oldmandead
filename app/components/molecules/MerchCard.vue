<script setup lang="ts">
defineProps<{
  name: string
  price: string
  category?: string
  imageSrc?: string
  imageAlt?: string
}>()
</script>

<template>
  <div class="glass-card group flex flex-col p-md h-full" data-reveal>
    <div class="aspect-[4/5] overflow-hidden mb-md inner-recess">
      <img
        v-if="imageSrc"
        :src="imageSrc"
        :alt="imageAlt || name"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center text-on-surface/20 font-label-sm text-label-sm text-center"
      >
        {{ category || 'Image' }}
      </div>
    </div>

    <div class="flex flex-col flex-grow">
      <span
        v-if="category"
        class="font-label-sm text-[10px] text-on-surface/40 uppercase mb-xs"
      >
        {{ category }}
      </span>
      <h3 class="font-headline-md text-body-lg mb-xs text-on-background">{{ name }}</h3>
      <p class="font-label-sm text-primary mb-md">{{ price }}</p>
      <button class="mt-auto w-full border border-white/10 py-sm font-label-sm text-label-sm hover:bg-white hover:text-black transition-colors uppercase tracking-widest">
        Add to Cart
      </button>
    </div>
  </div>
</template>
