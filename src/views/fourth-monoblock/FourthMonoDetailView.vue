<script setup>
import Divider from "@/components/UI/Divider.vue";
import SecondMonoLine1 from "@/components/icons/monoblock-icons/first/FirstMonoLine.vue";
import SecondMonoLine2 from "@/components/icons/monoblock-icons/first/FirstMonoLine2.vue";
import SecondMonoLine3 from "@/components/icons/monoblock-icons/first/FirstMonoLine3.vue";
import SecondMonoLine4 from "@/components/icons/monoblock-icons/first/FirstMonoLine4.vue";
import SecondMonoLine5 from "@/components/icons/monoblock-icons/first/FirstMonoLine5.vue";
import SecondMonoLine6 from "@/components/icons/monoblock-icons/first/FirstMonoLine6.vue";
import ConstructElement from "@/components/monoblock/ConstructElement.vue";
import {onBeforeUnmount, onMounted, ref} from "vue";
import MonoblockModal from "@/components/MonoblockModal.vue";
import MobileMap from "@/components/map/MobileMap.vue";
import MonoblockLegendNumber from "@/components/monoblock/MonoblockLegendNumber.vue";
import ModalSlider from "@/components/monoblock/ModalSlider.vue";
import {usePointsStore} from "@/stores/slide-points.js";
import {useControlStore} from "@/stores/slide-control.js";
import ReductorModal from "@/components/monoblock/first-monoblock/ReductorModal.vue";
import GeneratorModal from "@/components/monoblock/first-monoblock/GeneratorModal.vue";
import RvpModal from "@/components/monoblock/first-monoblock/RvpModal.vue";
import AsutpModal from "@/components/monoblock/first-monoblock/AsutpModal.vue";
import RuModal from "@/components/monoblock/first-monoblock/RuModal.vue";
import SecondMonoLine7 from "@/components/icons/monoblock-icons/second/SecondMonoLine7.vue";
import KuModal from "@/components/monoblock/second-monoblock/KuModal.vue";
import ThirdMonoLine from "@/components/icons/monoblock-icons/third/ThirdMonoLine.vue";
import ThirdMonoLine4 from "@/components/icons/monoblock-icons/third/ThirdMonoLine4.vue";
import ThirdMonoLine6 from "@/components/icons/monoblock-icons/third/ThirdMonoLine6.vue";
import FourthMonoLine from "@/components/icons/monoblock-icons/fourth/FourthMonoLine.vue";
import FourthMonoLine2 from "@/components/icons/monoblock-icons/fourth/FourthMonoLine2.vue";
import FourthMonoLine3 from "@/components/icons/monoblock-icons/fourth/FourthMonoLine3.vue";
import FourthMonoLine4 from "@/components/icons/monoblock-icons/fourth/FourthMonoLine4.vue";
import FourthMonoLine5 from "@/components/icons/monoblock-icons/fourth/FourthMonoLine5.vue";
import FourthMonoLine6 from "@/components/icons/monoblock-icons/fourth/FourthMonoLine6.vue";
import VuModal from "@/components/monoblock/fourth-monoblock/VuModal.vue";
import MagnModal from "@/components/monoblock/fourth-monoblock/MagnModal.vue";
import CameraModal from "@/components/monoblock/fourth-monoblock/CameraModal.vue";
import TurboModal from "@/components/monoblock/fourth-monoblock/TurboModal.vue";
import CompressModal from "@/components/monoblock/fourth-monoblock/CompressModal.vue";
import OutModal from "@/components/monoblock/fourth-monoblock/OutModal.vue";
import {usePageStore} from "@/stores/page.js";
import anime from "animejs";
import {useHead} from "@vueuse/head";
import FourthMonoLine7 from "@/components/icons/monoblock-icons/fourth/FourthMonoLine7.vue";
import FourthMonoLine9 from "@/components/icons/monoblock-icons/fourth/FourthMonoLine9.vue";

