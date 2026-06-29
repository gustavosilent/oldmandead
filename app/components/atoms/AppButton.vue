<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'gradient' | 'secondary' | 'outline'
  href?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}>(), {
  variant: 'gradient',
  type: 'button',
  disabled: false,
})
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled"
    :class="[
      'font-label-sm text-label-sm px-md py-sm inline-flex items-center justify-center gap-sm uppercase tracking-widest transition-all duration-150 active:scale-95',
      variant === 'gradient' && 'accent-gradient text-white font-bold hover:shadow-[0_0_30px_rgba(230,0,57,0.3)] hover:opacity-90',
      variant === 'secondary' && 'border border-white/10 text-on-background hover:border-primary-container hover:text-white',
      variant === 'outline' && 'border border-on-background/30 text-on-background hover:border-primary-container hover:text-primary-container',
      disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    ]"
  >
    <slot />
  </component>
</template>
