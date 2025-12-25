<script setup>
import PointLineBottom from "@/components/icons/slider-points-lines/PointLineBottom.vue";
import PointLineTop from "@/components/icons/slider-points-lines/PointLineTop.vue";
import {ref} from "vue";
import {usePointsStore} from "@/stores/slide-points.js";
const {points} = usePointsStore();
</script>

<template>
  <div class="points-wrap">
    <div class="points">
      <PointLineTop class="points-line-top" />
      <span
        v-for="(point, index) in points.length"
        class="point"
        :class="{active: index <= points.activeIndex }"
      ></span>
      <PointLineBottom class="points-line-bottom"/>
    </div>
  </div>
</template>

<style scoped lang="scss">
.points {
  max-width: 226px;
  position: relative;
  display: flex;
  flex-direction: row;
  column-gap: 5px;
  padding: 6px 16px;
  background: linear-gradient(131deg, rgba(217, 217, 217, 0.15) -13.57%, rgba(217, 217, 217, 0.00) 39.59%), linear-gradient(309deg, rgba(217, 217, 217, 0.15) 0%, rgba(217, 217, 217, 0.00) 50.73%);

  &-line-top {
    position: absolute;
    right: 0;
    top: -5px;
  }
  &-line-bottom {
    position: absolute;
    left: -5px;
    bottom: -5px;
  }
}
.point {
  content: '';
  width: 8px;
  height: 14px;
  background-color: rgba(241, 167, 59, 0.20);
  &.active {
    background-color: $text-yellow;
  }
}

@media (max-width: 480px) {
  .points {
    max-width: 150px;
    padding: 4px 12px;
    column-gap: 4px;
  }
  .point {
    flex-shrink: 0;
    width: 5px;
    height: 9px;
    column-gap: 3px;
  }
}

</style>