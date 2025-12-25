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
    link: '/map-icons/st31.png',
    active: true
  },
  {
    link: '/map-icons/st32.png',
    active: false
  },
  {
    link: '/map-icons/st33.png',
    active: false
  },
]);
const activeIndex = ref(0);
const setActive = (clickedIndex) => {
  if (clickedIndex !== activeIndex.value) {
    const temp = {...toggleLinks.value[clickedIndex]};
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
  <MonoblockModal title="ГТ ТЭЦ орловская" @close="close">
    <div class="modal-flex">
      <div class="modal-left">

        <div class="modal-df">
          <div class="modal-block">
            <div class="modal-title">Местонахождение</div>
            <div class="modal-subtitle">Орловская область г. <br> Орел</div>
          </div>
          <div class="modal-block">
            <div class="modal-title">Адрес</div>
            <div class="modal-subtitle">г. Орел, Московское шоссе <br> 182</div>
          </div>
        </div>

        <div class="modal-block" style="margin-top: 40px">
          <div class="modal-title">ввод в <br> эксплуатацию</div>
          <div class="modal-subtitle">2005 год</div>
        </div>

        <div class="modal-df" style="margin-top: 20px">
          <div class="modal-block">
            <div class="modal-title">Мощность э/э (МВт)</div>
            <div class="modal-subtitle">18</div>
          </div>
          <div class="modal-block">
            <div class="modal-title">Мощность т/э (Гкал/ч)</div>
            <div class="modal-subtitle">40</div>
          </div>
        </div>

        <p class="modal-text" style="margin-top: 40px">
          ГТ ТЭЦ Орловская является участником энергосистемы Орловской области. Выдача мощности осуществляется через
          подключение ВЛ 110 кВ к ПС "Районная" 110/35/10. Обеспечивает теплом и ГВС население микрорайона №10 Северного
          района г. Орла.
        </p>
        <p class="modal-text mt-20">
          Выдача тепловой энергии осуществляется через центральный тепловой пункт. На ГТ ТЭЦ эксплуатируется два
          энергоблока ГТЭ-009, газораспределительная станция, водоподготовительная установка.
        </p>
        <p class="modal-text mt-20">
          Состав одного энергоблока: газотурбинный двигатель ГТЭ-009М, турбогенератор типа ТФЭ-10-2(2х3)/6000У3,
          рекуперативный воздухоподогреватель РВП-2200-2, тиристорный преобразователь частоты ТПЧ 2900/12500.
          На ГТ ТЭЦ применена технология магнитного подшипника - ротор турбины и генератора вращаются в магнитом поле.
        </p>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/map-icons/st31.png', 'map-icons/st32.png', '/map-icons/st33.png']"/>
      </div>
    </div>
  </MonoblockModal>
</template>

<style scoped lang="scss">
.mt-20 {
  margin-top: 20px;
}

.modal-df {
  display: flex;
  justify-content: space-between;
}

.modal-title {
  color: #F1A73B;
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  padding-bottom: 7px;
}

.modal-subtitle {
  color: #FFF;
  font-family: Manrope;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 1.6px;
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