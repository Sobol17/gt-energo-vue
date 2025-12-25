import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const usePageStore = defineStore('page', () => {
  const isFirstVisit = ref(true);
  const startVideo = ref(false);
  return { isFirstVisit, startVideo }
})
