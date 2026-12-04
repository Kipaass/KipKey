<script setup>
import { ref } from 'vue'
import { Heart } from 'lucide-vue-next'
import VinylPlayer from './components/VinylPlayer.vue'
import LiveCounter from './components/LiveCounter.vue'
import PolaroidCard from './components/PolaroidCard.vue'
import PhotoboothBox from './components/PhotoboothBox.vue'
import ClosingLetter from './components/ClosingLetter.vue'
import StoryModal from './components/StoryModal.vue'
import LoveNotes from './components/LoveNotes.vue'
import { relationshipConfig, timelineMemories } from './data/memories'

import coupleDoodle from './assets/decor/couple-doodle.png'
import decorStamp from './assets/decor/27.png'
import decorBotanicalStem from './assets/decor/17.png'
import decorTornPaper from './assets/decor/Asset 59.png'
import decorTornStrip from './assets/decor/31.png'
import tornSquare from './assets/decor/torn-square.png'
import vintageClipping from './assets/decor/vintage-clipping.png'
import tapeKraft from './assets/decor/masking-tape.png'
import tapeFoil from './assets/decor/06.png'
import tapeCream from './assets/decor/MaskingTape.png'
import driedFlower from './assets/decor/34.png'

const selectedMemory = ref(null)
const startYear = new Date(relationshipConfig.startDate).getFullYear()
</script>

