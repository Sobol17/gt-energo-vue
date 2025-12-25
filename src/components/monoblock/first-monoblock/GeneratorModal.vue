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
    link: '/parts/monoblock1/generator1.png',
    active: true
  },
  {
    link: '/parts/monoblock1/generator2.png',
    active: false
  },
  {
    link: '/parts/monoblock1/generator3.png',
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
  <MonoblockModal title="Генератор" @close="close">
    <div class="modal-flex">
      <div class="modal-left">
        <p class="modal-text">
          <span class="yellow" style="font-weight: 700;">Турбогенератор</span> предназначен для выработки
          электроэнергии при сопряжении с газовой турбиной и применяются для газотурбинных энергоблоков.
        </p>
        <p class="modal-text" style="margin-top: 20px;"> Частота вращения 3000 об/мин, мощность 10 МВт, напряжение
          6,3 или 10,5 кВ. Охлаждение генератора воздушное, по замкнутому циклу с водяными воздухоохладителями.
          Используются подшипники скольжения, российского производителя. Система возбуждения бесщеточная.</p>
        <div class="params">
          <h3 class="params-title">параметры</h3>
          <div class="params-line">
            <div class="params-line-name">Номинальная активная мощность, МВт</div>
            <div class="params-line-value">10</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Полная мощность, МВА</div>
            <div class="params-line-value">11,1</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Коэффициент мощности</div>
            <div class="params-line-value">0,9</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Напряжение, кВ</div>
            <div class="params-line-value">6,3 или 10,5</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Ток статора, А</div>
            <div class="params-line-value">1 063</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Срок службы, лет</div>
            <div class="params-line-value">20, не менее</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Масса, т</div>
            <div class="params-line-value">30</div>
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
                     :images="['/parts/monoblock1/generator1.png', '/parts/monoblock1/generator2.png', '/parts/monoblock1/generator3.png']"/>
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