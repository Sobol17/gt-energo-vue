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
    link: '/parts/monoblock1/asu1.png',
    active: true
  },
  {
    link: '/parts/monoblock1/asu_new.bmp',
    active: false
  },
  {
    link: '/parts/monoblock1/asu3.png',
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
  <MonoblockModal title="асутп и сау" @close="close">
    <div class="modal-flex">
      <div class="modal-left">
        <p class="modal-text">
          Важной частью практически любого производственного объекта является автоматизированная система управления
          технологическими процессами (АСУ ТП). АСУ ТП, которая используется на объектах АО «ГТ Энерго», включая
          важнейшую ее часть – систему автоматического управления газотурбинным двигателем (САУ), является полностью
          собственной разработкой компании. Большой опыт сотрудников компании позволяет осуществить полный цикл
          автоматизации производственного объекта – от разработки проекта и подбора схемотехнических решений до
          программирования контроллеров, автоматизированных рабочих мест (АРМ) и пусконаладочных работ.
        </p>
        <p class="modal-text" style="margin-top: 20px;"> АСУТП и САУ ГТ собственная отечественная разработка
          АО «ГТ Энерго».</p>
        <div class="params">
          <h3 class="params-title">параметры</h3>
          <p class="modal-text">Компания АО «ГТ Энерго» обладает собственным отделом АСУ ТП. Это позволяет не только
            поддерживать, но и оперативно изменять АСУ в соответствии с новыми задачами (изменение состава
            оборудования, новые требования к эксплуатации объекатов и т.п.). Постоянная тесная связь разработчика
            АСУ ТП и эскплуатации, являющихся составляющими одной компании, является в своем роде уникальной и
            позволила сотрудникам накопить большой объем знаний и умений.</p>
        </div>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/parts/monoblock1/asu1.png', '/parts/monoblock1/asu1.png', '/parts/monoblock1/asu3.png']"/>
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