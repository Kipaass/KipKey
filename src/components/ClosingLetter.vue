<script setup>
import { ref, computed } from 'vue'
import { Heart, Sparkles } from 'lucide-vue-next'
import { relationshipConfig } from '../data/memories'
import paperclip from '../assets/decor/paperclip.png'
import tapeCream from '../assets/decor/MaskingTape.png'

const activeTab = ref('anniv')

// Tinggal edit isi suratnya di bagian ini kalau mau disesuaikan lagi
const letters = {
  anniv: {
    label: '01 • Anniversary',
    badge: 'Happy Anniversary',
    title: 'Terima kasih sudah bertahan sejauh ini.',
    greeting: 'Hai Khesya,',
    paragraphs: [
      'Nggak kerasa ya, hari demi hari yang awalnya cuma obrolan biasa ternyata pelan-pelan jadi bagian paling penting di hidup aku. Terima kasih sudah selalu ada, bukan cuma pas lagi senang-senangnya, tapi juga pas hari lagi capek dan berantakan.',
      'Semoga ke depannya kita tetap jadi tim yang saling ngertiin, nggak gampang nyerah kalau lagi beda pendapat, dan selalu punya alasan buat ketawa bareng.',
      'Selamat hari jadi buat kita. Masih banyak tempat, cerita, dan hal-hal sederhana yang pengen aku lewatin sama kamu.',
    ],
    signOff: 'Dengan sayang,',
    sender: 'Syaviq',
  },
  ultah: {
    label: '02 • Ulang Tahun',
    badge: 'Happy Birthday',
    title: 'Selamat bertambah usia, orang favoritku.',
    greeting: 'Selamat ulang tahun, Khesya!',
    paragraphs: [
      'Di umur yang baru ini, doa terbaikku selalu nyertai setiap langkah kamu. Semoga semua hal baik yang lagi kamu usahain dilancarin, sehat terus, dan hati kamu selalu dikelilingi hal-hal yang bikin tenang.',
      'Jangan terlalu keras sama diri sendiri ya. Kalau suatu hari dunia lagi terasa berat, ingat selalu ada aku yang siap dengerin cerita kamu kapan aja.',
      'Terima kasih sudah lahir dan hadir di hidup aku. Enjoy your special day!',
    ],
    signOff: 'Selalu dukung kamu,',
    sender: 'Syaviq',
  },
}

const currentLetter = computed(() => letters[activeTab.value])
</script>

<template>
  <div class="relative mx-auto w-full pt-4">
    <!-- Penjepit Kertas (Paperclip) di Kiri Atas -->
    <img
      :src="paperclip"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute -top-2 left-4 z-30 h-auto w-9 -rotate-12 select-none drop-shadow-xs sm:left-6 sm:w-10"
    />

    <!-- Selotip Krim di Pojok Kanan Atas -->
    <img
      :src="tapeCream"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute top-7 -right-3 z-30 h-auto w-16 rotate-35 opacity-90 select-none"
    />

    <!-- Tab Pembatas Surat (Anniv vs Ultah) -->
    <div
      role="tablist"
      aria-label="Pilih surat ucapan"
      class="relative z-20 flex items-end gap-1.5 pl-12 sm:pl-16"
    >
      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'anniv'"
        @click="activeTab = 'anniv'"
        :class="[
          'cursor-pointer rounded-t-lg border border-b-0 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider transition-all sm:px-4 sm:text-[11px]',
          activeTab === 'anniv'
            ? '-mb-px border-charcoal/15 bg-[#FDFBF7] font-bold text-terracotta shadow-2xs'
            : 'border-charcoal/10 bg-[#EFE6D8]/85 text-muted hover:bg-[#F6EFE4] hover:text-charcoal'
        ]"
      >
        <span class="inline-flex items-center gap-1.5">
          <Heart class="h-3 w-3" :class="activeTab === 'anniv' ? 'fill-terracotta text-terracotta' : ''" />
          <span>Anniversary</span>
        </span>
      </button>

      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'ultah'"
        @click="activeTab = 'ultah'"
        :class="[
          'cursor-pointer rounded-t-lg border border-b-0 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider transition-all sm:px-4 sm:text-[11px]',
          activeTab === 'ultah'
            ? '-mb-px border-charcoal/15 bg-[#FDFBF7] font-bold text-terracotta shadow-2xs'
            : 'border-charcoal/10 bg-[#EFE6D8]/85 text-muted hover:bg-[#F6EFE4] hover:text-charcoal'
        ]"
      >
        <span class="inline-flex items-center gap-1.5">
          <Sparkles class="h-3 w-3" :class="activeTab === 'ultah' ? 'text-terracotta' : ''" />
          <span>Ulang Tahun</span>
        </span>
      </button>
    </div>

    <!-- Lembaran Surat Utama -->
    <div class="relative z-10 rounded-2xl rounded-tl-xl border border-charcoal/15 bg-[#FDFBF7] p-6 shadow-[0_12px_30px_-12px_rgba(45,41,38,0.14)] sm:p-8">
      <!-- Efek Kertas Kedua Numpuk di Belakang -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 translate-x-1.5 translate-y-1.5 rotate-1 rounded-2xl border border-charcoal/10 bg-[#F3E9D8]"
      ></div>

      <Transition name="letter-fade" mode="out-in">
        <div :key="activeTab">
          <!-- Header Surat -->
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-charcoal/15 pb-3.5">
            <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
              {{ currentLetter.badge }}
            </span>
            <span class="font-mono text-[10px] text-muted/80">
              {{ relationshipConfig.coupleNames }}
            </span>
          </div>

          <!-- Judul & Isi Surat -->
          <h3 class="mt-4 font-display text-xl font-bold leading-snug text-charcoal sm:text-2xl">
            {{ currentLetter.title }}
          </h3>

          <p class="mt-4 font-hand text-2xl text-charcoal/90">
            {{ currentLetter.greeting }}
          </p>

          <div class="mt-3 space-y-3.5 text-sm leading-relaxed text-charcoal/85">
            <p v-for="(paragraph, idx) in currentLetter.paragraphs" :key="idx">
              {{ paragraph }}
            </p>
          </div>

          <!-- Tanda Tangan -->
          <div class="mt-7 flex items-end justify-between border-t border-charcoal/10 pt-4">
            <p class="font-mono text-[10px] uppercase tracking-widest text-muted/75">
              {{ currentLetter.label }}
            </p>
            <div class="text-right">
              <p class="text-xs text-muted">{{ currentLetter.signOff }}</p>
              <p class="mt-0.5 font-hand text-2xl font-semibold text-terracotta -rotate-2">
                {{ currentLetter.sender }}
              </p>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.letter-fade-enter-active,
.letter-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.letter-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.letter-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>