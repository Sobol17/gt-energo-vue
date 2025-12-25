<script setup>

const props = defineProps({
  img: String,
  title: String,
  text: String,
})
</script>

<template>
<div class="activity">
  <div class="header">
    <img :src="props.img" alt="">
    <h2 class="activity-title">
      {{props.title}}
    </h2>
  </div>
  <p class="text">{{props.text}}</p>
</div>
</template>

<style scoped lang="scss">
.header {
  display: flex;
  align-items: center;
  column-gap: 25px;
  padding-bottom: 15px;
}
.activity-title {
  color: $text-yellow;
  font-family: 'Benzin', serif;
  font-weight: 400;
  font-size: 23px;
  letter-spacing: 1.15px;
  text-transform: uppercase;
}
.text {
  font-family: 'Manrope', serif;
  font-size: 16px;
  line-height: 25px;
  letter-spacing: 1.6px;
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    row-gap: 10px;
    align-items: flex-start;
  }
  .activity-title {
    font-size: 18px;
  }
}

@media (min-width: 1940px) {
  .activity-title {
    font-size: 1.2vw;
  }
  .text {
    font-size: 0.8vw;
    line-height: 1.5;
  }
}
</style>