<script setup>


import DropLineBottom from "@/components/icons/drop-lines/DropLineBottom.vue";
import DropLineLeft from "@/components/icons/drop-lines/DropLineLeft.vue";
import DropLineTop from "@/components/icons/drop-lines/DropLineTop.vue";

const props = defineProps({
  links: Array,
})
</script>

<template>
  <div class="drop position-absolute">
    <div class="drop-wrap position-relative">
      <DropLineBottom class="drop-line-bottom" />
      <DropLineLeft class="drop-line-left" />
      <DropLineTop class="drop-line-top" />
      <router-link
        v-for="link in links"
        class="drop-link text-wrap"
        :to="link.link"
      >
        <div>{{ link.text }}</div>
      </router-link>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.drop {
  padding-top: 20px;
  max-width: 290px;
  &-line {
    &-top {
      position: absolute;
      top: -9px;
      right: 0;
    }
    &-bottom {
      position: absolute;
      bottom: -6px;
      right: 0;
    }
    &-left {
      position: absolute;
      top: -5px;
      left: -8px;
    }
  }
  &-wrap {
    padding: 20px;
    display: flex;
    flex-direction: column;
    row-gap: 15px;
    background: linear-gradient(40deg, rgba(217, 217, 217, 0.10) 20.72%, rgba(217, 217, 217, 0.00) 50.52%), linear-gradient(237deg, rgba(217, 217, 217, 0.10) 0.8%, rgba(217, 217, 217, 0.00) 54.75%);
  }
  &-link {
    display: flex;
    column-gap: 13px;
    transition: color .14s ease;
    color: $text-white;
    text-decoration: none;
    font-size: 12px;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    &:hover {
      color: $text-yellow;
    }
    &:before {
      content: url("/dot.svg");
      display: block;
      width: 8px;
      height: 8px;
    }
  }
}
</style>