//meta
useHead({
  title: 'Состав газовой турбины ГТ-009М(МЭ)',
  meta: [
    {
      name: 'description',
      content: 'Состав газовой турбины: входное устройство, магнитный подшипник, камера сгорания,' +
        'осевая турбина, осевой компрессор, выходное устройство.',
    },
  ],
});

const {points} = usePointsStore();
points.activeIndex = 13;

const controlStore = useControlStore();
controlStore.activeSlide = 14;
controlStore.nextPageLink = '/questionnaire';
controlStore.prevPageLink = '/turbine';

const active1 = ref(false);
const active2 = ref(false);
const active3 = ref(false);
const active4 = ref(false);
const active5 = ref(false);
const active6 = ref(false);

const pageStore = usePageStore();
pageStore.isFirstVisit = false;

const mobileLegend = ref([
  {
    text: 'входное устройство',
    method: function () {
      showModalVu();
    },
  },
  {
    text: 'магнитный подшипник',
    method: function () {
      showModalMagn();
    },
  },
  {
    text: 'камера сгорания',
    method: function () {
      showModalCamera();
    },
  },
  {
    text: 'осевая турбина',
    method: function () {
      showModalTurbo();
    },
  },
  {
    text: 'осевой компрессор',
    method: function () {
      showModalCompress();
    },
  },
  {
    text: 'выходное устройство',
    method: function () {
      showModalOut();
    },
  },
]);
//modal vu
const modalVu = ref(false);
const showModalVu = () => {
  modalVu.value = true;
  active3.value = true;
};

const closeModalVu = () => {
  modalVu.value = false;
  active3.value = false;
};

//modal magn
const modalMagn = ref(false);
const showModalMagn = () => {
  modalMagn.value = true;
  active2.value = true;
};
const closeModalMagn = () => {
  modalMagn.value = false;
  active2.value = false;
};

//modal camera
const modalCamera = ref(false);
const showModalCamera = () => {
  modalCamera.value = true;
  active4.value = true;
};
const closeModalCamera = () => {
  modalCamera.value = false;
  active4.value = false;
};

//modal turbo
const modalTurbo = ref(false);
const showModalTurbo = () => {
  modalTurbo.value = true;
  active5.value = true;
};
const closeModalTurbo = () => {
  modalTurbo.value = false;
  active5.value = false;
};

//modal compress
const modalCompress = ref(false);
const showModalCompress = () => {
  modalCompress.value = true;
  active6.value = true;
};
const closeModalCompress = () => {
  modalCompress.value = false;
  active6.value = false;
};

//modal out
const modalOut = ref(false);
const showModalOut = () => {
  modalOut.value = true;
  active6.value = true;
};
const closeModalOut = () => {
  modalOut.value = false;
  active6.value = false;
};

const windowWidth = ref(window.innerWidth);
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

// refs for animate
const titleBlock = ref('');
const elementsBlock1 = ref('');
const elementsBlock2 = ref('');
const elementsBlock3 = ref('');
const elementsBlock4 = ref('');
const elementsBlock5 = ref('');
const elementsBlock6 = ref('');

const animateBlocks = () => {
  anime({
    targets: titleBlock.value,
    translateY: [-50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
  });
  anime({
    targets: elementsBlock1.value,
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800, // Задержка перед началом анимации текстового блока
  });
  anime({
    targets: elementsBlock2.value,
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800, // Задержка перед началом анимации текстового блока
  });
  anime({
    targets: elementsBlock3.value,
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800, // Задержка перед началом анимации текстового блока
  });
  anime({
    targets: elementsBlock4.value,
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800, // Задержка перед началом анимации текстового блока
  });
  anime({
    targets: elementsBlock5.value,
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800, // Задержка перед началом анимации текстового блока
  });
  anime({
    targets: elementsBlock6.value,
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800, // Задержка перед началом анимации текстового блока
  });
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
  animateBlocks();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});

const activeFunc = () => {
  active2.value = true;
}
</script>

