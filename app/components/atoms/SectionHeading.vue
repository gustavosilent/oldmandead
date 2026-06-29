<script setup lang="ts">
withDefaults(defineProps<{
  center?: boolean
  eyebrow?: string
}>(), {
  center: false,
})
</script>

<template>
  <div :class="center && 'text-center'">
    <span
      v-if="eyebrow"
      class="font-label-sm text-label-sm text-primary-container tracking-widest uppercase block mb-xs"
    >
      {{ eyebrow }}
    </span>
    <h2 class="font-headline-lg text-headline-lg text-on-background uppercase">
      <slot />
    </h2>
  </div>
</template>
