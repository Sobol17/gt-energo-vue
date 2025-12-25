<script setup>
const props = defineProps({
  active: Boolean
});
</script>

<template>
  <div class="svg-container">

    <svg :class="{active: props.active}" width="659" height="156" viewBox="0 0 659 156" fill="none" xmlns="http://www.w3.org/2000/svg">
<!--      <path d="M658 118.707V155H14V15" stroke="white"/>-->
      <circle :class="{pulse: props.active}" cx="23.5" cy="23.5" r="18" fill="url(#paint0_radial_4258_13)" stroke="white"/>
      <defs>
        <radialGradient id="paint0_radial_4258_13" cx="0.8" cy="-0.7" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(13.5 13.5) rotate(90) scale(13.5)">
          <stop stop-color="#D9D9D9"/>
          <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
        </radialGradient>
      </defs>
    </svg>

  </div>
</template>

<style scoped lang="scss">
.svg-container {
  max-width: 659px;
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
    filter: drop-shadow( 0 0 50px $text-yellow);
  }
}

@media (max-width: 1350px) {
  .svg-container {
    svg {
      width: 93%;
    }
  }
}
</style>