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
    link: '/map-icons/st49.png',
    active: true
  },
  {
    link: '/map-icons/st50.png',
    active: false
  },
  {
    link: '/map-icons/st51.png',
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
  <MonoblockModal title="ГТ ТЭЦ Щелковская" @close="close">
    <div class="modal-flex">
      <div class="modal-left">

        <div class="modal-df">
          <div class="modal-block">
            <div class="modal-title">Местонахождение</div>
            <div class="modal-subtitle">Московская область г. <br> Щелково</div>
          </div>
          <div class="modal-block">
            <div class="modal-title">Адрес</div>
            <div class="modal-subtitle">г. Щелково, ул. Иванова д <br> 2/3 стр 1</div>
          </div>
        </div>

        <div class="modal-block" style="margin-top: 40px">
          <div class="modal-title">ввод в <br> эксплуатацию</div>
          <div class="modal-subtitle">2011 год</div>
        </div>

        <div class="modal-df" style="margin-top: 20px">
          <div class="modal-block">
            <div class="modal-title">Мощность э/э (МВт)</div>
            <div class="modal-subtitle">18</div>
          </div>
          <div class="modal-block">
            <div class="modal-title">Мощность т/э (Гкал/ч)</div>
            <div class="modal-subtitle">80</div>
          </div>
        </div>

        <p class="modal-text" style="margin-top: 40px">
          ГТ ТЭЦ Щелково является участником энергосистемы Московской области. Выдача мощности осуществляется через
          подключение КЛ 10 кВ к ПС "Жегалово" 110/35/10. ГТ ТЭЦ обеспечивает теплом 30 % жителей городского округа
          Щелково.
        </p>
        <p class="modal-text mt-20">
          На ГТ ТЭЦ эксплуатируется два энергоблока ГТЭ-009М, газораспределительная станция, водоподготовительная
          установка.
        </p>
        <p class="modal-text mt-20">
          Состав одного энергоблока: газотурбинный двигатель ГТЭ-009М, турбогенератор типа ТФЭ-10-2(2х3)/6000У3,
          рекуперативный воздухоподогреватель РВП-2200-2, котел-утилизатор типа КУВ 23,2(20)-170(М), пиковый водогрейный
          котел КВ-Г-23,3-170, тиристорный преобразователь частоты ТПЧ 2900/12500. На ГТ ТЭЦ применена технология
          магнитного подшипника - ротор турбины и генератора вращаются в магнитном поле.
        </p>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/map-icons/st49.png', 'map-icons/st50.png', '/map-icons/st51.png']"/>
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