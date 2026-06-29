<script setup lang="ts">
withDefaults(defineProps<{
  imageSrc?: string
  imageAlt?: string
  colSpan?: number
  rowSpan?: number
  aspect?: string
}>(), {
  colSpan: 1,
  rowSpan: 1,
  aspect: 'aspect-square',
})
</script>

<template>
  <div
    :class="[
      'overflow-hidden glass-card group cursor-pointer',
      aspect,
      colSpan === 2 && 'col-span-2',
      rowSpan === 2 && 'row-span-2',
    ]"
    data-reveal
  >
    <img
      v-if="imageSrc"
      :src="imageSrc"
      :alt="imageAlt"
      class="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
    />
    <div
      v-else
      class="w-full h-full bg-surface-container"
    />
  </div>
</template>
