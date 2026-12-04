<script setup>
import { ref, onUnmounted } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'
import { RotateCcw } from 'lucide-vue-next'
import stripImage from '../assets/photos/photobooth-strip.webp'
import tapeCream from '../assets/decor/MaskingTape.png'

const boothRef = ref(null)
const isPrinted = ref(false)
const isFinished = ref(false)

let finishTimer = null
let replayTimer = null

const startPrinting = () => {
  clearTimeout(finishTimer)
  isFinished.value = false
  isPrinted.value = true

  // Sinkron dengan durasi animasi printFeed (4.2 detik)
  finishTimer = setTimeout(() => {
    isFinished.value = true
  }, 4200)
}

useIntersectionObserver(
  boothRef,
  ([{ isIntersecting }]) => {
    if (isIntersecting && !isPrinted.value) {
      startPrinting()
    }
  },
  { threshold: 0.3 }
)

const replayPrint = () => {
  clearTimeout(finishTimer)
  clearTimeout(replayTimer)
  isPrinted.value = false
  isFinished.value = false

  replayTimer = setTimeout(() => {
    startPrinting()
  }, 300)
}

onUnmounted(() => {
  clearTimeout(finishTimer)
  clearTimeout(replayTimer)
})
</script>

<template>
  <div ref="boothRef" class="mx-auto flex w-full max-w-[320px] flex-col items-center">
    <!-- Kepala Mesin Photobooth (z-30 supaya kertas muncul dari balik celah atas) -->
    <div class="relative z-30 w-full rounded-t-2xl border-2 border-b-0 border-charcoal/15 bg-paper px-5 pt-4 pb-3 shadow-sm">
      <img
        :src="tapeCream"
        alt=""
        aria-hidden="true"
        loading="lazy"
        class="pointer-events-none absolute -top-3 left-1/2 h-auto w-20 -translate-x-1/2 rotate-2 opacity-90 select-none"
      />

      <div class="flex items-center justify-between">
        <span class="font-mono text-[11px] uppercase tracking-widest text-muted">
          Photo Booth
        </span>

        <div class="flex items-center gap-2">
          <span class="font-mono text-[10px] text-muted">
            {{ isFinished ? 'ready' : isPrinted ? 'printing...' : 'standby' }}
          </span>
          <span
            class="h-2.5 w-2.5 rounded-full transition-colors duration-300"
            :class="
              isFinished
                ? 'bg-sage'
                : isPrinted
                  ? 'bg-terracotta animate-ping'
                  : 'bg-charcoal/25'
            "
          ></span>
        </div>
      </div>

      <!-- Celah Mulut Printer (Bagian Atas) -->
      <div class="mt-3.5 h-3 w-full rounded-t-md bg-charcoal shadow-inner"></div>
    </div>

    <!-- Bibir Bawah Celah Printer (z-10 di belakang kertas biar celahnya terasa dalam) -->
    <div class="relative z-10 -mt-0.5 h-2 w-[92%] rounded-b-md bg-charcoal/85"></div>

    <!-- Area Kertas Meluncur Keluar (overflow-hidden tepat dari garis celah) -->
    <div class="relative z-20 -mt-1.5 w-[62%] overflow-hidden px-1.5 pt-0 pb-6">
      <!-- Bayangan lembut dari bibir celah mesin ke atas kertas -->
      <div
        class="pointer-events-none absolute inset-x-1.5 top-0 z-30 h-4 bg-gradient-to-b from-charcoal/30 to-transparent"
      ></div>

      <div
        class="strip-paper mx-auto w-full shadow-[0_10px_22px_-6px_rgba(45,41,38,0.24)]"
        :class="isPrinted ? 'is-printing' : 'is-hidden'"
      >
        <img
          :src="stripImage"
          alt="Photobooth Strip"
          loading="lazy"
          decoding="async"
          class="block h-auto w-full object-contain"
        />
      </div>
    </div>

    <!-- Tombol Cetak Ulang (muncul setelah strip selesai keluar) -->
    <div class="h-7">
      <button
        v-if="isFinished"
        type="button"
        @click="replayPrint"
        class="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-muted transition hover:text-charcoal active:scale-95"
      >
        <RotateCcw class="h-3.5 w-3.5" />
        <span>cetak ulang</span>
      </button>
    </div>

    <p class="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
      keep this one
    </p>
  </div>
</template>

<style scoped>
.strip-paper {
  will-change: transform;
}

.strip-paper.is-hidden {
  transform: translateY(-102%);
}

.strip-paper.is-printing {
  animation: printFeed 4.2s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
}

/* Simulasi rol printer: kertas terdorong pelan per frame dengan jeda mikro */
@keyframes printFeed {
  0% {
    transform: translateY(-102%);
  }
  22% {
    transform: translateY(-74%);
  }
  28% {
    transform: translateY(-74%);
  }
  48% {
    transform: translateY(-49%);
  }
  54% {
    transform: translateY(-49%);
  }
  74% {
    transform: translateY(-24%);
  }
  80% {
    transform: translateY(-24%);
  }
  95% {
    transform: translateY(1.5%);
  }
  100% {
    transform: translateY(0%);
  }
}
</style>