<script setup>
const props = defineProps({
  number: [String, Number],
})
</script>

<template>
  <div class="number">
    0{{props.number}}
  </div>
</template>

<style scoped lang="scss">
  .number {
    background: radial-gradient(50% 50% at 50% 50%, #D9D9D9 0%, rgba(217, 217, 217, 0.00) 100%);
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    border: 1px solid white;
    color: #FFF;
    font-family: Benzin;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }
</style>