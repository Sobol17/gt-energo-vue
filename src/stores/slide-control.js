import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useControlStore = defineStore('control', () => {
  const activeSlide = ref(1);
  const nextPageLink = ref('/')
  const prevPageLink = ref('/')
  return { activeSlide, nextPageLink, prevPageLink }
})
