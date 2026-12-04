<script setup>
import noteBrighten from '../assets/decor/23.png'
import noteEverything from '../assets/decor/33.png'
import tornSquare from '../assets/decor/torn-square.png'
import tapeCream from '../assets/decor/MaskingTape.png'
</script>

<template>
  <section class="relative mx-auto w-full max-w-sm" aria-label="Catatan kecil">
    <div class="relative px-2 py-8">
      <img
        :src="tornSquare"
        alt=""
        aria-hidden="true"
        loading="lazy"
        class="pointer-events-none absolute top-0 left-1/2 z-0 h-auto w-72 -translate-x-1/2 rotate-2 opacity-60 select-none drop-shadow-xs"
      />

      <img
        :src="tapeCream"
        alt=""
        aria-hidden="true"
        loading="lazy"
        class="pointer-events-none absolute -top-1 left-1/2 z-20 h-auto w-24 -translate-x-1/2 -rotate-3 opacity-90 select-none"
      />

      <figure class="relative z-10 mx-auto w-60 -rotate-3">
        <img
          :src="noteBrighten"
          alt="you brighten my day"
          loading="lazy"
          class="h-auto w-full drop-shadow-sm select-none"
        />
      </figure>

      <div class="relative z-10 my-1 flex items-center justify-center gap-2.5">
        <span class="h-px w-7 bg-charcoal/20"></span>
        <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
          little notes
        </span>
        <span class="h-px w-7 bg-charcoal/20"></span>
      </div>

      <figure class="relative z-10 mx-auto w-64 rotate-2">
        <img
          :src="noteEverything"
          alt="you are my everything"
          loading="lazy"
          class="h-auto w-full drop-shadow-sm select-none"
        />
      </figure>

      <p class="relative z-10 mt-4 text-center font-display text-sm italic text-terracotta/90">
        — dari aku, untuk kamu
      </p>
    </div>
  </section>
</template>
