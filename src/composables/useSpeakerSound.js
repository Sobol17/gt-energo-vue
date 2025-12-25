import { ref } from 'vue';

export function useSpeakerSound() {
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

  return { toggleSound, isPlaying, disableSound };
}