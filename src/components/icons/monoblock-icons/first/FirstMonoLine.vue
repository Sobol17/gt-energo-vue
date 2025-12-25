<script setup>
const props = defineProps({
  active: Boolean
});
</script>

<template>
  <div class="svg-container">
    <svg :class="{active: props.active}" xmlns="http://www.w3.org/2000/svg" width="705" height="200" viewBox="0 0 710 210" fill="none">
      <circle :class="{pulse: props.active}" cx="691.5" cy="186.5" r="18" fill="url(#paint0_radial_4167_3)" stroke="white"/>
      <defs>
        <radialGradient id="paint0_radial_4167_3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(691.5 186.5) rotate(90) scale(13.5)">
          <stop stop-color="#D9D9D9"/>
          <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  </div>
</template>

<style scoped lang="scss">
.svg-container {
  max-width: 705px;
  svg {
    width: 100%;
    height: 100%;
  }
}

.active {
  path {
    stroke: $text-yellow;
  }
  circle {
    stroke: $text-yellow;
  }
  radialGradient {
    stop {
      stop-color: $text-yellow;
    }
  }
}
.pulse {
  animation: pulse 2s linear infinite;
  transition: 0.5s ease all;
}
@keyframes pulse {
  0% {
    filter: drop-shadow( 0 0 0 $text-yellow);
  }
  100% {
    filter: drop-shadow( 0 0 15px $text-yellow);
  }
}
</style>