<script setup lang="ts">
defineProps<{
  href: string
  active?: boolean
}>()
</script>

<template>
  <a
    :href="href"
    :class="[
      'font-label-sm text-label-sm transition-all duration-300',
      active
        ? 'text-primary border-b-2 border-primary pb-1 hover:drop-shadow-[0_0_8px_rgba(255,0,60,0.8)]'
        : 'text-on-surface hover:text-primary hover:drop-shadow-[0_0_8px_rgba(255,0,60,0.8)]',
    ]"
  >
    <slot />
  </a>
</template>
