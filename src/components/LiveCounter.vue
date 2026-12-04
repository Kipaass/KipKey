<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Heart } from 'lucide-vue-next'
import { relationshipConfig } from '../data/memories'
import tapeKraft from '../assets/decor/masking-tape.png'
import vintageClipping from '../assets/decor/vintage-clipping.png'

const startDate = new Date(relationshipConfig.startDate)

const formattedStartDate = startDate.toLocaleDateString('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const timeElapsed = ref({
  days: 0,
  hours: '00',
  minutes: '00',
  seconds: '00',
})

let timerId = null

const updateCounter = () => {
  const now = new Date()
  const diff = Math.max(0, now - startDate)

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  timeElapsed.value = {
    days,
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

onMounted(() => {
  updateCounter()
  timerId = setInterval(updateCounter, 1000)
})

onUnmounted(() => {
  if (timerId) clearInterval(timerId)
})
</script>

<template>
  <div class="relative mx-auto w-full max-w-sm pt-3">
    <!-- Selotip Cokelat nempelin bagian tengah atas kartu -->
    <img
      :src="tapeKraft"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute top-0 left-1/2 z-30 h-auto w-24 -translate-x-1/2 rotate-1 opacity-95 select-none"
    />

    <!-- Kliping Koran Vintage diselipin di balik pojok kanan bawah -->
    <img
      :src="vintageClipping"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute -right-4 -bottom-4 z-0 h-auto w-28 rotate-6 opacity-85 select-none mix-blend-multiply"
    />

    <!-- Kartu Utama Counter -->
    <div class="relative z-10 rounded-2xl border border-charcoal/12 bg-[#FDFBF7] px-5 pt-8 pb-6 text-center shadow-[0_10px_24px_-8px_rgba(45,41,38,0.12)]">
      <div class="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-muted">
        <Heart class="h-3.5 w-3.5 fill-terracotta text-terracotta" />
        <span>Sudah bersama selama</span>
      </div>

      <div class="mt-4 grid grid-cols-4 gap-2">
        <div class="rounded-xl border border-charcoal/5 bg-cream/75 px-2 py-3">
          <p class="font-mono text-xl font-bold text-charcoal sm:text-2xl">
            {{ timeElapsed.days }}
          </p>
          <p class="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            Hari
          </p>
        </div>

        <div class="rounded-xl border border-charcoal/5 bg-cream/75 px-2 py-3">
          <p class="font-mono text-xl font-bold text-charcoal sm:text-2xl">
            {{ timeElapsed.hours }}
          </p>
          <p class="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            Jam
          </p>
        </div>

        <div class="rounded-xl border border-charcoal/5 bg-cream/75 px-2 py-3">
          <p class="font-mono text-xl font-bold text-charcoal sm:text-2xl">
            {{ timeElapsed.minutes }}
          </p>
          <p class="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            Menit
          </p>
        </div>

        <div class="rounded-xl border border-charcoal/5 bg-cream/75 px-2 py-3">
          <p class="font-mono text-xl font-bold text-terracotta sm:text-2xl">
            {{ timeElapsed.seconds }}
          </p>
          <p class="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            Detik
          </p>
        </div>
      </div>

      <p class="mt-3.5 font-mono text-[11px] text-muted">
        Sejak {{ formattedStartDate }}
      </p>
    </div>
  </div>
</template>a