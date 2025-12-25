<script setup>
const props = defineProps({
  text: String,
  active: Boolean
});
</script>

<template>
  <div class="block">
    <svg class="top-left-border" :class="{active: props.active}" xmlns="http://www.w3.org/2000/svg" width="45" height="43" viewBox="0 0 45 43" fill="none">
      <path d="M1.00004 43V0.999999H44.5946" stroke="white"/>
    </svg>
    <svg class="top-left" :class="{active: props.active}" xmlns="http://www.w3.org/2000/svg" width="84" height="20" viewBox="0 0 84 20" fill="none">
      <path d="M0.862648 18.8184L5.2221 18.8184L26.4745 1.00017L83.6923 1.00017" stroke="white" stroke-opacity="0.5"/>
    </svg>
    <svg class="bottom-right" :class="{active: props.active}" xmlns="http://www.w3.org/2000/svg" width="101" height="18" viewBox="0 0 101 18" fill="none">
      <path d="M100.293 0.999995L82.0342 17L0.103455 17" stroke="white" stroke-opacity="0.5"/>
    </svg>
    <svg class="bottom-right-border" :class="{active: props.active}" xmlns="http://www.w3.org/2000/svg" width="133" height="43" viewBox="0 0 133 43" fill="none">
      <path d="M132 0V42H0.126465" stroke="white"/>
    </svg>
    <div class="block-text" :class="{active: props.active}">
      {{props.text}}
    </div>
  </div>
</template>

<style scoped lang="scss">
.active {
  color: $text-yellow !important;
  path {
    stroke: $text-yellow !important;
  }
}
.block {
  cursor: pointer;
  width: 100%;
  max-width: 330px;
  padding: 25px 10px;
  text-align: center;
  position: relative;
  background: linear-gradient(131deg, rgba(217, 217, 217, 0.16) -13.57%, rgba(217, 217, 217, 0.00) 39.59%), linear-gradient(309deg, rgba(217, 217, 217, 0.16) 0%, rgba(217, 217, 217, 0.00) 50.73%);
}
.block-text {
  color: #FFF;
  text-align: center;
  font-family: Benzin;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: 1.1px;
  text-transform: uppercase;
}
.top-left-border {
  position: absolute;
  top: 0;
  left: 0;
}
.top-left {
  position: absolute;
  top: 7px;
  left: 7px;
}
.bottom-right {
  position: absolute;
  bottom: 7px;
  right: 7px;
}
.bottom-right-border {
  position: absolute;
  bottom: 0px;
  right: 0px;
}

@media (max-width: 1500px) {
  .block {
    max-width: 240px;
  }
}

@media (max-width: 1350px) {
  .block-text {
    font-size: 14px;
  }
  .block {
    max-width: 190px;
    padding: 16px 0px;
  }
}
</style>