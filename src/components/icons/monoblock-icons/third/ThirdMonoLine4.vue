<script setup>
const props = defineProps({
  active: Boolean
});
</script>

<template>
  <div class="svg-container">

    <svg :class="{active: props.active}" width="540" height="153" viewBox="0 0 530 163" fill="none" xmlns="http://www.w3.org/2000/svg">
<!--      <path d="M529 0V75H13V139.5" stroke="white"/>-->
      <circle :class="{pulse: props.active}" cx="13.5" cy="139.5" r="18" fill="url(#paint0_radial_4255_3)" stroke="white"/>
      <defs>
        <radialGradient id="paint0_radial_4255_3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(13.5 139.5) rotate(90) scale(13.5)">
          <stop stop-color="#D9D9D9"/>
          <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
        </radialGradient>
      </defs>
    </svg>

  </div>
</template>

<style scoped lang="scss">
.svg-container {
  max-width: 530px;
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
  40% {
    filter: drop-shadow( 0 0 50px $text-yellow);
  }
  80% {
    filter: drop-shadow( 0 0 50px $text-yellow);
  }
  100% {
    filter: drop-shadow( 0 0 0 $text-yellow);
  }
}
@media (max-width: 1350px) {
  .svg-container {
    svg {
      width: 90%;
    }
  }
}
</style>