<template>
  <div class="custom-container">
    <h1 ref="titleBlock" class="title">
      ГАЗОВАЯ ТУРБИНА <span class="yellow">ГТ-009М(МЭ)</span>
    </h1>
    <Divider width="1085px"/>
    <h3 class="monoblock-subtitle">Состав турбины</h3>
    <div v-if="windowWidth > 1050" class="monoblock">

      <FourthMonoLine class="line line-1" :active="active1 || modalVu"/>
      <FourthMonoLine7 class="line line-7" :active="active2 || modalMagn"/>
      <FourthMonoLine2 class="line line-2" :active="active2 || modalMagn"/>
      <FourthMonoLine3 class="line line-3" :active="active3 || modalCamera"/>
      <FourthMonoLine4 class="line line-4" :active="active4 || modalTurbo"/>
      <FourthMonoLine9 class="line line-8" :active="active3 || modalCamera"/>
      <FourthMonoLine5 class="line line-5" :active="active5 || modalCompress"/>
      <FourthMonoLine6 class="line line-6" :active="active6 || modalOut"/>

      <div class="construct-list">
        <div ref="elementsBlock1">
          <ConstructElement @click="showModalVu" @mouseenter="active1 = true" @mouseleave="active1 = false"
                            class="construct construct-1"
                            :class="{active: active1 || modalVu}" text="входное устройство" :active="active1"/>
        </div>
        <div ref="elementsBlock2">
          <ConstructElement @click="showModalMagn" @mouseenter="activeFunc" @mouseleave="active2 = false"
                            class="construct construct-2"
                            :class="{active: active2 || modalMagn}" text="магнитный подшипник" :active="active2"/>
        </div>
        <div ref="elementsBlock3">
          <ConstructElement @click="showModalCamera" @mouseenter="active3 = true" @mouseleave="active3 = false"
                            class="construct construct-3" :class="{active: active3 || modalCamera}" text="камера сгорания"
                            :active="active3"/>
        </div>
      </div>
      <div class="construct-list right">
        <div ref="elementsBlock4">
          <ConstructElement @click="showModalTurbo" @mouseenter="active4 = true" @mouseleave="active4 = false"
                            class="construct construct-4"
                            :class="{active: active4 || modalTurbo}" text="осевая турбина" :active="active4"/>
        </div>
        <div ref="elementsBlock5">
          <ConstructElement @click="showModalCompress" @mouseenter="active5 = true" @mouseleave="active5 = false"
                            class="construct construct-5"
                            :class="{active: active5 || modalCompress}" text="осевой компрессор" :active="active5"/>
        </div>
        <div ref="elementsBlock6">
          <ConstructElement @click="showModalOut" @mouseenter="active6 = true" @mouseleave="active6 = false"
                            class="construct construct-6"
                            :class="{active: active6 || modalOut}" text="выходное устройство" :active="active6"/>
        </div>

      </div>
      <div class="img-container">
        <img src="/monoblocks/mono4-big.png" alt="">
      </div>
    </div>
    <div v-else class="monoblock-mobile">
      <MobileMap img-lnk="/monoblocks/mono4-with-dots.png"/>
      <ul class="monoblock-mobile-legend">
        <li @click="item.method" v-for="(item, index) in mobileLegend">
          <MonoblockLegendNumber :number="index+1"/>
          {{ item.text }}
        </li>
      </ul>
    </div>
    <transition name="modal">
      <VuModal v-if="modalVu" @close="closeModalVu"/>
    </transition>
    <transition name="modal">
      <MagnModal v-if="modalMagn" @close="closeModalMagn"/>
    </transition>
    <transition name="modal">
      <CameraModal v-if="modalCamera" @close="closeModalCamera"/>
    </transition>
    <transition name="modal">
      <TurboModal v-if="modalTurbo" @close="closeModalTurbo"/>
    </transition>
    <transition name="modal">
      <CompressModal v-if="modalCompress" @close="closeModalCompress"/>
    </transition>
    <transition name="modal">
      <OutModal v-if="modalOut" @close="closeModalOut"/>
    </transition>
  </div>
