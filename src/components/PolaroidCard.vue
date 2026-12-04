<script setup>
import { ref, computed } from 'vue'
import { useParallax } from '../composables/useParallax'
import tapeKraft from '../assets/decor/masking-tape.png'
import tapeCream from '../assets/decor/MaskingTape.png'
import tapeFoil from '../assets/decor/06.png'
import tapeTorn from '../assets/decor/31.png'

const props = defineProps({
  memory: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['open-story'])

const cardRef = ref(null)
const { parallaxStyle } = useParallax(cardRef, props.memory.speed ?? 0)

const alignClass = computed(() => {
  switch (props.memory.align) {
    case 'left':
      return 'mr-auto ml-0 sm:ml-4'
    case 'right':
      return 'ml-auto mr-0 sm:mr-4'
    default:
      return 'mx-auto'
  }
})

const tapeSrc = computed(() => {
  switch (props.memory.tapeType) {
    case 'cream':
      return tapeCream
    case 'foil':
      return tapeFoil
    case 'torn':
      return tapeTorn
    default:
      return tapeKraft
  }
})

const tapeClass = computed(() => {
  const size = props.memory.tapeType === 'torn' ? 'w-28' : 'w-24'

  switch (props.memory.tapePosition) {
    case 'top-left':
      return `-top-3.5 left-4 -rotate-12 ${size}`
    case 'top-right':
      return `-top-3.5 right-4 rotate-12 ${size}`
    default:
      return `-top-4 left-1/2 -translate-x-1/2 -rotate-2 ${size}`
  }
})
</script>

<template>
  <div
    ref="cardRef"
    :style="parallaxStyle"
    :class="alignClass"
    class="w-full max-w-[270px] sm:max-w-[290px]"
  >
    <button
      type="button"
      @click="emit('open-story', memory)"
      :style="{ '--angle': `${memory.angle ?? -2}deg` }"
      class="polaroid group relative block w-full cursor-pointer bg-[#FDFBF7] p-3 pb-4 text-left focus:outline-none"
    >
      <img
        :src="tapeSrc"
        alt=""
        aria-hidden="true"
        loading="lazy"
        :class="tapeClass"
        class="pointer-events-none absolute z-20 h-auto opacity-90 drop-shadow-xs select-none"
      />

      <div class="photo relative aspect-square w-full overflow-hidden bg-paper">
        <img
          :src="memory.photo"
          :alt="memory.caption"
          decoding="async"
          class="h-full w-full object-cover"
        />
        <div class="dust"></div>
      </div>

      <div class="caption mt-3 text-center">
        <p class="font-mono text-sm tracking-wide text-charcoal">
          {{ memory.caption }}
        </p>
        <div class="mt-1 flex items-center justify-center gap-2 font-mono text-[11px] text-muted">
          <span>{{ memory.date }}</span>
          <span
            v-if="memory.story"
            class="rounded-full bg-paper px-2 py-0.5 text-[10px] text-terracotta transition group-hover:bg-terracotta group-hover:text-cream"
          >
            baca cerita
          </span>
        </div>
      </div>
    </button>
  </div>
</template>

<style scoped>
.polaroid {
  box-shadow: 0 8px 20px -4px rgba(45, 41, 38, 0.12);
  transform: rotate(var(--angle));
  backface-visibility: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.polaroid:hover,
.polaroid:active {
  transform: rotate(0deg) scale(1.02);
  box-shadow: 0 14px 28px -6px rgba(45, 41, 38, 0.18);
}

.photo::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    120deg,
    rgba(255, 255, 255, 0) 30%,
    rgba(255, 255, 255, 0.35) 50%,
    rgba(255, 255, 255, 0) 70%
  );
  transform: translateX(-100%);
  transition: transform 0.6s ease;
  pointer-events: none;
  z-index: 2;
}

.polaroid:hover .photo::before,
.polaroid:active .photo::before {
  transform: translateX(100%);
}

.dust {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 0);
  background-size: 32px 32px;
  pointer-events: none;
  z-index: 3;
}
</style>