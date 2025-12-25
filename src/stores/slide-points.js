import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const usePointsStore = defineStore('points', () => {
  const points = ref(
    {
      length: 15,
      activeIndex: 0
    }
  );


  return { points }
})
