<script setup>
const props = defineProps({
  active: Boolean
});
</script>

<template>
  <div class="svg-container">
    <svg :class="{active: props.active}" width="481" height="259" viewBox="0 0 481 259" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M480 224.757V258H14V15" stroke="white"/>
      <circle cx="13.5" cy="13.5" r="13" fill="url(#paint0_radial_4167_8)" stroke="white"/>
      <defs>
        <radialGradient id="paint0_radial_4167_8" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(13.5 13.5) rotate(90) scale(13.5)">
          <stop stop-color="#D9D9D9"/>
          <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  </div>
</template>

<style scoped lang="scss">
.svg-container {
  max-width: 481px;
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
  .svg-container {
    svg {
      width: 90%;
    }
  }
}
</style>