<script setup lang="ts">
const dates = [
  { date: 'NOV 12', city: 'BERLIN, DE', venue: 'COLUMBIAHALLE', detail: 'WITH SPECIAL GUESTS', soldOut: false },
  { date: 'NOV 15', city: 'LONDON, UK', venue: 'O2 ACADEMY BRIXTON', detail: 'HEADLINE PERFORMANCE', soldOut: true },
  { date: 'NOV 18', city: 'PARIS, FR', venue: 'LE ZENITH', detail: 'EUROPEAN FINALE', soldOut: false },
]
</script>

<template>
  <section id="tour" class="py-xl bg-surface-container-low border-y border-white/5">
    <div class="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between mb-xl gap-md">
        <SectionHeading eyebrow="Live Manifestations">
          Tour / 2024
        </SectionHeading>
        <div class="flex gap-sm">
          <button class="px-md py-sm border border-white/10 hover:border-primary-container transition-colors font-label-sm text-label-sm uppercase tracking-widest">
            Archive
          </button>
          <button class="px-md py-sm border border-white/10 hover:border-primary-container transition-colors font-label-sm text-label-sm uppercase tracking-widest">
            Track on Bandsintown
          </button>
        </div>
      </div>

      <!-- Tour rows -->
      <div class="space-y-xs">
        <TourDateRow
          v-for="show in dates"
          :key="show.date + show.city"
          :date="show.date"
          :city="show.city"
          :venue="show.venue"
          :detail="show.detail"
          :sold-out="show.soldOut"
        />
      </div>
    </div>
  </section>
</template>
