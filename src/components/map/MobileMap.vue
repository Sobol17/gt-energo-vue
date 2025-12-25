<script setup>
import {ref} from "vue";

const props = defineProps({
  imgLnk: {
    type: String,
    default: '/bg-map2.png'
  }
});

const width = ref(100);
const zoomIn = () => {
  width.value <= 300 ? width.value += 250 : null;
};

const zoomOut = () => {
  width.value !== 100 ? width.value -= 250 : null;
};
</script>

<template>
  <div class="mobile-map">
    <button v-if="width <= 100" @click="zoomIn">
      <img class="zoom" src="/map-icons/zoom-in.svg" alt="">
    </button>
    <button v-else @click="zoomOut">
      <img class="zoom zoom-out" src="/map-icons/zoom-out.svg" alt="">
    </button>
    <img v-if="width > 100" class="touch" src="/map-icons/touch.svg" alt="">
    <div class="map-container">
      <img class="map" :src="props.imgLnk" alt="" :style="{ width: `${width}%` }">
    </div>
  </div>
</template>

<style scoped lang="scss">
.mobile-map {
  position: relative;
  overflow: hidden;
  margin-right: -15px;
  button {
    border: 0;
    padding: 0;
    margin: 0;
    background: transparent;
  }
}

.map {
  transition: width 0.3s ease;
  width: 100%;
  height: auto;
  &-container {
    max-width: 100%;
    overflow: auto;
    position: relative;
  }
}

.zoom {
  position: absolute;
  z-index: 1;
  top: 28px;
  left: 12px;
  width: 49px;
  height: 49px;
}

.touch {
  position: absolute;
  z-index: 1;
  top: 20px;
  right: 20px;
}
</style>