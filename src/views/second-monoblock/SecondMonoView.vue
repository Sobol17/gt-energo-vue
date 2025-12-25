<script setup>
import Divider from "@/components/UI/Divider.vue";
import {usePointsStore} from "@/stores/slide-points.js";
import {useControlStore} from "@/stores/slide-control.js";
import StationItem from "@/components/service/StationItem.vue";
import Station from "@/components/stations/Station.vue";
import {onMounted, ref} from "vue";
import StationBottomLine from "@/components/icons/station-lines/StationBottomLine.vue";
import StationArrow from "@/components/icons/station-lines/StationArrow.vue";
import StationTopLine from "@/components/icons/station-lines/StationTopLine.vue";
import StationLeftLine from "@/components/icons/station-lines/StationLeftLine.vue";
import VideoModal from "@/components/VideoModal.vue";
import TurboModal from "@/components/monoblock/fourth-monoblock/TurboModal.vue";
import AsutpModal from "@/components/monoblock/first-monoblock/AsutpModal.vue";
import MagnModal from "@/components/monoblock/fourth-monoblock/MagnModal.vue";
import GtuModal from "@/components/monoblock/first-monoblock/GtuModal.vue";
import {usePageStore} from "@/stores/page.js";
import ButtonBlock from "@/components/UI/ButtonBlock.vue";
import anime from "animejs";
import {useHead} from "@vueuse/head";

//meta
useHead({
  title: 'Моноблок ГТ-009GTH, газотурбинная станция',
  meta: [
    {
      name: 'description',
      content: 'Энергоблок модификации ГТ-009GTH (generation to heat) - комплексная энергетическая установка, предназначенная для комбинированной выработки электрической и тепловой энергии.',
    },
  ],
});

const {points} = usePointsStore();
points.activeIndex = 8;

const controlStore = useControlStore();
controlStore.activeSlide = 9;
controlStore.nextPageLink = '/gt-009gth-detail';
controlStore.prevPageLink = '/gt-009gt-detail';

const pageStore = usePageStore();
pageStore.isFirstVisit = false;

const elements = ref([
  {
    name: 'газовая турбина ГТ-009М(МЭ)',
    link: '/',
    img: '/monoblocks/mono4.png',
    method: function () {
      showModalTurbo();
    },
  },
  {
    name: 'АСУ ТП и САУ',
    link: '/',
    img: '/parts/monoblock1/asu1.png',
    method: function () {
      showModalAsutp();
    },
  },
  {
    name: 'магнитный подшипник',
    link: '/',
    img: '/parts/monoblock4/magn1.jpg',
    method: function () {
      showModalMagn();
    },
  },
]);

//modal turbo
const modalTurbo = ref(false);
const showModalTurbo = () => {
  modalTurbo.value = true;
};
const closeModalTurbo = () => {
  modalTurbo.value = false;
};

//modal magn
const modalMagn = ref(false);
const showModalMagn = () => {
  modalMagn.value = true;
};
const closeModalMagn = () => {
  modalMagn.value = false;
};

//modal asutp
const modalAsutp = ref(false);
const showModalAsutp = () => {
  modalAsutp.value = true;
};
const closeModalAsutp = () => {
  modalAsutp.value = false;
};

const showVideoModal = ref(false);
const video3d = ref('');

// refs for animate
const titleBlock = ref('');
const textBlock = ref('');
const elementsBlock = ref('');
const imgBlock = ref('');

