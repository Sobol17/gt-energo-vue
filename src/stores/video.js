import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useVideoStore = defineStore('video', () => {
  const videoRef = ref(null);
  const isVideoEnd = ref(false);
  const setVideoRef = (video) => {
    videoRef.value = video;
  };
  const changeVideoTime = (time) => {
    if (videoRef.value) {
      videoRef.value.currentTime = time;
    }
  };
  return { videoRef, changeVideoTime, setVideoRef,  isVideoEnd }
})