<template>
  <main class="desk-bg flex min-h-screen flex-col justify-between overflow-x-hidden text-charcoal selection:bg-terracotta/20">
    <!-- Top Torn Strip (31.png lebar penuh di tepi paling atas) -->
    <div class="pointer-events-none relative z-20 w-full select-none overflow-hidden" aria-hidden="true">
      <img
        :src="decorTornStrip"
        alt=""
        class="-mt-3 h-14 w-full object-cover object-bottom drop-shadow-xs sm:h-16"
      />
    </div>

    <!-- Kanvas Jurnal Utama -->
    <div class="w-full px-3 py-5 sm:px-6 sm:py-10">
      <article class="journal-sheet relative z-10 mx-auto max-w-4xl rounded-2xl border border-charcoal/10 px-6 pt-12 pb-16 sm:px-14 sm:pt-14 sm:pb-20">
        
        <!-- Prangko Surat di Pojok Kanan Atas Lembaran -->
        <div
          class="pointer-events-none absolute top-5 right-5 z-20 select-none sm:top-7 sm:right-9"
          aria-hidden="true"
        >
          <img
            :src="decorStamp"
            alt=""
            class="h-auto w-13 rotate-6 drop-shadow-xs sm:w-16"
          />
          <img
            :src="tapeFoil"
            alt=""
            class="absolute -top-2 -left-2 h-auto w-9 -rotate-35 opacity-85"
          />
        </div>

        <!-- ==================== 1. HERO SPREAD (ASIMETRIS KIRI-KANAN) ==================== -->
        <header class="relative grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-6">
          
          <!-- Kolom Kiri: Badge + Doodle Besar + Nama Pasangan + Catatan Tangan -->
          <div class="relative text-center md:col-span-6 md:pl-4 md:text-left">
            <div
              v-reveal
              class="inline-flex items-center gap-2 rounded-sm border border-charcoal/12 bg-[#FDFBF7] px-3 py-1 shadow-2xs -rotate-1"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-terracotta"></span>
              <p class="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Journal Vol. 01 • Est. {{ startYear }}
              </p>
            </div>

            <!-- Couple Doodle Besar (background off-white dibikin transparan bersih) -->
            <div v-reveal="{ delay: 60 }" class="mt-5 flex justify-center md:justify-start">
              <img
                :src="coupleDoodle"
                alt="Ilustrasi Syaviq dan Khesya"
                class="float-soft pointer-events-none h-auto w-40 select-none brightness-[1.07] contrast-[1.06] mix-blend-multiply sm:w-48"
              />
            </div>

            <!-- Nama Pasangan -->
            <h1
              v-reveal="{ delay: 120 }"
              class="mt-1 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl"
            >
              {{ relationshipConfig.coupleNames }}
            </h1>

            <p v-reveal="{ delay: 170 }" class="mx-auto mt-3.5 max-w-sm text-sm leading-relaxed text-muted md:mx-0">
              Halaman kecil berisi <span class="highlighter font-medium text-charcoal">potongan cerita, lagu, dan foto-foto random</span> yang nggak pengen kita lupain.
            </p>

            <!-- Coretan Tulisan Tangan + Panah SVG rapi sejajar -->
            <div
              v-reveal="{ delay: 230 }"
              class="mt-5 inline-flex items-center gap-2 font-hand text-2xl text-terracotta -rotate-1"
            >
              <span>putar lagunya dulu ya sebelum scroll</span>
              <svg
                class="h-5 w-9 shrink-0 translate-y-0.5 text-terracotta"
                viewBox="0 0 48 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M2 14 C 14 7, 28 8, 42 13" />
                <path d="M35 7 L 43 13 L 34 18" />
              </svg>
            </div>
          </div>

          <!-- Kolom Kanan: Kolase Vinyl Player Rapi & Proporsional -->
          <div v-reveal="{ delay: 200 }" class="relative mx-auto w-full max-w-[17.5rem] md:col-span-6">
            <!-- Wadah khusus kotak Vinyl + alas kertas di belakangnya -->
            <div class="relative">
              <!-- Kliping koran vintage di balik sudut kiri atas -->
              <img
                :src="vintageClipping"
                alt=""
                aria-hidden="true"
                class="pointer-events-none absolute -top-5 -left-6 z-0 h-auto w-32 -rotate-6 opacity-80 select-none mix-blend-multiply"
              />

              <!-- Sobekan kertas persegi di balik sudut kanan bawah kotak Vinyl -->
              <img
                :src="tornSquare"
                alt=""
                aria-hidden="true"
                class="pointer-events-none absolute -right-5 -bottom-4 z-0 h-auto w-36 rotate-6 opacity-85 select-none mix-blend-multiply"
              />

              <!-- Bunga kering diselipin di sisi kanan (aman dari panah kiri) -->
              <img
                :src="decorBotanicalStem"
                alt=""
                aria-hidden="true"
                class="pointer-events-none absolute top-10 -right-8 z-20 h-auto w-18 rotate-12 opacity-90 select-none mix-blend-multiply"
              />

              <!-- Selotip krim dinaikkan supaya tidak menutupi tulisan "tap to play" -->
              <img
                :src="tapeCream"
                alt=""
                aria-hidden="true"
                class="pointer-events-none absolute -top-5 left-1/2 z-30 h-auto w-20 -translate-x-1/2 -rotate-2 opacity-95 select-none"
              />

              <div class="relative z-10 rotate-1 transition-transform duration-300 hover:rotate-0">
                <VinylPlayer />
              </div>
            </div>

            <!-- Caption bersih di bawah area kolase -->
            <p class="relative z-10 mt-5 text-center font-hand text-xl text-muted">
              ~ side A: lagu yang paling ngingetin sama kamu ~
            </p>
          </div>
        </header>

        <!-- Pembatas Garis Putus-putus ala Jahitan Jurnal -->
        <div v-reveal class="my-16 border-t border-dashed border-charcoal/15" aria-hidden="true"></div>

        <!-- ==================== 2. COUNTER & LOVE NOTES (SPREAD 2 KOLOM) ==================== -->
        <section class="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-8" aria-label="Waktu dan catatan">
          <div v-reveal class="md:col-span-6 -rotate-1">
            <LiveCounter />
          </div>

          <div v-reveal="{ delay: 120 }" id="catatan" class="md:col-span-6 rotate-1">
            <LoveNotes />
          </div>
        </section>

        <!-- Pembatas Garis Putus-putus -->
        <div v-reveal class="my-18 border-t border-dashed border-charcoal/15" aria-hidden="true"></div>

        <!-- ==================== 3. GALERI 5 POLAROID (ZIG-ZAG SCRAPBOOK WALL) ==================== -->
        <section id="momen" class="relative" aria-label="Momen kita">
          <div v-reveal class="relative mx-auto mb-14 max-w-sm text-center">
            <img
              :src="tornSquare"
              alt=""
              aria-hidden="true"
              loading="lazy"
              class="pointer-events-none absolute -top-4 left-1/2 z-0 h-auto w-52 -translate-x-1/2 -rotate-2 opacity-85 select-none mix-blend-multiply"
            />
            <img
              :src="tapeKraft"
              alt=""
              aria-hidden="true"
              loading="lazy"
              class="pointer-events-none absolute -top-5 left-1/2 z-20 h-auto w-16 -translate-x-1/2 rotate-2 opacity-90 select-none"
            />

            <div class="relative z-10 pt-2">
              <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                Chapter 01 • Snapshots
              </span>
              <h2 class="mt-1 font-display text-3xl font-bold text-charcoal">
                Potongan Momen
              </h2>
              <p class="mt-1 font-hand text-2xl text-terracotta">
                klik fotonya buat baca cerita di baliknya ✎
              </p>
            </div>
          </div>

          <div class="relative z-10 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
            <div
              v-for="(item, index) in timelineMemories"
              :key="item.id"
              v-reveal="{ delay: (index % 2) * 100 }"
              :class="[
                index % 2 === 1 ? 'md:mt-16 md:rotate-1' : 'md:-rotate-1',
                index === timelineMemories.length - 1 && timelineMemories.length % 2 === 1
                  ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-sm md:mt-4'
                  : ''
              ]"
            >
              <PolaroidCard
                :memory="item"
                @open-story="selectedMemory = $event"
              />
            </div>
          </div>
        </section>

        <!-- Pembatas Garis Putus-putus -->
        <div v-reveal class="my-18 border-t border-dashed border-charcoal/15" aria-hidden="true"></div>

        <!-- ==================== 4. PHOTOBOOTH & SURAT PENUTUP (FINAL SPREAD) ==================== -->
        <section class="grid grid-cols-1 items-start gap-16 md:grid-cols-12 md:gap-10" aria-label="Photobooth dan surat">
          <div v-reveal id="photobooth" class="relative md:col-span-5">
            <div class="mb-6 text-center md:text-left">
              <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                Chapter 02 • 4 Frames
              </span>
              <h2 class="mt-1 font-display text-2xl font-bold text-charcoal">
                Photobooth Strip
              </h2>
              <p class="font-hand text-xl text-muted">
                1 • 2 • 3 • senyum!
              </p>
            </div>

            <div class="relative">
              <img
                :src="decorTornPaper"
                alt=""
                aria-hidden="true"
                loading="lazy"
                class="pointer-events-none absolute top-8 left-1/2 z-0 h-auto w-64 -translate-x-1/2 -rotate-3 opacity-85 select-none drop-shadow-xs"
              />
              <div class="relative z-10 -rotate-1">
                <PhotoboothBox />
              </div>
            </div>
          </div>

          <div v-reveal="{ delay: 120 }" id="surat" class="relative md:col-span-7 md:mt-12">
            <div class="mb-6 text-center md:text-left">
              <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                Chapter 03 • For You
              </span>
              <h2 class="mt-1 font-display text-2xl font-bold text-charcoal">
                Sepucuk Catatan
              </h2>
              <p class="font-hand text-xl text-terracotta">
                dibaca pelan-pelan ya...
              </p>
            </div>

            <div class="relative">
              <img
                :src="driedFlower"
                alt=""
                aria-hidden="true"
                loading="lazy"
                class="pointer-events-none absolute -top-12 right-0 z-0 h-auto w-28 rotate-12 opacity-85 select-none mix-blend-multiply sm:w-32"
              />
              <ClosingLetter />
            </div>
          </div>
        </section>

        <!-- Footer Kredit di Dalam Lembaran Jurnal -->
        <footer class="mt-20 border-t border-charcoal/10 pt-8 text-center">
          <p class="font-hand text-2xl text-charcoal/90">
            {{ relationshipConfig.coupleNames }} — cerita kita masih panjang.
          </p>
          <div class="mt-2 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted/75">
            <span>Made with</span>
            <Heart class="h-3 w-3 fill-terracotta text-terracotta" />
            <span>for our anniversary</span>
          </div>
        </footer>
      </article>
    </div>

    <!-- Bottom Torn Strip (31.png lebar penuh di tepi paling bawah) -->
    <div class="pointer-events-none relative z-20 w-full select-none overflow-hidden" aria-hidden="true">
      <img
        :src="decorTornStrip"
        alt=""
        loading="lazy"
        class="-mb-3 h-14 w-full rotate-180 object-cover object-bottom drop-shadow-xs sm:h-16"
      />
    </div>

    <!-- Modal Cerita Foto -->
    <StoryModal :memory="selectedMemory" @close="selectedMemory = null" />
  </main>
</template>