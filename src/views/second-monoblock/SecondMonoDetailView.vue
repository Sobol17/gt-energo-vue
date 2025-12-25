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
import GtuModal from "@/components/monoblock/first-monoblock/GtuModal.vue";
import {usePageStore} from "@/stores/page.js";
import anime from "animejs";
import {useHead} from "@vueuse/head";

//meta
useHead({
  title: 'Состав моноблока ГТ-009GTH',
  meta: [
    {
      name: 'description',
      content: 'Состав моноблока: ГТУ, ГЕНЕРАТОР, РЕДУКТОР, РВП, АСУТП И САУ, РУ, КУ',
    },
  ],
});

const {points} = usePointsStore();
points.activeIndex = 9;

const controlStore = useControlStore();
controlStore.activeSlide = 10;
controlStore.nextPageLink = '/gt-009gt-arctic';
controlStore.prevPageLink = '/gt-009gth';

const active1 = ref(false);
const active2 = ref(false);
const active3 = ref(false);
const active4 = ref(false);
const active5 = ref(false);
const active6 = ref(false);
const active7 = ref(false);

const pageStore = usePageStore();
pageStore.isFirstVisit = false;

const mobileLegend = ref([
  {
    text: 'АСУТП и сау',
    method: function () {
      showModalAsutp();
    },
  },
  {
    text: 'генератор',
    method: function () {
      showModalGenerator();
    },
  },
  {
    text: 'редуктор',
    method: function () {
      showModalReductor();
    },
  },
  {
    text: 'гту',
    method: function () {
      showModalGtu();
    },
  },
  {
    text: 'рвп',
    method: function () {
      showModalRvp();
    },
  },
  {
    text: 'ру',
    method: function () {
      showModalRu();
    },
  },
  {
    text: 'ку',
    method: function () {
      showModalKu();
    },
  },

]);

//modal gtu
const modalGtu = ref(false);
const showModalGtu = () => {
  modalGtu.value = true;
  active1.value = true;
};
const closeModalGtu = () => {
  modalGtu.value = false;
  active1.value = false;
};
//modal reductor
const modalReductor = ref(false);
const showModalReductor = () => {
  modalReductor.value = true;
  active3.value = true;
};

const closeModalReductor = () => {
  modalReductor.value = false;
  active3.value = false;
};

//modal generator
const modalGenerator = ref(false);
const showModalGenerator = () => {
  modalGenerator.value = true;
  active2.value = true;
};
const closeModalGenerator = () => {
  modalGenerator.value = false;
  active2.value = false;
};

//modal rvp
const modalRvp = ref(false);
const showModalRvp = () => {
  modalRvp.value = true;
  active4.value = true;
};
const closeModalRvp = () => {
  modalRvp.value = false;
  active4.value = false;
};

//modal rvp
const modalAsutp = ref(false);
const showModalAsutp = () => {
  modalAsutp.value = true;
  active5.value = true;
};
const closeModalAsutp = () => {
  modalAsutp.value = false;
  active5.value = false;
};

//modal ru
const modalRu = ref(false);
const showModalRu = () => {
  modalRu.value = true;
  active6.value = true;
};
const closeModalRu = () => {
  modalRu.value = false;
  active6.value = false;
};