const animateBlocks = () => {
  anime({
    targets: titleBlock.value,
    translateY: [-50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
  });
  anime({
    targets: textBlock.value,
    opacity: [0, 1],
    translateX: [-50, 0],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800,
  });
  anime({
    targets: elementsBlock.value,
    opacity: [0, 1],
    translateY: [50, 0],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 1600,
  });
  anime({
    targets: imgBlock.value,
    opacity: [0, 1],
    translateX: [50, 0],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 2400,
  });
};

onMounted(() => {
  animateBlocks();
});
</script>

<template>
  <div class="custom-container">
    <h1 ref="titleBlock" class="title">
      Моноблок <span class="yellow">ГТ-009GTH</span>
    </h1>
    <Divider width="770px"/>
    <div class="flex">
      <div class="left-side">
        <div ref="textBlock">
          <p class="text-bold"><span class="yellow">Энергоблок модификации ГТ-009GTH (generation to heat)</span> -
            комплексная энергетическая установка, предназначенная для
            комбинированной выработки электрической и тепловой энергии. </p>
          <p class="text">В новой компоновке энергоблока применены лучшие технические решения со станций поколения 009,
            009М и 009МЭ.</p>
          <p class="text" style="margin-top: 20px">
            Энергоблок ГТ Энерго GTH может применяется для энергообеспечения предприятий различных отраслей
            промышленности, городской инфраструктуры, теплоснабжения и других сфер.
          </p>
          <div class="link">
            <span><span class="yellow">ключевые элементы </span>энергоблока</span>
          </div>
        </div>
        <div ref="elementsBlock" class="elements">
          <div v-for="item in elements" class="elem">
            <div @click="item.method" class="elem-link">
              <svg class="station-line-top" xmlns="http://www.w3.org/2000/svg" width="90" height="17" viewBox="0 0 90 17" fill="none">
                <path d="M89.7097 15.9473L75.6508 15.9473L55.3435 1.36764L0.669923 1.36764" stroke="white"/>
              </svg>
              <svg class="station-line-bottom" xmlns="http://www.w3.org/2000/svg" width="113" height="17" viewBox="0 0 113 17" fill="none">
                <path d="M112.356 0.999995L92.0484 15.5796L0.925782 15.5796" stroke="white"/>
              </svg>
              <svg class="station-line-left" xmlns="http://www.w3.org/2000/svg" width="16" height="76" viewBox="0 0 16 76" fill="none">
                <path d="M15.5801 75.6386L1.00046 55.3313L1.00045 0.657716" stroke="white"/>
              </svg>
              <div class="station-link">
                <svg xmlns="http://www.w3.org/2000/svg" width="37" height="29" viewBox="0 0 37 29" fill="none">
                  <line x1="4.37114e-08" y1="14.8999" x2="35.3997" y2="14.8999" stroke="white"/>
                  <path d="M22.8001 28.5997L36 14.7999L22.8001 0.999999" stroke="white"/>
                </svg>
                <h3 class="station-name" :class="{stationWrap: item.name.split(' ').length === 2}">{{ item.name }}</h3>
              </div>
              <img class="station-img elem-img" :src="item.img" alt="">
            </div>
          </div>
        </div>
      </div>
      <div ref="imgBlock" class="right-side">
        <div class="right-content">
          <div class="info">
            <svg class="info-top" xmlns="http://www.w3.org/2000/svg" width="90" height="19" viewBox="0 0 90 19"
                 fill="none">
              <path d="M88.9008 18.1738L64.9803 1.00016L0.579102 1.00016" stroke="white"/>
            </svg>
            <svg class="info-bottom" xmlns="http://www.w3.org/2000/svg" width="132" height="19" viewBox="0 0 132 19"
                 fill="none">
              <path d="M131.43 1.14746L107.51 18.3211L0.174317 18.3211" stroke="white"/>
            </svg>
            <svg class="info-left" preserveAspectRatio="none" width="19" height="122" viewBox="0 0 19 122" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 121L0.999997 88.2292L0.999989 1.48619e-06" stroke="white"/>
            </svg>
            <div class="info-flex pb-20">
              <div class="info-col-1">Мощность э/э (МВт):</div>
              <div class="info-col-2">9</div>
            </div>
            <div class="info-flex pb-20">
              <div class="info-col-1">Мощность т/э (Гкал/ч):</div>
              <div class="info-col-2">11</div>
            </div>
            <div class="info-flex">
              <div class="info-col-1">габаритные размеры Д×Ш×В (м):</div>
              <div class="info-col-2">34*12*10</div>
            </div>
          </div>

          <div class="main-img">
<!--            <img src="/monoblocks/GT_alpha.png" alt="">-->
            <video ref="video3d" style="padding: 20px; width: 100%; min-height: 450px;" autoplay muted loop>
              <source src="/videos/GTH_360_A.webm" type="video/webm">
              Your browser does not support the video tag.
            </video>
            <svg xmlns="http://www.w3.org/2000/svg" width="376" height="303" viewBox="0 0 376 303" fill="none">
              <path d="M376.001 302.5L25.3298 302.5L1.00032 285L1.00031 -1.63918e-05" stroke="white"/>
            </svg>
            <router-link to="/gt-009gth-detail" class="main-img-link">
              <ButtonBlock >Состав моноблока</ButtonBlock>
            </router-link>
          </div>
        </div>

        <button @click="() => {
          showVideoModal = true;
          video3d.pause();
        }" class="link img-link">
          <span>смотреть 3D видео моноблока</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 30 24" fill="none">
            <line x1="4.37114e-08" y1="12.0999" x2="28.5161" y2="12.0999" stroke="white"/>
            <path d="M18.3669 23.2329L29 12.1164L18.3669 1" stroke="white"/>
          </svg>
        </button>
      </div>
    </div>
    <transition name="modal">
      <AsutpModal  v-if="modalAsutp" @close="closeModalAsutp" />
    </transition>
    <transition name="modal">
      <GtuModal  v-if="modalTurbo" @close="closeModalTurbo" />
    </transition>
    <transition name="modal">
      <MagnModal v-if="modalMagn" @close="closeModalMagn"/>
    </transition>
    <transition name="fade">
      <VideoModal video-link="https://kinescope.io/tx32r3PfRjZVmUg5474r1Y?autoplay&fullscreen&preload=true" v-if="showVideoModal" @close="() => {
          showVideoModal = false;
          video3d.play();
        }" />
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
.pb-20 {
  padding-bottom: 20px;
}

