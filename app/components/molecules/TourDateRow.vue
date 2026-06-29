<script setup lang="ts">
defineProps<{
  date: string
  city: string
  venue: string
  detail?: string
  soldOut?: boolean
}>()
</script>

<template>
  <div class="group flex flex-wrap md:flex-nowrap items-center justify-between p-lg glass-card hover:bg-white/5 border-none rounded-none transition-all">
    <!-- Date + City -->
    <div class="w-full md:w-1/4 mb-sm md:mb-0">
      <span class="font-label-sm text-label-sm text-on-surface/40 block">{{ date }}</span>
      <p class="font-headline-md text-body-lg font-bold text-on-background">{{ city }}</p>
    </div>

    <!-- Venue + detail -->
    <div class="w-full md:w-2/4 mb-md md:mb-0">
      <p class="font-body-md text-on-surface-variant uppercase tracking-wide">
        {{ venue }}
        <span v-if="detail" class="mx-md text-white/10">|</span>
        <span v-if="detail" class="text-on-surface/50">{{ detail }}</span>
      </p>
    </div>

    <!-- Action -->
    <div class="w-full md:w-1/4 flex justify-end">
      <span
        v-if="soldOut"
        class="w-full md:w-auto text-center px-xl py-sm border border-white/10 text-on-surface/30 font-label-sm text-label-sm font-bold tracking-widest cursor-not-allowed"
      >
        SOLD OUT
      </span>
      <button
        v-else
        class="w-full md:w-auto px-xl py-sm accent-gradient font-label-sm text-label-sm font-bold text-white tracking-widest hover:shadow-[0_0_20px_rgba(230,0,57,0.4)] transition-all"
      >
        TICKETS
      </button>
    </div>
  </div>
</template>
