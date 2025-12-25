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
    link: '/parts/monoblock1/gtu1.png',
    active: true
  },
  {
    link: '/parts/monoblock1/gtu2.png',
    active: false
  },
  {
    link: '/parts/monoblock1/gtu3.png',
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
  <MonoblockModal title="Газотурбинная установка" @close="close">
    <div class="modal-flex">
      <div class="modal-left">
        <p class="modal-text">
          <span class="yellow">Газовая турбина ГТ-009М(МЭ) </span>
          - современное высокотехнологичное устройство, является приводом турбогенератора и источником тепла для
          котла-утилизатора, предназначено для преобразования тепловой энергии в механическую.
        </p>
        <p class="modal-text" style="margin-top: 20px;"> Одновальный двигатель выполненный по регенеративному циклу, с
          утилизацией тепла уходящих газов для подогрева циклового воздуха из-за компрессора с его последующей подачей в
          камеру сгорания.</p>
        <div class="params">
          <h3 class="params-title">параметры</h3>
          <div class="params-line">
            <div class="params-line-name">Мощность номинальная, МВт</div>
            <div class="params-line-value">9,0</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Степень повышения давления в компрессоре</div>
            <div class="params-line-value">6,8</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Температура газа на выходе из турбины</div>
            <div class="params-line-value">560</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Частота вращения ротора, об/мин</div>
            <div class="params-line-value">6 094</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Тип топлива</div>
            <div class="params-line-value">Природный газ</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Давление газоснабжения, МПа</div>
            <div class="params-line-value">1,2</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Расчетный ресурс, ч</div>
            <div class="params-line-value">200 000</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Длина/ширина/высота, м</div>
            <div class="params-line-value">6,5/2,4/3,1</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Масса, т</div>
            <div class="params-line-value">31</div>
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
                     :images="['/parts/monoblock1/gtu1.png', '/parts/monoblock1/gtu2.png', '/parts/monoblock1/gtu3.png']"/>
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