</template>

<style scoped lang="scss">
.modal-enter-active,
.modal-leave-active {
  transition: all 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(1.1);
}

.fw-700 {
  font-weight: 700 !important;
}

.modal {
  &-text {
    font-family: Manrope;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 25px;
    letter-spacing: 1.6px;
  }
}

.monoblock-subtitle {
  font-size: 18px;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.9px;
  padding-top: 24px;
}

.params {
  margin-top: 40px;

  &-dot-list {
    list-style: disc;
    margin-left: 20px;
    font-family: Manrope;
    font-size: 16px;
    font-style: normal;
    line-height: 25px;
    letter-spacing: 1.6px;
  }

  &-title {
    color: #F1A73B;
    font-size: 18px;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    margin-bottom: 25px;
  }

  &-line {
    padding-bottom: 10px;
    display: flex;
    justify-content: space-between;
    font-family: Manrope;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 19px;
    letter-spacing: 1.6px;

    &:last-child {
      padding-bottom: 0;
    }

    &-value {
      color: #F1A73B;
      font-weight: 700;
    }
  }
}

.modal-flex {
  display: flex;
  column-gap: 50px;
  margin-top: 50px;
}

.modal-left,
.modal-right {
  flex: 1 0 0%;
}

.modal-img-flex {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.item1 {
  flex: 1 0 100%;
}

.item2, .item3 {
  flex: 1 0 0%;
}

.flex-item {
  text-align: center;

  img {
    max-width: 100%;
  }
}

.monoblock {
  position: relative;
  margin-top: 50px;
  right: 30px;
  margin-right: 5%;
}

.img-container {
  text-align: center;

  img {
    max-width: 100%;
  }
}

.line-1 {
  position: absolute;
  top: 10%;
  right: 68%;
}

.line-2 {
  position: absolute;
  top: 27%;
  right: 34%;
}

.line-3 {
  position: absolute;
  top: 19%;
  right: 43%;
}

.line-4 {
  position: absolute;
  top: 21%;
  left: 57.7%;
}

.line-5 {
  position: absolute;
  top: 33%;
  left: 46.5%;
}

.line-6 {
  position: absolute;
  top: 23%;
  left: 67%;
}

.line-7 {
  position: absolute;
  top: 22%;
  right: 62%;
}

.line-8 {
  position: absolute;
  top: 30%;
  right: 12%;
}

.construct-list {
  position: absolute;
  top: 40px;
  left: 0;
  display: flex;
  flex-direction: column;
  row-gap: 50px;
  min-width: 315px;

  &.right {
    left: auto;
    right: 0;
  }
}

@media (max-width: 1500px) {
  .construct-list {
    left: -40px;
    min-width: 240px;

    &.right {
      right: -40px;
    }
  }
}

@media (max-width: 1350px) {
  .construct-list {
    min-width: 190px;
  }
}

.monoblock-mobile-legend {
  margin-top: 20px;

  li {
    display: flex;
    align-items: center;
    column-gap: 11px;
    padding-bottom: 20px;

    &:last-child {
      padding-bottom: 0;
    }
  }
}

@media (max-width: 1800px) {
  .img-container {
    img {
      max-width: 90%;
    }
  }
  .monoblock {
    margin: 50px 10% 0px 10%;
    right: 20px;
  }

  .line-1 {
    top: 5%;
    right: 75%;
  }
  .line-2 {

  }
  .line-3 {
    top: 21%;
  }
  .line-7 {

  }
}

@media (max-width: 1350px) {

}

@media (max-width: 1050px) {
  .modal {
    &-flex {
      flex-direction: column-reverse;
      row-gap: 20px;
    }

    &-right {
      flex: 0 1 100%;
    }

    &-left {
      padding: 16px;
    }
  }

  .swiper-pagination {
    position: relative;
  }
}
</style>