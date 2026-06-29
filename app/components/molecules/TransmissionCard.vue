<script setup lang="ts">
withDefaults(defineProps<{
  size?: 'lg' | 'sm'
  label: string
  title: string
  body?: string
  imageSrc?: string
}>(), {
  size: 'sm',
})
</script>

<template>
  <!-- Large featured card -->
  <div
    v-if="size === 'lg'"
    class="sm:col-span-2 glass-panel p-8 group relative overflow-hidden h-96 flex flex-col justify-end"
  >
    <div
      v-if="imageSrc"
      class="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-40 group-hover:opacity-60 mix-blend-luminosity"
      :style="{ backgroundImage: `url('${imageSrc}')` }"
    />
    <div class="relative z-10 border-l-2 border-primary pl-4">
      <SectionLabel :text="label" class="mb-4" />
      <h3 class="font-headline-lg text-headline-lg text-on-background mb-2">{{ title }}</h3>
      <p v-if="body" class="font-body-md text-body-md text-on-surface-variant">{{ body }}</p>
    </div>
  </div>

  <!-- Small card -->
  <div
    v-else
    class="glass-panel p-8 flex flex-col justify-between group hover:border-primary/50 transition-colors h-64 border-t-2 border-transparent hover:border-t-primary"
  >
    <span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
      {{ label }}
    </span>
    <div>
      <h4 class="font-headline-lg text-[24px] text-on-background mb-2 group-hover:text-primary transition-colors">
        {{ title }}
      </h4>
      <p v-if="body" class="font-body-md text-body-md text-on-surface-variant text-sm">
        {{ body }}
      </p>
    </div>
  </div>
</template>
