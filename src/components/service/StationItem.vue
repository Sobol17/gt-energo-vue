<script setup>
const props = defineProps({
  icon: String,
  title: String,
});
</script>

<template>
<div class="parent">
  <svg class="svg-top" v-if="props.icon === 'top'" xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
    <line x1="8.54492" y1="15.6213" x2="8.54492" y2="1.43558" stroke="white"/>
    <path d="M16.2865 8.71474L8.67648 1.43555L1.06641 8.71474" stroke="white"/>
  </svg>
  <div v-if="props.icon === 'bottom'" class="text">{{props.title}}</div>
  <div class="img">
    <slot></slot>
  </div>
  <div v-if="props.icon === 'top'" class="text">{{props.title}}</div>
  <svg class="svg-bottom" v-if="props.icon === 'bottom'" xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
    <line y1="-0.5" x2="14.1858" y2="-0.5" transform="matrix(6.15894e-08 1 1 -3.10229e-08 9.1582 0.434326)" stroke="white"/>
    <path d="M16.3998 7.34092L8.78976 14.6201L1.17969 7.34092" stroke="white"/>
  </svg>
</div>
</template>

<style scoped lang="scss">

.parent {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.img {
  width: 56px;
  height: 56px;
}

.text {
  font-family: 'Manrope', serif;
  font-size: 16px;
  letter-spacing: 1.6px;
  padding-bottom: 5px;
}

.svg-top {
  margin-bottom: 7px;
}

.svg-bottom {
  margin-top: 7px;
}

@media (max-width: 480px) {
  .img {
    width: 32px;
    height: 32px;
  }
}

</style>