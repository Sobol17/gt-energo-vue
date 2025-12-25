<script setup>
import {ref} from "vue";

const props = defineProps({
  title: String,
});

const showAccordion = ref(false);
</script>

<template>
  <div class="acc">
    <div @click="showAccordion = !showAccordion" class="acc-title">
      <span>{{props.title}}</span>
      <svg class="svg" :class="{rotate: showAccordion}" xmlns="http://www.w3.org/2000/svg" width="32" height="14" viewBox="0 0 32 14" fill="none">
        <path d="M0.999999 1L16 13L31 0.999998" stroke="white"/>
      </svg>
    </div>
    <transition name="fade">
      <div v-if="showAccordion" class="acc-hidden">
        <slot></slot>
      </div>
    </transition>
  </div>
</template>

<style scoped lang="scss">
.acc {
  border-bottom: 1px solid rgba(255, 255, 255, 0.30);
  border-top: 1px solid rgba(255, 255, 255, 0.30);
  &-title {
    padding: 17px 0px;
    display: flex;
    align-items: center;
    text-transform: uppercase;
    justify-content: space-between;
    cursor: pointer;
    letter-spacing: 1.6px;
  }
  &-hidden {
    padding-top: 20px;
    margin-bottom: 40px;
  }
}

.svg {
  transition: all .28s ease;
  transform: rotate(0deg);
  &.rotate {
    transform: rotate(180deg);
  }
}
</style>