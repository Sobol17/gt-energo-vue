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
    link: '/parts/monoblock4/magn1.jpg',
    active: true
  },
  {
    link: '/parts/monoblock4/magn2.png',
    active: false
  },
  {
    link: '/parts/monoblock4/magn3.png',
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
  <MonoblockModal title="магнитные подшипники" @close="close">
    <div class="modal-flex">
      <div class="modal-left">
        <p class="modal-text">
          <span class="yellow" style="font-weight: 700;">Система магнитных подшипников</span> предназначена для
          обеспечения магнитного подвеса вала турбины газотурбинной установки ГТ-009М(МЭ) без механического контакта
          вращающихся и неподвижных частей агрегата.
        </p>
        <p class="modal-text" style="margin-top: 20px;"> В комплект входит силовые магнитные подшипники со встроенными
          датчиками положения, температуры, страховочными подшипниками качения, а также системой управления.</p>
        <div class="params">
          <h3 class="modal-text yellow fw-700">Преимущества магнитного подвеса:</h3>
          <ul class="params-dot-list">
            <li>отсутствие контакта (нет трения = нет износа);</li>
            <li>не требуют смазки, не выделяют загрязнений;</li>
            <li>очень низкий уровень вибрации;</li>
            <li>малое потребление электроэнергии;</li>
            <li>встроенная система контроля и мониторинга состояния.</li>
          </ul>
        </div>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/parts/monoblock4/magn1.jpg', '/parts/monoblock4/magn2.png', '/parts/monoblock4/magn3.png']"/>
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