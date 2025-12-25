<script setup>
const props = defineProps({
  img: String,
  title: String,
  list: Array,
})
</script>

<template>
  <div class="legend-item">
    <div class="header">
      <img :src="props.img" alt="">
      <span>{{ props.title }}</span>
    </div>
    <ul class="list">
      <li v-for="(item, index) in list">
        <span class="list-num">0{{ index + 1 }}</span>
        <span class="list-item">{{ item }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.header {
  display: flex;
  align-items: baseline;
  column-gap: 7px;
  cursor: pointer;
  margin-bottom: 17px;

  span {
    color: $text-yellow;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 1.4px;
    text-transform: uppercase;
  }
}

.list {
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  li {
    padding-left: 40px;
    font-size: 14px;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    display: flex;
    justify-content: space-between;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }
  &-num {
    flex-basis: 15%;
    color: $text-yellow;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 1.4px;
    text-transform: uppercase;
  }
  &-item {
    flex-basis: 85%;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 1.4px;
    text-transform: uppercase;
  }
}

@media (max-width: 450px) {
  .list {
    &-num {
      flex-basis: 20%;
    }
    &-item {
      flex-basis: 80%;
    }
  }
}

@media (min-width: 1940px) {
  .header span {
    font-size: 0.8vw;
  }
  .list-num {
    font-size: 0.6vw;
  }
  .list-item {
    font-size: 0.6vw;
  }
}
</style>