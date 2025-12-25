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
import {usePageStore} from "@/stores/page.js";
import ButtonBlock from "@/components/UI/ButtonBlock.vue";
import anime from "animejs";
import {useHead} from "@vueuse/head";

//meta
useHead({
  title: 'Газовая турбина ГТ-009М(МЭ)',
  meta: [
    {
      name: 'description',
      content: 'Газовая турбина ГТ-009М(МЭ) - современное высокотехнологичное устройство, является приводом турбогенератора и источником тепла для котла-утилизатора, предназначено для преобразования тепловой энергии в механическую.',
    },
  ],
});

const {points} = usePointsStore();
points.activeIndex = 12;

const controlStore = useControlStore();
controlStore.activeSlide = 13;
controlStore.nextPageLink = '/turbine-detail';
controlStore.prevPageLink = '/gt-009gt-arctic-detail';

const elements = ref([
  {
    name: 'Моноблок ГТ-009GT',
    link: '/gt-009gt',
    img: '/monoblocks/mono1.png',
  },
  {
    name: 'Моноблок ГТ-009GTH',
    link: '/gt-009gth',
    img: '/monoblocks/mono2.png',
  },
  {
    name: 'Моноблок ГТ-009GT арктика',
    link: '/gt-009gt-arctic',
    img: '/monoblocks/mono3.png',
  },
]);

const pageStore = usePageStore();
pageStore.isFirstVisit = false;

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
      ГАЗОВАЯ ТУРБИНА <span class="yellow">ГТ-009М(МЭ)</span>
    </h1>
    <Divider width="1085px"/>
    <div class="flex">
      <div class="left-side">
        <div ref="textBlock">
          <p class="text-bold"><span class="yellow">Газовая турбина ГТ-009М(МЭ)</span>
            -
            современное высокотехнологичное устройство, является приводом турбогенератора и источником тепла для
            котла-утилизатора, предназначено для преобразования тепловой энергии в механическую.
          </p>
          <p class="text">Одновальный двигатель выполненный по регенеративному циклу, с утилизацией тепла уходящих газов
            для подогрева циклового воздуха из-за компрессора с его последующей подачей в камеру сгорания.</p>
          <router-link to="/turbine-detail" class="link">
            <span class="yellow">используется в энергоблоках</span>
          </router-link>
        </div>
        <div ref="elementsBlock" class="elements">
          <div v-for="item in elements" class="elem">
            <router-link :to="item.link" class="elem-link">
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
            </router-link>
          </div>
        </div>
      </div>
      <div ref="imgBlock" class="right-side">
        <div class="main-img">
          <video ref="video3d" style="padding: 20px; width: 100%; min-height: 450px;" autoplay muted loop>
            <source src="/videos/turbina1.webm" type="video/webm">
            Your browser does not support the video tag.
          </video>
          <svg xmlns="http://www.w3.org/2000/svg" width="376" height="303" viewBox="0 0 376 303" fill="none">
            <path d="M376.001 302.5L25.3298 302.5L1.00032 285L1.00031 -1.63918e-05" stroke="white"/>
          </svg>
          <router-link to="/turbine-detail" class="main-img-link">
            <ButtonBlock >Состав турбины</ButtonBlock>
          </router-link>
        </div>
        <button @click="() => {
          showVideoModal = true;
          video3d.pause();
        }" class="link img-link">
          <span>смотреть 3D видео турбины</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 30 24" fill="none">
            <line x1="4.37114e-08" y1="12.0999" x2="28.5161" y2="12.0999" stroke="white"/>
            <path d="M18.3669 23.2329L29 12.1164L18.3669 1" stroke="white"/>
          </svg>
        </button>

      </div>
    </div>
  </div>
  <transition name="fade">
    <VideoModal video-link="https://kinescope.io/4kfKmB3DarMnYUx4Gd89Ea?autoplay&fullscreen&preload=true" v-if="showVideoModal" @close="() => {
          showVideoModal = false;
          video3d.play();
        }" />
  </transition>
</template>

<style scoped lang="scss">
.pb-20 {
  padding-bottom: 20px;
}

.pt-20 {
  padding-top: 20px;
}

.flex {
  margin-top: 70px;
  display: flex;
  column-gap: 75px;
  align-items: flex-end;
}

.left-side {
  flex: 0 1 50%;
}

.right-side {
  flex: 0 1 50%;
  align-self: flex-end;
}

.elements {
  margin-top: 60px;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.elem {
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
    margin-bottom: 35px;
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