<script setup>
const props = defineProps({
  img: String,
  text: String,
});
</script>

<template>
  <div class="operation">
    <img :src="props.img" alt="">
    <span>{{props.text}}</span>
  </div>
</template>

<style scoped lang="scss">
.operation {
  display: flex;
  align-items: center;
  column-gap: 16px;
  margin-bottom: 8px;
  span {
    font-size: 18px;
    letter-spacing: 1.8px;
  }
}
</style>