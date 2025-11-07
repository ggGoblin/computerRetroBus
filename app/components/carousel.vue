<template>
  <v-defaults-provider :defaults="{ VBtn: { variant: 'outlined', color: '#eee' } }">
    <v-sheet class="overflow-hidden" max-width="700" rounded="xl">
      <v-carousel
        v-model="currentIndex"
        direction="vertical"
        height="400"
        progress="red"
        vertical-arrows="left"
        vertical-delimiters="right"
        hide-delimiter-background
      >
        <v-carousel-item
          v-for="(item, i) in items"
          :key="i"
          :src="item.src"
          cover
        >
          <v-overlay
            :scrim="false"
            content-class="w-100 h-100 d-flex flex-column align-center justify-space-between pointer-pass-through py-3"
            contained
            model-value
            no-click-animation
            persistent
          >
            <v-scroll-x-transition mode="out-in" appear>
              <v-sheet
                :key="currentIndex"
                rounded="xl"
              >
                <v-list-item
                  prepend-avatar="https://yt3.ggpht.com/ytc/AIdro_k-T0h_--p32t6TgoP2iTqX5_2_w2a_0a7w3dY=s88-c-k-c0x00ffffff-no-rj"
                  :subtitle="currentItem.days"
                  :title="currentItem.videoTitle"
                  class="pa-1 pr-6"
                >
                  <template v-slot:append>
                    <v-chip color="secondary" size="small" variant="flat" :text="currentItem.views"></v-chip>
                  </template>
                </v-list-item>
              </v-sheet>
            </v-scroll-x-transition>
            <v-chip
              :text="`${ currentIndex + 1 } / ${items.length }`"
              color="#eee"
              size="small"
              variant="flat"
            ></v-chip>
          </v-overlay>
        </v-carousel-item>
      </v-carousel>
    </v-sheet>
  </v-defaults-provider>
</template>

<script setup>
  import { shallowRef, toRef } from 'vue'

  const currentIndex = shallowRef(0)
  const items = [
    {
      videoTitle: 'They Don’t Make ‘Em Beige Anymore… So I Did! | Back to the Beige Part 2',
      views: '24k views',
      days: '3 days ago',
      src: 'https://img.youtube.com/vi/RjFtzkFAsOI/maxresdefault.jpg',
    },
    {
      videoTitle: 'Bringing Back the AMD Athlon 64 — A Journey Through Dust, Doom and Confusion',
      views: '40k views',
      days: '5 days ago',
      src: 'https://img.youtube.com/vi/mHSGr_t3H_I/maxresdefault.jpg',
    },
    {
      videoTitle: 'I Tried to Game on a Matrox P650… It Was a Total Disaster',
      days: '7 days ago',
      views: '37k views',
      src: 'https://img.youtube.com/vi/x40aLdJUsDU/maxresdefault.jpg',
    },
  ]
  const currentItem = toRef(() => items[currentIndex.value])
</script>
