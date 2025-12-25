<script setup>
import IconArrowNext from "@/components/icons/IconArrowNext.vue";
import {useControlStore} from "@/stores/slide-control.js";
import IconArrowBack from "@/components/icons/IconArrowBack.vue";
const controlStore = useControlStore();
</script>

<template>
  <div class="control">
    <router-link :to="controlStore.nextPageLink">
      <IconArrowNext class="arrow" />
    </router-link>
    <div class="nums">
      <span class="active-num"><span v-if="controlStore.activeSlide <= 9">0</span>{{controlStore.activeSlide}}</span> /15
    </div>
    <router-link :to="controlStore.prevPageLink">
      <IconArrowBack v-if="controlStore.activeSlide !== 1" class="arrow" />
    </router-link>
  </div>
</template>

<style scoped lang="scss">
.control {
  opacity: 0.5;
  transition: opacity .18s ease;
  &:hover {
    opacity: 1;
  }
}
.arrow {
  cursor: pointer;
}
.nums {
  margin: 8px 0px;
  font-family: 'Manrope', serif;
  font-size: 12px;
  line-height: normal;
  letter-spacing: 1.2px;
  width: 70px;
}
.active-num {
  color: $text-yellow;
  font-family: 'Benzin', serif;
  font-size: 18px;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.9px;
  text-transform: uppercase;
}
@media (max-width: 600px) {
  .control {
    display: flex;
    flex-direction: row-reverse;
    column-gap: 10px;
  }
  .nums {
    margin-top: 0;
    text-align: center;
  }
}

</style>