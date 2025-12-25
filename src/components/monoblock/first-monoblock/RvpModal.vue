<script setup>

import ModalSlider from "@/components/monoblock/ModalSlider.vue";
import MonoblockModal from "@/components/MonoblockModal.vue";
import {onBeforeUnmount, onMounted, ref} from "vue";

const props = defineProps({
  modalReductor: Boolean,
});
const emits = defineEmits(['close'])

const close = () => {
  emits('close');
};

const toggleLinks = ref([
  {
    link: '/parts/monoblock1/rvp1.png',
    active: true
  },
  {
    link: '/parts/monoblock1/rvp2.png',
    active: false
  },
  {
    link: '/parts/monoblock1/rvp2.png',
    active: false
  },
]);
const activeIndex = ref(0);
const setActive = (clickedIndex) => {
  if (clickedIndex !== activeIndex.value) {
    const temp = { ...toggleLinks.value[clickedIndex] };
    toggleLinks.value[clickedIndex] = toggleLinks.value[activeIndex.value];
    toggleLinks.value[activeIndex.value] = temp;
  }
}

const windowWidth = ref(window.innerWidth);
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<template>
  <MonoblockModal title="Рекуперативный воздухоподогреватель (РВП)" @close="close">
    <div class="modal-flex">
      <div class="modal-left">
        <p class="modal-text">
          <span class="yellow" style="font-weight: 700;">Рекуперативный воздухоподогреватель</span> предназначен для
          повышения тепловой экономичности энергоблока ГТ-009GT путём возвращения в цикл части теплоты выхлопных
          газов.
        </p>
        <p class="modal-text" style="margin-top: 20px;"> Заложенные в конструкцию РВП оригинальные технические
          решения позволяют получить существенную экономию в массе и габаритах РВП и его обвязки по сравнению с
          аналогичными изделиями других производителей при сохранении высокой степени регенерации.</p>
        <div class="params">
          <h3 class="params-title">параметры</h3>
          <div class="params-line">
            <div class="params-line-name">Давление на входе, МПа</div>
            <div class="params-line-value">0,682</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Температура на входе, °С</div>
            <div class="params-line-value">560</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Температура на выходе, °С</div>
            <div class="params-line-value">250</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Степень регенерации</div>
            <div class="params-line-value">80%</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Срок службы, лет</div>
            <div class="params-line-value">20, не менее</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Длина, м</div>
            <div class="params-line-value">5,3</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Ширина, м</div>
            <div class="params-line-value">3,7</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Высота, м</div>
            <div class="params-line-value">4,6</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Масса, т</div>
            <div class="params-line-value">40 (26 без труб)</div>
          </div>
        </div>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/parts/monoblock1/rvp1.png', '/parts/monoblock1/rvp2.png', '/parts/monoblock1/rvp2.png']"/>
      </div>
    </div>
  </MonoblockModal>
</template>

<style scoped lang="scss">
.flex-item {
  &:nth-child(1) {
    flex: 1 0 100%;
    cursor: auto;
    img {
      max-width: 580px !important;
      height: 400px !important;
      object-fit: cover;
    }
  }
  &:nth-child(2) {
    flex: 1 0 0%;
    cursor: pointer;
    img {
      max-width: 280px !important;
      object-fit: cover;
    }
  }
  &:nth-child(3) {
    flex: 1 0 0%;
    cursor: pointer;
    img {
      max-width: 280px !important;
      object-fit: cover;
    }
  }

  img {
    width: 100%;
    height: 100%;
  }
}
</style>