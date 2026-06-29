<script setup lang="ts">
const { containerRef } = useScrollReveal()

const images = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzZ6OPDpsi52Q7gG0bkhkHhRcN70GApT3REP5DZZ5yqN76nzFJIhReWy2xzTVFVbewbyWHErX9zaQFfr2u8824Fwq84AIDO9wGCLAFuvNhmVj7tiGPjVK6yLi9NwxeVkUqjaTd2b3AfRGzjEw-XeU71-ojTbq_PI90kZmJ1kv4hQ6nysjzucvqEJkDIkNDrG9-kfUmvaVUBARLcfibdEL9t5oPbw61HC5KkDLMIkcduKqvsq_n2NItG-TLfR6kMmJpgWfWs_wV',
    alt: 'Concert crowd with red spotlights',
    colSpan: 2, rowSpan: 2, aspect: 'aspect-square',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAE4wmgacj2RJ19c2FBJftZ7yqBxNjzpHWwU1qlTZS3wKZk8RGyFgptUND0wEsU471LkLMV1BQFxxgK682EvqEwOWg5A6LGS1qJiWva3cO0DljzSCc_vZkw7KlEWKw55xc2DX2NDVHwjnREGH9fo_rCogzCi3_5NmPvauANklUEhPDXyGbha1GkHUOjCmBm_RO3OBGRyVP1lFxLkAd7Rh94DER2CAdLuQWMY-4ZNd7Ps1CBSLW5cNZUf9rSfLWHqk2cKiH5bIJt',
    alt: 'Guitarist hands with red rim light',
    colSpan: 1, rowSpan: 1, aspect: 'aspect-square',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMeouWq9Q1rP4VCvPykOe8_dp5K1hC2g3oypL_AOWP8hd629ULF-dLq1mKZ8oOAJdGLILtvneLG-n3-qqddDlWmZ8uXF4Hz3ppvn0xx4VKPEWkhm3PxUeAkddZ1bUl6edQdw69o3hNYq1_U-opoAy4R2tiwvzzNdmiksAGfroJN7hHYIOn2NPCXczx38SaGsuYAV6daaOfFW_3laQapGdQuu3CdZUBN8UvraYB429EBQ220RkfKTi0l8tOCfuEy33SOt059bRl',
    alt: 'Backstage candid shot in industrial hallway',
    colSpan: 1, rowSpan: 1, aspect: 'aspect-square',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRQXEpYHXFS0CAgoIKGqQhJ0aEeo5_qZCMIhiUYWzb8V2dqoa6OwoaRwJsBFHooLGHi1etu2Yz00AfPV-u8uCYQIAtI3C_ub5832-tDa_iooDDWUyx7hyktgZ6mSfejyUJllB4gWAq37Nmm8dWUisKrVJDc9EP7lxc4M1O6N6ykTteRAXhRqYrXL5zttMuU84ROBDfgssKOX-_A9JaluQDxgQZT6_r20ekvZ745ysCr0SqLzUh1uVBM0IJGKUynganCXTNP7ks',
    alt: 'Recording studio analog console',
    colSpan: 2, rowSpan: 1, aspect: 'aspect-[16/9]',
  },
]
</script>

<template>
  <section id="gallery" class="py-xl bg-surface-container-lowest" ref="containerRef">
    <div class="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
      <SectionHeading center class="mb-xl">
        Gallery
      </SectionHeading>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-sm md:gap-gutter">
        <GalleryCell
          v-for="img in images"
          :key="img.src"
          :image-src="img.src"
          :image-alt="img.alt"
          :col-span="img.colSpan"
          :row-span="img.rowSpan"
          :aspect="img.aspect"
        />
      </div>
    </div>
  </section>
</template>
