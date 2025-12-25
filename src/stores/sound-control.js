import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useSoundControl = defineStore('sound', () => {
  const audio = new Audio('compress.wav');
  const isPlaying = ref(false);
  const toggleSound = () => {
    if (isPlaying.value) {
      audio.pause();
    } else {
      audio.play();
    }
    isPlaying.value = !isPlaying.value;
  };

  const disableSound = () => {
    audio.pause();
  };
  return { audio, isPlaying, disableSound,toggleSound }
})
