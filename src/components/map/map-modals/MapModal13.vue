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
    link: '/map-icons/st37.png',
    active: true
  },
  {
    link: '/map-icons/st38.png',
    active: false
  },
  {
    link: '/map-icons/st39.png',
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
  <MonoblockModal title="ГТ ТЭЦ режевская" @close="close">
    <div class="modal-flex">
      <div class="modal-left">

        <div class="modal-df">
          <div class="modal-block">
            <div class="modal-title">Местонахождение</div>
            <div class="modal-subtitle">Свердловская область г. <br> Реж</div>
          </div>
          <div class="modal-block">
            <div class="modal-title">Адрес</div>
            <div class="modal-subtitle">г. Реж, ул. Объездная, 11</div>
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
          ГТ ТЭЦ Режевская является участником энергосистемы Свердловской области. Выдача мощности осуществляется через
          подключение ПС "Энергомаш" 110/6/6кВ к ВЛ-110кВ «Реж-Сафмедь-1,2». Совместно с котельной №2 «Теплоцентраль»
          обеспечивает теплом население микрорайонов г. Реж «Семь ветров» и «Привокзальный».
        </p>
        <p class="modal-text mt-20">
          На ГТ ТЭЦ эксплуатируется два энергоблока ГТЭ-009, электроподстанция «Энергомаш» 110/6кВ.
        </p>
        <p class="modal-text mt-20">
          Состав одного энергоблока: газотурбинный двигатель ГТЭ-009, турбогенератор типа ТФЭ-10-2ГУ3, котел-утилизатор
          типа КУВ-23,2(20)-170, рекуперативный воздухоподогреватель РВП-2200-1.
        </p>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/map-icons/st37.png', 'map-icons/st38.png', '/map-icons/st39.png']"/>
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