.flex {
  margin-top: 70px;
  display: flex;
  column-gap: 75px;
}

.left-side {
  flex: 0 1 50%;
}

.right-side {
  flex: 0 1 50%;
}

.elements {
  margin-top: 60px;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.elem {
  cursor: pointer;
  position: relative;
  width: 245px;
  height: 170px;
  display: flex;
  align-items: center;
  justify-content: center;

  &-link {
    text-decoration: none;
    color: white;
    &:hover {
      background: radial-gradient(50% 50% at 50% 50%, rgba(241, 167, 59, 0.30) 0%, rgba(241, 167, 59, 0.00) 100%);
      .station-name {
        color: $text-yellow;
      }
      svg {
        path {
          stroke: $text-yellow;
        }
        line {
          stroke: $text-yellow;
        }
      }
    }
  }

  &-img {
    max-width: 100%;
    padding: 20px 30px 35px 50px;
    width: 300px;
    height: 160px;
  }
}

.text {
  color: #FFF;
  font-family: Manrope;
  font-size: 16px;
  line-height: 25px; /* 156.25% */
  letter-spacing: 1.6px;

  &-bold {
    color: #FFF;
    font-size: 18px;
    letter-spacing: 0.9px;
    margin-bottom: 40px;
  }
}

.link {
  margin-top: 70px;
  text-decoration: none;
  display: flex;
  align-items: center;
  color: #FFF;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0.9px;
  text-transform: uppercase;

  svg {
    position: relative;
    bottom: -15px;
    transition: all .2s ease;
    right: 0;
  }
  &:hover {
    svg {
      right: -10px;
    }
  }
}


.img-link {
  background-color: transparent;
  border: 0;
  font-size: 14px;
  margin-top: 10px;
  transition: color .28s ease;

  &:hover {
    color: $text-yellow;
    svg {
      line {
        stroke: $text-yellow;
      }
      path {
        stroke: $text-yellow;
      }
    }
  }
}

.info {
  margin-left: auto;
  max-width: 450px;
  position: relative;
  padding: 20px;
  background: linear-gradient(40deg, rgba(217, 217, 217, 0.10) 20.72%, rgba(217, 217, 217, 0.00) 50.52%), linear-gradient(237deg, rgba(217, 217, 217, 0.10) 0.8%, rgba(217, 217, 217, 0.00) 54.75%);

  &-top {
    position: absolute;
    top: -10px;
    right: 0;
  }

  &-bottom {
    position: absolute;
    bottom: -10px;
    right: 0;
  }

  &-left {
    position: absolute;
    top: 3px;
    height: 100%;
    left: -10px;
  }

  &-flex {
    display: flex;
  }

  &-col-1 {
    flex: 0 1 75%;
    color: #FFF;
    font-size: 16px;
    font-weight: 400;
    letter-spacing: 1.6px;
    text-transform: uppercase;
  }

  &-col-2 {
    flex: 0 1 25%;
    color: #F1A73B;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 1.6px;
  }
}

.main-img {
  position: relative;

  &-link {
    text-decoration: none;
    position: absolute;
    bottom: 40px;
    right: 60px;
  }

  img {
    max-width: 100%;

  }

  svg {
    position: absolute;
    bottom: 0;
    left: 0;
  }
}

@media (max-width: 1220px) {
  .main-img {
    margin-top: 20px;
  }
}

@media (max-width: 900px) {
  .main-img {
    svg {
      width: 70% !important;
      height: 100% !important;
    }
  }
}

@media (max-width: 768px) {
  .flex {
    flex-direction: column;
    row-gap: 60px;
  }
  .right-content {
    display: flex;
    flex-direction: column-reverse;
    row-gap: 55px;
  }
  .elem {
    width: 100%;
    height: auto;
    &-img {
      width: auto;
      height: auto;
      padding: 20px 30px 50px 50px;
    }
  }
}

@media (min-width: 1940px) {
  .text-bold {
    font-size: 1vw;
    line-height: 1.5;
  }
  .text {
    font-size: 0.8vw;
    line-height: 1.5;
  }
  .elem {
    width: 360px;
    height: auto;
    &-img {
      width: 100%;
      height: auto;
    }
  }
}
</style>