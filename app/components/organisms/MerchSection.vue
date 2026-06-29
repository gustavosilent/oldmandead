<script setup lang="ts">
const { containerRef } = useScrollReveal()

const items = [
  {
    name: 'Classic Tee',
    price: '$35.00',
    category: 'Apparel',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8rMUwN7w5qrplT3PnSeCFK77JIWfEEhXB-ookYLF7MGTh_XFW3quDDfUxIVxWeCM9wtnoTaUsi6KOOy0uv06fDomwPt19qzCDxAqoz_6NvfFgCgAflBvq01fohm8X8KB9NxfQGFp81nMkGx4iSEDpe8MUYODosdbkenLtRLmePYhAMAqbLDOXIzzhCQBdUYa_NIAjXhj_9YvCrSIfBU1pgA8l_O5WnPoeO07Cny0fyTw0hN7oCK0Yn48Aw-Pp2BqJRTGY04L8',
    imageAlt: 'A premium black minimalist t-shirt with OMD logo',
  },
  {
    name: 'Silence Remains LP',
    price: '$42.00',
    category: 'Vinyl',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy2QZg0-SvkGhTnXNuR9U3cidMtUr7PV6vjRk8-nh45E3RfuOdAnBTZ2n9IBIRyjgIOz9Uhuzq2GRqjy6ZzmP_rJmgKzqnOTBdIITv-IAAWDHdjjCJ5fHoP6tfpljQhEuYN797-ukiFGg3Dt8gFMsBhBRS-XQ-j-b52kRkZ0JZiesSei3JEwebqSWqVU1NrMHsjLO8AE_Z8RCd-tfz4RzgRojlqVW7kUPOr1muR3R4NG75OAkCjqS7p9rcsbkU_8TMBzn7ltTX',
    imageAlt: 'Limited edition translucent red vinyl record',
  },
  {
    name: 'Nocturnal Hoodie',
    price: '$75.00',
    category: 'Apparel',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDld2nEgtcAOUG8f3I_LR6jlT7WZTfI_DDJZSoSwmkoC96N7WogGB03nygshOpFbzm8wxtGoV0StTwb4V7Zhza_JYnIRGlu-jXHF5U1kjiiheTETdFhc3g9VLOOY1VFG8Mwv8US1B9ezImotEj5xzY0OPGM_PL7L-hOrNh0X6u9WVwysrVYNU-rPztZps65lp49SiD1W-PBjg-iIwXMHt_-R6sxwOM1j-nOEeLUdOrKQg76xGOGFBMF97aYDOR6P7uHKrZ7bbEI',
    imageAlt: 'Premium black oversized hoodie with red graphic',
  },
  {
    name: 'Standard Beanie',
    price: '$28.00',
    category: 'Accessories',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2ES6r-uMp2I_qK5lj5PHfCf9UqwLqO62B00mSNFAiG9DgqVhhrzob0g9IN6dqOI_LXdY6kK9I6OagFbIWiC55Xvj-2p9cSJT1DeEV8Q51U1-c8TQF2HgRYFCmT2vPZMnVvro73QAQLAmyVvZ5Aa28cQa2_gYipXxY0GxQaWbEdt39OcJ2b14_RRoMMcsv6V6aa5THRtK1Fbd5ViQfiSQknzNTjFxkIZ0cDJdSQtzkzrUwM1o1la_d9JjPs7Vs2UfezSck92-c',
    imageAlt: 'Minimalist black ribbed knit beanie with red logo',
  },
]
</script>

<template>
  <section id="merch" class="py-xl max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop" ref="containerRef">
    <div class="flex justify-between items-end mb-xl">
      <SectionHeading eyebrow="The Archive">
        Featured Merch
      </SectionHeading>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
      <MerchCard
        v-for="item in items"
        :key="item.name"
        :name="item.name"
        :price="item.price"
        :category="item.category"
        :image-src="item.imageSrc"
        :image-alt="item.imageAlt"
      />
    </div>
  </section>
</template>
