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
    link: '/parts/monoblock2/ku1.png',
    active: true
  },
  {
    link: '/parts/monoblock2/ku2.png',
    active: false
  },
  {
    link: '/parts/monoblock2/ku3.png',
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
  <MonoblockModal title="Котёл-утилизатор (КУ)" @close="close">
    <div class="modal-flex">
      <div class="modal-left">
        <p class="modal-text">
          <span class="yellow" style="font-weight: 700;">Котел-утилизатор водогрейный КУВ-Д</span> предназначен для
          утилизации тепла газов после газотурбинного установки ГТ-009М(МЭ). Котел установлен за рекуператором.
        </p>
        <h3 class="modal-text yellow fw-700 p-20">Котел имеет следующие особенности:</h3>
        <ul class="params-dot-list">
          <li>применены высокоэффективные поверхности нагрева из труб с ленточным спиральным оребрением минимального шага;</li>
          <li>для регулирования производительности котёл снабжён байпасом с регулирующим клапаном;</li>
          <li>рассчитан на пропуск воды в диапазоне от 230 до 530 т/ч.</li>
        </ul>
        <div class="params">
          <h3 class="params-title">параметры</h3>
          <div class="params-line">
            <div class="params-line-name">Номинальная теплопроизводительность, Гкал/ч</div>
            <div class="params-line-value">11</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Температура воды на входе в котёл, °С</div>
            <div class="params-line-value">80</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Температура воды на выходе из котла, °С</div>
            <div class="params-line-value">170</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Температура газов на выходе из котла, °С</div>
            <div class="params-line-value">130...350</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Срок службы, лет</div>
            <div class="params-line-value">20, не менее</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Длина/ширина/высота, м</div>
            <div class="params-line-value">8,9/3,0/2,2</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Масса, т</div>
            <div class="params-line-value">41</div>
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
                     :images="['/parts/monoblock2/ku1.png', '/parts/monoblock2/ku2.png', '/parts/monoblock2/ku3.png']"/>
      </div>
    </div>
  </MonoblockModal>
</template>

<style scoped lang="scss">
.p-20 {
  padding: 20px 0px;
}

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