//modal ku
const modalKu = ref(false);
const showModalKu = () => {
  modalKu.value = true;
  active7.value = true;
};
const closeModalKu = () => {
  modalKu.value = false;
  active7.value = false;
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
const elementsBlock7 = ref('');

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
  anime({
    targets: elementsBlock7.value,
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
</script>

<template>
  <div class="custom-container">
    <h1 ref="titleBlock" class="title">
      Моноблок <span class="yellow">ГТ-009GTH</span>
    </h1>
    <Divider width="770px"/>
    <h3 class="monoblock-subtitle">Состав моноблока</h3>
    <div v-if="windowWidth > 1050" class="monoblock">

      <SecondMonoLine1 class="line line-1" :active="active1"/>
      <SecondMonoLine2 class="line line-2" :active="active2 || modalGenerator"/>
      <SecondMonoLine3 class="line line-3" :active="active3 || modalReductor"/>
      <SecondMonoLine4 class="line line-4" :active="active4 || modalRvp"/>
      <SecondMonoLine5 class="line line-5" :active="active5 || modalAsutp"/>
      <SecondMonoLine6 class="line line-6" :active="active6 || modalRu"/>
      <SecondMonoLine7 class="line line-7" :active="active7"/>


      <div class="construct-list">
        <div ref="elementsBlock1">
          <ConstructElement @click="showModalGtu" @mouseenter="active1 = true" @mouseleave="active1 = false" class="construct construct-1"
                            :class="{active: active1}" text="ГТУ" :active="active1"/>
        </div>
        <div ref="elementsBlock2">
          <ConstructElement @click="showModalGenerator" @mouseenter="active2 = true" @mouseleave="active2 = false"
                            class="construct construct-2"
                            :class="{active: active2 || modalGenerator}" text="Генератор" :active="active2"/>
        </div>
        <div ref="elementsBlock3">
          <ConstructElement @click="showModalReductor" @mouseenter="active3 = true" @mouseleave="active3 = false"
                            class="construct construct-3" :class="{active: active3 || modalReductor}" text="редуктор"
                            :active="active3"/>
        </div>
      </div>
      <div class="construct-list right">
        <div ref="elementsBlock4">
          <ConstructElement @click="showModalRvp" @mouseenter="active4 = true" @mouseleave="active4 = false"
                            class="construct construct-4"
                            :class="{active: active4 || modalRvp}" text="РВП" :active="active4"/>
        </div>
        <div ref="elementsBlock5">
          <ConstructElement @click="showModalAsutp" @mouseenter="active5 = true" @mouseleave="active5 = false"
                            class="construct construct-5"
                            :class="{active: active5 || modalAsutp}" text="АСУТП и сау" :active="active5"/>
        </div>
        <div ref="elementsBlock6">
          <ConstructElement @click="showModalRu" @mouseenter="active6 = true" @mouseleave="active6 = false"
                            class="construct construct-6"
                            :class="{active: active6 || modalRu}" text="РУ" :active="active6"/>
        </div>
        <div ref="elementsBlock7">
          <ConstructElement @click="showModalKu" @mouseenter="active7 = true" @mouseleave="active7 = false"
                            class="construct construct-7"
                            :class="{active: active7 || modalKu}" text="КУ" :active="active7"/>
        </div>
      </div>
      <div class="img-container">
        <img src="/monoblocks/GTH_alpha1.png" alt="">
      </div>
    </div>
    <div v-else class="monoblock-mobile">
      <MobileMap img-lnk="/monoblocks/mono2_new.png"/>
      <ul class="monoblock-mobile-legend">
        <li @click="item.method" v-for="(item, index) in mobileLegend">
          <MonoblockLegendNumber :number="index+1"/>
          {{ item.text }}
        </li>
      </ul>
    </div>
    <transition name="modal">
      <GtuModal  v-if="modalGtu" @close="closeModalGtu" />
    </transition>
    <transition name="modal">
      <ReductorModal v-if="modalReductor" @close="closeModalReductor" />
    </transition>
    <transition name="modal">
      <GeneratorModal v-if="modalGenerator" @close="closeModalGenerator"/>
    </transition>
    <transition name="modal">
      <RvpModal v-if="modalRvp" @close="closeModalRvp"/>
    </transition>
    <transition name="modal">
      <AsutpModal  v-if="modalAsutp" @close="closeModalAsutp" />
    </transition>
    <transition name="modal">
      <RuModal v-if="modalRu" @close="closeModalRu" />
    </transition>
    <transition name="modal">
      <KuModal v-if="modalKu" @close="closeModalKu" />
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

.monoblock-subtitle {
  font-size: 18px;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.9px;
  padding-top: 24px;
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
  margin-top: 10px;
  margin-right: 5%;
  right: 30px;
}

.img-container {
  text-align: center;

  img {
    max-width: 100%;
    max-height: 610px;
  }
}

.line-1 {
  position: absolute;
  top: 23%;
  right: 45%;
}

.line-2 {
  position: absolute;
  top: 53%;
  right: 53%;
}

.line-3 {
  position: absolute;
  top: 51%;
  right: 49%;
}

.line-4 {
  position: absolute;
  top: 8%;
  left: 58.7%;
}

.line-5 {
  position: absolute;
  top: 45%;
  left: 34.5%;
}

.line-6 {
  position: absolute;
  top: 35%;
  left: 51%;
}

.line-7 {
  position: absolute;
  top: 39%;
  left: 64%;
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

@media (max-width: 1440px) {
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
    right: 48%;
  }
  .line-2 {
    right: 59%;
  }
  .line-3 {
    right: 52%;
  }
  .line-7 {
    top: 40%;
  }
}

@media (max-width: 1350px) {
  .construct-1 {
    top: 4%;
  }
  .construct-2 {
    top: 32%;
  }
  .construct-3 {
    top: 62%;
  }
  .construct-4 {
    top: 4%;
  }
  .construct-5 {
    top: 33%;
  }
  .construct-6 {
    top: 52%;
  }
  .construct-7 {
    top: 78%;
  }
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