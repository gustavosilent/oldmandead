<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>

<template>
  <span class="font-label-sm text-label-sm text-primary uppercase tracking-widest block">
    {{ text }}
  </span>
</template>
