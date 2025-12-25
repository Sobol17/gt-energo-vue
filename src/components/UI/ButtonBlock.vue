<script setup>

</script>

<template>
  <button class="button-block-wrap">
    <svg class="button-block-line-top" xmlns="http://www.w3.org/2000/svg" width="65" height="19" viewBox="0 0 65 19" fill="none">
      <path d="M64.34 18.2285L52.0241 0.950541L0.195313 0.950539" stroke="white"/>
    </svg>
    <slot/>
    <svg class="button-block-line-bottom" xmlns="http://www.w3.org/2000/svg" width="87" height="23" viewBox="0 0 87 23" fill="none">
      <path d="M1.00062 0.875488V21.8186H86.3242" stroke="white"/>
    </svg>
  </button>
</template>

<style lang="scss">
.button-block-wrap {
  &:hover {
    color: $text-yellow;
    background: linear-gradient(131deg, rgba(241, 167, 59, 0.15) -13.57%, rgba(241, 167, 59, 0.00) 39.59%), linear-gradient(309deg, rgba(241, 167, 59, 0.15) 0%, rgba(241, 167, 59, 0.00) 50.73%);
    svg {
      path {
        transition: all .2s ease;
        stroke: $text-yellow !important;
      }
    }
  }
  cursor: pointer;
  color: white;
  border: 0;
  position: relative;
  padding: 12px 46px;
  text-align: center;
  font-size: 13px;
  letter-spacing: 1.3px;
  text-transform: uppercase;
  background: linear-gradient(131deg, rgba(217, 217, 217, 0.25) -13.57%, rgba(217, 217, 217, 0.00) 39.59%), linear-gradient(309deg, rgba(217, 217, 217, 0.25) 0%, rgba(217, 217, 217, 0.00) 50.73%);
}

.button-block-line-top {
  position: absolute;
  right: 0;
  top: -6px;
}

.button-block-line-bottom {
  position: absolute;
  left: -8px;
  bottom: -6px;
}
</style>