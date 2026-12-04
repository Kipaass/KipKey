<script setup>
import { ref, computed, nextTick } from 'vue'
import { Play, Pause, SkipBack, SkipForward, Disc3 } from 'lucide-vue-next'
import { playlist } from '../data/memories'

const audioRef = ref(null)
const currentIndex = ref(0)
const isPlaying = ref(false)
const isBusy = ref(false)

const currentSong = computed(() => playlist[currentIndex.value])

const togglePlay = async () => {
  const audio = audioRef.value
  if (!audio || isBusy.value) return

  if (!audio.paused) {
    audio.pause()
    return
  }

  isBusy.value = true
  try {
    await audio.play()
  } catch (err) {
    if (err.name !== 'AbortError') {
      console.warn('Audio playback prevented:', err)
    }
    isPlaying.value = false
  } finally {
    isBusy.value = false
  }
}

const changeTrack = async (newIndex) => {
  const audio = audioRef.value
  if (!audio || isBusy.value) return

  isBusy.value = true
  audio.pause()

  const total = playlist.length
  currentIndex.value = (newIndex + total) % total

  await nextTick()
  audio.currentTime = 0

  try {
    await audio.play()
  } catch (err) {
    if (err.name !== 'AbortError') {
      console.warn('Track switch error:', err)
    }
    isPlaying.value = false
  } finally {
    isBusy.value = false
  }
}

const nextSong = () => changeTrack(currentIndex.value + 1)
const prevSong = () => changeTrack(currentIndex.value - 1)
</script>

<template>
  <div class="flex flex-col items-center">
    <button
      type="button"
      @click="togglePlay"
      :aria-label="isPlaying ? 'Jeda lagu' : 'Putar lagu'"
      class="turntable-box group relative cursor-pointer select-none focus:outline-none"
    >
      <div class="plate">
        <div
          class="disc transition-colors duration-500"
          :class="{ 'is-spinning': isPlaying }"
          :style="{ backgroundColor: currentSong.vinylColor || '#675D50' }"
        >
          <div
            class="groove"
            :style="{
              borderLeftColor: currentSong.vinylColor || '#675D50',
              borderRightColor: currentSong.vinylColor || '#675D50',
            }"
          >
            <div class="label">
              <div
                class="spindle transition-colors duration-500"
                :style="{ backgroundColor: currentSong.vinylColor || '#675D50' }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div class="tonearm" :class="{ 'is-active': isPlaying }">
        <div class="arm-stick"></div>
        <div class="arm-pivot"></div>
      </div>

      <span
        v-if="!isPlaying"
        class="absolute top-2.5 left-2.5 rounded-full bg-[#F3DEBA]/90 px-2 py-0.5 font-mono text-[10px] text-[#675D50] shadow-xs"
      >
        tap to play
      </span>
    </button>

    <div class="mt-5 flex flex-col items-center text-center">
      <div class="flex items-center gap-1.5 font-mono text-xs text-muted">
        <Disc3 class="h-3.5 w-3.5 text-terracotta" :class="{ 'animate-spin': isPlaying }" />
        <span>Track {{ currentIndex + 1 }}/{{ playlist.length }}</span>
      </div>

      <h3 class="mt-1 font-display text-lg font-bold text-charcoal">
        {{ currentSong.title }}
      </h3>
      <p class="text-xs text-muted">
        {{ currentSong.artist }}
      </p>

      <div class="mt-3.5 flex items-center gap-4">
        <button
          type="button"
          @click="prevSong"
          aria-label="Lagu sebelumnya"
          class="rounded-full p-2 text-charcoal/70 transition hover:bg-paper hover:text-charcoal active:scale-95"
        >
          <SkipBack class="h-4 w-4" />
        </button>

        <button
          type="button"
          @click="togglePlay"
          :aria-label="isPlaying ? 'Pause' : 'Play'"
          class="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-cream shadow-sm transition hover:bg-terracotta active:scale-95"
        >
          <Pause v-if="isPlaying" class="h-4 w-4" />
          <Play v-else class="h-4 w-4 translate-x-0.5" />
        </button>

        <button
          type="button"
          @click="nextSong"
          aria-label="Lagu berikutnya"
          class="rounded-full p-2 text-charcoal/70 transition hover:bg-paper hover:text-charcoal active:scale-95"
        >
          <SkipForward class="h-4 w-4" />
        </button>
      </div>
    </div>

    <audio
      ref="audioRef"
      :src="currentSong.src"
      preload="none"
      @play="isPlaying = true"
      @pause="isPlaying = false"
      @ended="nextSong"
    ></audio>
  </div>
</template>

<style scoped>
.turntable-box {
  width: 185px;
  height: 185px;
  background-color: #ABC4AA;
  border-radius: 12px;
  box-shadow: 5px 5px 0 0 #675D50;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.turntable-box:active {
  transform: translate(2px, 2px);
  box-shadow: 3px 3px 0 0 #675D50;
}

.plate {
  width: fit-content;
}

.disc,
.groove,
.label,
.spindle {
  border-radius: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.disc {
  width: 152px;
  height: 152px;
  animation: rotation 3.5s infinite linear;
  animation-play-state: paused;
}

.disc.is-spinning {
  animation-play-state: running;
}

@keyframes rotation {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.groove {
  width: 112px;
  height: 112px;
  border-top: 3px solid #F3DEBA;
  border-bottom: 3px solid #F3DEBA;
  border-left: 3px solid #675D50;
  border-right: 3px solid #675D50;
}

.label {
  width: 68px;
  height: 68px;
  background-color: #F3DEBA;
}

.spindle {
  width: 18px;
  height: 18px;
}

.tonearm {
  position: absolute;
  bottom: 10px;
  right: 12px;
  width: 25px;
  height: 68px;
  transform-origin: 50% calc(100% - 12.5px);
  transform: rotate(-8deg);
  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
  pointer-events: none;
}

.tonearm.is-active {
  transform: rotate(-42deg);
}

.arm-pivot {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 25px;
  height: 25px;
  background-color: #F3DEBA;
  border-radius: 100%;
  box-shadow: 0 2px 4px rgba(103, 93, 80, 0.25);
  z-index: 2;
}

.arm-stick {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: 9px;
  height: 54px;
  background-color: #F3DEBA;
  border-radius: 999px;
  box-shadow: -1px 1px 3px rgba(103, 93, 80, 0.2);
  z-index: 1;
}
</style>