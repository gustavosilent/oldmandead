<script setup lang="ts">
const email = ref('')

const articles = [
  {
    date: 'October 14, 2024',
    headline: 'New Studio Sessions Commence',
    excerpt: 'Returning to the shadows to craft what\'s next. We\'ve entered the final phase of sonic exploration for the upcoming album...',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOtRwF2TjjMrPg_bzDeK_NYAqk0iPWGUDU7IICFkt5tjkqWTw7nKDzc_73wuV04gWZqDQ76au2Wzo2CzYm_M-32xroq04zqABDrjHn0EkH_1HAFk3HwEcng6-RvX3SlQeg-PtzfAQ04mR6w4RNNkBxmOW9PgZQB-ZXNwku685NhVvDQOXyUAdl_CiPk1QPfe6QFSWVTNzvfAe3I_GHtsiuLYZoQGUfB1cgdPnmEfDUk-YrwIfkVCQ2JuwXumYaA0jX31csXwt8',
    imageAlt: 'Futuristic recording studio with synthesizers',
  },
  {
    date: 'September 28, 2024',
    headline: 'European Leg Sold Out',
    excerpt: 'All dates for the 2024 European tour are now at capacity. Thank you for the overwhelming support. See you in the dark...',
  },
]
</script>

<template>
  <section id="transmission" class="py-xl max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-xl">
      <!-- Left column: heading + description + newsletter -->
      <div class="lg:col-span-4">
        <span class="font-label-sm text-label-sm text-primary tracking-widest uppercase">Communication</span>
        <h2 class="font-headline-lg text-headline-lg mt-xs uppercase text-on-background">
          Transmission
        </h2>
        <p class="mt-md text-on-surface-variant font-body-md max-w-sm">
          Direct updates from the core. New releases, tour announcements, and exclusive insights into the OMD universe.
        </p>

        <!-- Newsletter form -->
        <div class="mt-xl p-lg glass-card border-primary/20">
          <h4 class="font-label-sm text-label-sm mb-sm text-primary uppercase tracking-widest">Newsletter</h4>
          <p class="text-on-surface/70 text-[14px] mb-md font-body-md">Get transmissions before anyone else.</p>
          <div class="flex border-b border-white/20 pb-sm">
            <input
              v-model="email"
              class="bg-transparent border-none outline-none text-white placeholder:text-white/20 font-label-sm text-label-sm flex-grow uppercase"
              placeholder="EMAIL ADDRESS"
              type="email"
            />
            <button
              class="material-symbols-outlined text-primary hover:text-white transition-colors"
              aria-label="Subscribe"
            >
              arrow_right_alt
            </button>
          </div>
        </div>
      </div>

      <!-- Right column: news articles -->
      <div class="lg:col-span-8 flex flex-col gap-gutter">
        <NewsArticleCard
          v-for="article in articles"
          :key="article.headline"
          :date="article.date"
          :headline="article.headline"
          :excerpt="article.excerpt"
          :image-src="article.imageSrc"
          :image-alt="article.imageAlt"
        />
      </div>
    </div>
  </section>
</template>
