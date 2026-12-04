<script setup>
import { onMounted, onUnmounted } from 'vue'
import { X, MapPin } from 'lucide-vue-next'
import tapeKraft from '../assets/decor/masking-tape.png'

defineProps({
  memory: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const handleKeydown = (e) => {
  if (e.key === 'Escape') emit('close')
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Transition name="fade">
    <div
      v-if="memory"
      @click.self="emit('close')"
      class="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 px-5 py-8"
      role="dialog"
      aria-modal="true"
    >
      <div class="relative w-full max-w-sm">
        <img
          :src="tapeKraft"
          alt=""
          aria-hidden="true"
          loading="lazy"
          class="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-auto w-24 -translate-x-1/2 -rotate-2 opacity-90 select-none"
        />

        <div class="modal-card relative max-h-[85vh] w-full overflow-y-auto rounded-2xl border border-charcoal/15 bg-[#FDFBF7] p-5 shadow-xl">
          <!-- Tombol Tutup -->
          <button
            type="button"
            @click="emit('close')"
            aria-label="Tutup cerita"
            class="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-charcoal/70 transition hover:bg-terracotta hover:text-cream active:scale-95"
          >
            <X class="h-4 w-4" />
          </button>

          <!-- Foto -->
          <div class="aspect-square w-full overflow-hidden rounded-xl bg-paper">
            <img
              :src="memory.photo"
              :alt="memory.caption"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover"
            />
          </div>

          <!-- Metadata Tanggal & Lokasi (opsional) -->
          <div class="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
            <span>{{ memory.date }}</span>
            <span v-if="memory.location" class="inline-flex items-center gap-1 text-terracotta">
              <span>•</span>
              <MapPin class="h-3 w-3" />
              <span>{{ memory.location }}</span>
            </span>
          </div>

          <!-- Judul / Caption -->
          <h3 class="mt-1 font-display text-xl font-bold text-charcoal">
            {{ memory.caption }}
          </h3>

          <!-- Garis Pemisah Tipis -->
          <div class="my-3 border-t border-dashed border-charcoal/15"></div>

          <!-- Cerita Lengkap -->
          <p class="whitespace-pre-line text-sm leading-relaxed text-charcoal/90">
            {{ memory.story || 'Momen kecil yang selalu seru buat diingat bareng kamu.' }}
          </p>

          <p class="mt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted/70">
            our little story
          </p>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.22s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-active .modal-card {
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.fade-enter-from .modal-card {
  transform: translateY(12px) scale(0.97);
}
</style>