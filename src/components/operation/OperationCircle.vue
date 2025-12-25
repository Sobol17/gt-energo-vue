<script setup>
import {ref} from "vue";

const props = defineProps({
  number: [Number, String],
  text: {
    type: String,
    default: "текст",
  }
});
const showPopup = ref(false);
</script>

<template>
  <div @mouseenter="showPopup = true" @mouseleave="showPopup = false" class="wrap">
    <div class="circle" :class="{active: showPopup}">
      {{props.number}}
    </div>
    <div class="popup-wrap">
      <div v-if="showPopup" class="popup">{{props.text}}</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrap {
  position: relative;
}
.popup {
  border-radius: 30px;
  border: 1px solid #F1A73B;
  background: linear-gradient(309deg, rgba(241, 167, 59, 0.20) 0%, rgba(241, 167, 59, 0.00) 50.73%), linear-gradient(131deg, rgba(241, 167, 59, 0.20) -13.57%, rgba(241, 167, 59, 0.00) 39.59%), rgba(16, 29, 70, 0.45);
  backdrop-filter: blur(10px);
  text-wrap: nowrap;
  padding: 10px 20px;
  color: $text-yellow;
  font-size: 14px;
  letter-spacing: 1.4px;
  &-wrap {
    position: absolute;
    top: -50px;
    left: 50%;
    transform: translateX(-50%);
    padding-bottom: 20px;
    cursor: pointer;
  }
}
.circle {
  cursor: pointer;
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  border: 1px solid white;
  background: radial-gradient(50% 50% at 50% 50%, rgba(217, 217, 217, 0.30) 0%, rgba(217, 217, 217, 0.00) 100%);
  &.active {
    color: $text-yellow;
    background: radial-gradient(50% 50% at 50% 50%, rgba(241, 167, 59, 0.30) 0%, rgba(241, 167, 59, 0.00) 100%);
    border: 1px solid $text-yellow;
  }
}
</style>