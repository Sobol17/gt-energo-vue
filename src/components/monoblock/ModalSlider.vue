<script setup>
import {Pagination} from "swiper/modules";
import 'swiper/scss';
import 'swiper/scss/navigation';
import 'swiper/scss/pagination';
import 'swiper/scss/thumbs';
import { Swiper, SwiperSlide } from 'swiper/vue';
import {ref} from "vue";

const props = defineProps({
  images: Array
})

</script>

<template>
  <div class="modal-slider">
    <swiper
      class="mySwiper1"
      slides-per-view="1"
      :modules="[Pagination]"
      :pagination="true"
    >
      <swiper-slide v-for="item in props.images">
        <img class="modal-slider-img" :src="item" alt="">
      </swiper-slide>
    </swiper>
  </div>
</template>

<style lang="scss">

.modal-slider {
  &-img {
    width: 100%;
  }
}
.swiper-pagination {
  position: unset !important;
}

.swiper-pagination-bullet {
  background-color: #8B93AC !important;
}

.swiper-pagination-bullet-active {
  background-color: $text-yellow !important;
}
</style>