<script setup>

import MonoblockModal from "@/components/MonoblockModal.vue";
</script>

<template>
  <div class="not">
    <h3 class="not-title">Для более удобного пользования сайтом, рекомендуется перейти в альбомный режим просмотра</h3>
  </div>
</template>

<style scoped lang="scss">
.not {
  background: radial-gradient(146.22% 68.22% at 67.34% 51.95%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(96.79% 32.78% at 29.09% 70.11%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(181.45% 136.47% at 48.92% 20.37%, #051856 0%, #000 100%) 100%/100% no-repeat;
  position: fixed;
  display: flex;
  z-index: 101;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
  &-title {
    padding: 32px;
    font-size: 32px;
    margin: auto;
  }
}
</style>