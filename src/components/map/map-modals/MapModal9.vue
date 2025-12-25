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
    link: '/map-icons/st25.png',
    active: true
  },
  {
    link: '/map-icons/st26.png',
    active: false
  },
  {
    link: '/map-icons/st27.png',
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
  <MonoblockModal title="ГТ ТЭЦ мичуринская" @close="close">
    <div class="modal-flex">
      <div class="modal-left">

        <div class="modal-df">
          <div class="modal-block">
            <div class="modal-title">Местонахождение</div>
            <div class="modal-subtitle">Белгородская область г. <br> Белгород</div>
          </div>
          <div class="modal-block">
            <div class="modal-title">Адрес</div>
            <div class="modal-subtitle">г. Белгород, ул. Мичурина, <br> д.79</div>
          </div>
        </div>

        <div class="modal-block" style="margin-top: 40px">
          <div class="modal-title">ввод в <br> эксплуатацию</div>
          <div class="modal-subtitle">2004 год</div>
        </div>

        <div class="modal-df" style="margin-top: 20px">
          <div class="modal-block">
            <div class="modal-title">Мощность э/э (МВт)</div>
            <div class="modal-subtitle">36</div>
          </div>
          <div class="modal-block">
            <div class="modal-title">Мощность т/э (Гкал/ч)</div>
            <div class="modal-subtitle">80</div>
          </div>
        </div>

        <p class="modal-text" style="margin-top: 40px">
          ГТ ТЭЦ Мичуринская является участником энергосистемы Белгородской области. Выдача мощности осуществляется
          через подключение ВЛ 110 кВ к ПС 330 кВ Белгород и ПС 330 кВ Фрунзенская. Обеспечивает тепловой энергией
          производственные и административные площади ООО "Белэнергомаш-БЗЭМ".
        </p>
        <p class="modal-text mt-20">
          На ГТ ТЭЦ эксплуатируется четыре энергоблока ГТЭ-009, электроподстанция 110 кВ, водоподготовительная
          установка.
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
                     :images="['/map-icons/st25.png', 'map-icons/st26.png', '/map-icons/st27.png']"/>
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