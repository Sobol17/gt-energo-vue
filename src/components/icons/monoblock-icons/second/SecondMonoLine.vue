<script setup>
const props = defineProps({
  active: Boolean
});
</script>

<template>
  <div class="svg-container">
    <svg :class="{active: props.active}" xmlns="http://www.w3.org/2000/svg" width="705" height="200" viewBox="0 0 705 200" fill="none">
      <path d="M1 0V23.9412H691V187" stroke="white"/>
      <circle cx="691.5" cy="186.5" r="13" fill="url(#paint0_radial_4167_3)" stroke="white"/>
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
@media (max-width: 1350px) {

}
</style>