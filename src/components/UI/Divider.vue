<script setup>
const props = defineProps({
  width: {
    default: '1920',
    type: String,
  }
})
</script>

<template>
  <div class="svg-container" :style="{maxWidth: props.width}">
    <svg xmlns="http://www.w3.org/2000/svg" width="1545" height="2" viewBox="0 0 1545 2" fill="none">
      <path d="M-4.95911e-05 1L1545 1" stroke="white" stroke-opacity="0.3"/>
    </svg>
  </div>
</template>

<style lang="scss" scoped>
.svg-container {
  position: absolute;
  left: 0;
  svg {
    width: 100%;
    height: 100%;
  }
}
</style>