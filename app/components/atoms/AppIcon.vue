<script setup lang="ts">
defineProps<{
  name: string
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <span
    class="material-symbols-outlined select-none"
    :class="{
      'text-sm': size === 'sm',
      'text-lg': size === 'md' || !size,
      'text-3xl': size === 'lg',
    }"
    aria-hidden="true"
  >{{ name }}</span>
</template>
