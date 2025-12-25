<script setup>
import {usePointsStore} from "@/stores/slide-points.js";
import {useControlStore} from "@/stores/slide-control.js";
import Divider from "@/components/UI/Divider.vue";
import StationBottomRightLine from "@/components/icons/activity-lines/ActivityBottomRightLine.vue";
import StationBottomLeftLine from "@/components/icons/activity-lines/ActivityBottomLeftLine.vue";
import StationTopLeftLine from "@/components/icons/activity-lines/ActivityTopLeftLine.vue";
import StationTopRightLine from "@/components/icons/activity-lines/ActivityTopRightLine.vue";
import {onBeforeUnmount, onMounted, ref, watch} from "vue";
import LegendItem from "@/components/map/LegendItem.vue";
import MobileMap from "@/components/map/MobileMap.vue";
import {usePageStore} from "@/stores/page.js";
import RuModal from "@/components/monoblock/first-monoblock/RuModal.vue";
import ModalSlider from "@/components/monoblock/ModalSlider.vue";
import GtuModal from "@/components/monoblock/first-monoblock/GtuModal.vue";
import GeneratorModal from "@/components/monoblock/first-monoblock/GeneratorModal.vue";
import AsutpModal from "@/components/monoblock/first-monoblock/AsutpModal.vue";
import ReductorModal from "@/components/monoblock/first-monoblock/ReductorModal.vue";
import RvpModal from "@/components/monoblock/first-monoblock/RvpModal.vue";
import MapModal1 from "@/components/map/map-modals/MapModal1.vue";
import MapModal2 from "@/components/map/map-modals/MapModal2.vue";
import MapModal3 from "@/components/map/map-modals/MapModal3.vue";
import MapModal4 from "@/components/map/map-modals/MapModal4.vue";
import MapModal5 from "@/components/map/map-modals/MapModal5.vue";
import MapModal6 from "@/components/map/map-modals/MapModal6.vue";
import MapModal8 from "@/components/map/map-modals/MapModal8.vue";
import MapModal7 from "@/components/map/map-modals/MapModal7.vue";
import MapModal9 from "@/components/map/map-modals/MapModal9.vue";
import MapModal10 from "@/components/map/map-modals/MapModal10.vue";
import MapModal12 from "@/components/map/map-modals/MapModal12.vue";
import MapModal11 from "@/components/map/map-modals/MapModal11.vue";
import MapModal13 from "@/components/map/map-modals/MapModal13.vue";
import MapModal14 from "@/components/map/map-modals/MapModal14.vue";
import MapModal15 from "@/components/map/map-modals/MapModal15.vue";
import MapModal18 from "@/components/map/map-modals/MapModal18.vue";
import MapModal17 from "@/components/map/map-modals/MapModal17.vue";
import MapModal16 from "@/components/map/map-modals/MapModal16.vue";
import MapModalService from "@/components/map/map-modals/MapModalService.vue";
import MapModalEngine from "@/components/map/map-modals/MapModalEngine.vue";
import anime from "animejs";
import Vue3autocounter from 'vue3-autocounter';
import {useHead} from "@vueuse/head";

//meta
useHead({
  title: 'Карта объектов генерации ГТЭнерго',
  meta: [
    {
      name: 'description',
      content: 'Карта генерирующих станций, сервисных и инжиниринговых центров.',
    },
  ],
});

const {points} = usePointsStore();
points.activeIndex = 3;

const controlStore = useControlStore();
controlStore.activeSlide = 4;
controlStore.nextPageLink = '/stations';
controlStore.prevPageLink = '/activity';

const legendList = ref([
  {
    img: '/map-icons/legend2.svg',
    title: 'сервисные центры:',
    list: ['екатеринбург', 'волгодонск', 'чехов'],
    openModal: () => {
      showModalService();
    },
  },
  {
    img: '/map-icons/legend1.svg',
    title: 'инжиниринговые центры:',
    list: ['санкт-петербург', 'екатеринбург'],
    openModal: () => {
      showModalEngine();
    },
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

//modal rvp
const modal1 = ref(false);
const showModal1 = () => {
  modal1.value = true;
};

//modal rvp
const modal2 = ref(false);
const showModal2 = () => {
  modal2.value = true;
};

//modal rvp
const modal3 = ref(false);
const showModal3 = () => {
  modal3.value = true;
};

//modal rvp
const modal4 = ref(false);
const showModal4 = () => {
  modal4.value = true;
};

const modal5 = ref(false);
const showModal5 = () => {
  modal5.value = true;
};

const modal6 = ref(false);
const showModal6 = () => {
  modal6.value = true;
};

const modal7 = ref(false);
const showModal7 = () => {
  modal7.value = true;
};

const modal8 = ref(false);
const showModal8 = () => {
  modal8.value = true;
};

const modal9 = ref(false);
const showModal9 = () => {
  modal9.value = true;
};

const modal10 = ref(false);
const showModal10 = () => {
  modal10.value = true;
};

const modal11 = ref(false);
const showModal11 = () => {
  modal11.value = true;
};

const modal12 = ref(false);
const showModal12 = () => {
  modal12.value = true;
};

const modal13 = ref(false);
const showModal13 = () => {
  modal13.value = true;
};

const modal14 = ref(false);
const showModal14 = () => {
  modal14.value = true;
};

const modal15 = ref(false);
const showModal15 = () => {
  modal15.value = true;
};

const modal16 = ref(false);
const showModal16 = () => {
  modal16.value = true;
};

const modal17 = ref(false);
const showModal17 = () => {
  modal17.value = true;
};

const modal18 = ref(false);
const showModal18 = () => {
  modal18.value = true;
};

const modalService = ref(false);
const showModalService = () => {
  modalService.value = true;
};

const modalEngine = ref(false);
const showModalEngine = () => {
  modalEngine.value = true;
};

const pageStore = usePageStore();
pageStore.isFirstVisit = false;

const windowWidth = ref(window.innerWidth);
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

// refs for animate
const titleBlock = ref('');
const statisticBlock = ref('');
const legendBlock = ref('');
const mapBlock = ref('');

const animateBlocks = () => {
  anime({
    targets: titleBlock.value,
    translateY: [-50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
  });
  anime({
    targets: mapBlock.value,
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800,
  });
  anime({
    targets: statisticBlock.value,
    translateX: [-100, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 1600,
  });
  anime({
    targets: legendBlock.value,
    translateY: [50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 2400,
  });
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
  animateBlocks();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});

const scaleMap = ref(false);

</script>

<template>
  <div class="custom-container">
    <h1 ref="titleBlock" class="title">
      <span class="yellow">карта объектов </span>
      генерации АО «ГТ Энерго»
    </h1>
    <Divider width="1503px"/>
    <transition name="map-out">
      <div v-if="!scaleMap && windowWidth < 768" class="mobile-map">
        <button @click="scaleMap = true">
          <img class="zoom" src="/map-icons/zoom-in.svg" alt="">
        </button>
        <div class="mobile-map-container">
          <img class="map" src="/bg-map2.png" alt="" style="width: 100%">
        </div>
      </div>
    </transition>
    <div ref="statisticBlock" v-if="windowWidth >= 1350" class="statistic">
      <StationTopLeftLine class="top-left-line"/>
      <StationTopRightLine class="top-right-line"/>
      <StationBottomLeftLine class="bottom-left-line"/>
      <StationBottomRightLine class="bottom-right-line"/>
      <div class="row statistic-top flex-nowrap">
        <div class="col px-0">
          <vue3autocounter class="num" ref='counter' :startAmount='0' :endAmount='18' :duration='3' :autoinit='true'/>
          <div class="subtitle">объектов <br> <span class="yellow">генерации</span></div>
        </div>
        <div class="col px-0">
          <vue3autocounter class="num" ref='counter' :startAmount='0' :endAmount='15' :duration='3' :autoinit='true'/>
          <div class="subtitle">регионов <br> <span class="yellow">россии</span></div>
        </div>
      </div>
      <div class="subtitle"><span class="yellow">мощность</span> всех объектов</div>
      <div class="row statistic-bottom flex-nowrap">
        <div class="col px-0">
          <div class="text">Мощность э/э</div>
          <p style="min-height: 65px; display: flex; align-items: baseline"><span><vue3autocounter class="num" ref='counter' :startAmount='0' :endAmount='400' :duration='4' :autoinit='true'/></span> МВт</p>
        </div>
        <div class="col px-0">
          <div class="text">Мощность т/э</div>
          <p style="min-height: 65px; white-space: nowrap; display: flex; align-items: baseline"><span><vue3autocounter class="num" ref='counter' :startAmount='0' :endAmount='1120' separator='' :duration='4' :autoinit='true'/></span> Гкал/ч</p>
        </div>
      </div>
    </div>
    <div ref="mapBlock" class="map-wrap">
      <button v-if="scaleMap" @click="scaleMap = false">
        <img class="zoom zoom-out" src="/map-icons/zoom-out.svg" alt="">
      </button>
      <img v-if="scaleMap" class="touch" src="/map-icons/touch.svg" alt="">
      <transition name="map">
        <div v-if="scaleMap || windowWidth >= 768" class="map">
          <div class="map-container">
            <img class="map-container__map" src="/map1.png" alt="">
            <div class="map-items">
              <div @click="showModal2" class="map-item map-item1">
                <p>ГТ ТЭц вельская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="165" height="31" viewBox="0 0 165 31" fill="none">
                  <circle cx="15" cy="16" r="14.5" fill="url(#paint0_radial_49_1424)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="15.7857" r="2.28571" fill="url(#paint1_radial_49_1424)" stroke="white"/>
                  <path d="M36.3937 16.3013L58.3081 1.27427L164.701 1.27427" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1424" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 16) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1424" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 15.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal3" class="map-item map-item2">
                <p>ГТ ТЭц <br> всеволожская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="162" height="36" viewBox="0 0 162 36" fill="none">
                  <circle cx="15" cy="21" r="14.5" fill="url(#paint0_radial_49_1417)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="20.7857" r="2.28571" fill="url(#paint1_radial_49_1417)" stroke="white"/>
                  <path d="M32.3101 16.0269L54.2244 0.999856L161.773 0.999857" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1417" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 21) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1417" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 20.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal7" class="map-item map-item3">
                <p>гт тэц лужская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="169" height="38" viewBox="0 0 169 38" fill="none">
                  <circle cx="154" cy="23" r="14.5" fill="url(#paint0_radial_2026_3)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="153.786" cy="22.7857" r="2.28571" fill="url(#paint1_radial_2026_3)" stroke="white"/>
                  <path d="M138 15L116.718 1.00001L0.500001 1.00001" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_2026_3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(154 23) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="0.9999" stop-color="#D9D9D9" stop-opacity="0"/>
                      <stop offset="1" stop-color="#F1A73B" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_2026_3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(153.786 22.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal14" class="map-item map-item4">
                <p>гт тэц саранская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="166" height="35" viewBox="0 0 166 35" fill="none">
                  <circle cx="15" cy="19.8491" r="14.5" fill="url(#paint0_radial_49_1437)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="19.6348" r="2.28571" fill="url(#paint1_radial_49_1437)" stroke="white"/>
                  <path d="M34.9997 16.3013L56.914 1.27427L86.4142 1.27427L165.041 1.27427" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1437" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 19.8491) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1437" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 19.6348) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal17" class="map-item map-item5">
                <p>гт тэц щелковская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="157" height="43" viewBox="0 0 157 43" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1588)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1588)" stroke="white"/>
                  <path d="M29.0008 28L50.9152 42.027L156.152 42.027" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1588" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1588" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal4" class="map-item map-item6">
                <p>гт тэц екатеринбургская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="163" height="35" viewBox="0 0 163 35" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1485)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1485)" stroke="white"/>
                  <path d="M34.0006 20L57.915 33.6247L162.574 33.6247" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1485" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1485" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal13" class="map-item map-item7">
                <p>гт тэц режевская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="159" height="50" viewBox="0 0 159 50" fill="none">
                  <circle cx="143.918" cy="15" r="14.5" fill="url(#paint0_radial_49_1478)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="143.704" cy="14.786" r="2.28571" fill="url(#paint1_radial_49_1478)" stroke="white"/>
                  <path d="M126.248 33.3237L104.333 49.3507L0.830079 49.3507" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1478" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(143.918 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1478" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(143.704 14.786) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal12" class="map-item map-item8">
                <p>гт тэц ревдинская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="182" height="37" viewBox="0 0 182 37" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1492)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1492)" stroke="white"/>
                  <path d="M35.1722 20.9692L57.0866 35.9962L181.396 35.9962" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1492" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1492" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="modal1 = true" class="map-item map-item9">
                <p>гт тэц <br> барнаульская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="173" height="44" viewBox="0 0 173 44" fill="none">
                  <circle cx="15" cy="29" r="14.5" fill="url(#paint0_radial_49_1511)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="28.7857" r="2.28571" fill="url(#paint1_radial_49_1511)" stroke="white"/>
                  <path d="M30.2337 16.3015L52.1481 1.27451L172.99 1.27451" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1511" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 29) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1511" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 28.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal8" class="map-item map-item10">
                <p>гт тэц <br> магнитогорская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="148" height="91" viewBox="0 0 148 91" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1504)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1504)" stroke="white"/>
                  <path d="M14.4998 36L39.4998 90.5L147.049 90.5" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1504" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1504" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal6" class="map-item map-item11">
                <p>гт тэц <br> касимовская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="151" height="41" viewBox="0 0 151 41" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1444)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1444)" stroke="white"/>
                  <path d="M28.9254 28.4795L42.8398 40.5065L150.967 40.5065" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1444" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1444" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal15" class="map-item map-item12">
                <p>гт тэц сасовская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="174" height="65" viewBox="0 0 174 65" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1574)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1574)" stroke="white"/>
                  <path d="M33.4995 22L73.9995 64L173.457 64" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1574" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1574" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal16" class="map-item map-item13">
                <p>гт тэц тамбовская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="143" height="53" viewBox="0 0 143 53" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1451)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1451)" stroke="white"/>
                  <path d="M23.4997 31.5L40.914 52.274L142.105 52.274" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1451" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1451" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal10" class="map-item map-item14">
                <p>гт тэц новочеркасская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="166" height="41" viewBox="0 0 166 41" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1465)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1465)" stroke="white"/>
                  <path d="M36.9993 22L58.9137 40.027L165.885 40.027" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1465" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1465" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal18" class="map-item map-item15">
                <p>гт тэц элистинская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="166" height="41" viewBox="0 0 166 41" fill="none">
                  <circle cx="15" cy="15" r="14.5" fill="url(#paint0_radial_49_1465)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="14.7857" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1465)" stroke="white"/>
                  <path d="M36.9993 22L58.9137 40.027L165.885 40.027" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1465" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(15 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1465" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(14.7857 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal5" class="map-item map-item16">
                <p>гт тэц крымская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="163" height="38" viewBox="0 0 163 38" fill="none">
                  <circle cx="148" cy="15" r="14.5" fill="url(#paint0_radial_49_1458)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="147.786" cy="14.7857" r="2.28571" fill="url(#paint1_radial_49_1458)" stroke="white"/>
                  <path d="M133.017 26.7913L110.103 36.8183L55.1726 36.8183L0.242188 36.8183" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1458" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(148 15) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1458" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(147.786 14.7857) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal9" class="map-item map-item17">
                <p>гт тэц <br> мичуринская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="34" viewBox="0 0 201 34" fill="none">
                  <circle cx="185.686" cy="15.4609" r="14.5" fill="url(#paint0_radial_49_1567)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="185.471" cy="15.2467" r="2.28571" fill="url(#paint1_radial_49_1567)" stroke="white"/>
                  <path d="M165.501 15.5002L120.001 33.0002L0.314454 33.0002" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1567" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(185.686 15.4609) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1567" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(185.471 15.2467) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div @click="showModal11" class="map-item map-item18">
                <p>гт тэц орловская</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="163" height="35" viewBox="0 0 163 35" fill="none">
                  <circle cx="147.648" cy="19.2522" r="14.5" fill="url(#paint0_radial_49_1581)" fill-opacity="0.7"
                          stroke="white"/>
                  <circle cx="147.434" cy="19.0382" r="2.28571" fill="url(#paint1_radial_49_1581)" stroke="white"/>
                  <path d="M128.5 13.5L104.798 1.27434L0.138672 1.27433" stroke="white"/>
                  <defs>
                    <radialGradient id="paint0_radial_49_1581" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(147.648 19.2522) rotate(90) scale(15)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="paint1_radial_49_1581" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(147.434 19.0382) rotate(90) scale(2.78571)">
                      <stop stop-color="#D9D9D9"/>
                      <stop offset="1" stop-color="#D9D9D9" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <img @click="showModalService" class="map-icon map-icon1" style="cursor: pointer"
                   src="/map-icons/service1.svg" alt="">
              <img @click="showModalService" class="map-icon map-icon2" style="cursor: pointer"
                   src="/map-icons/map-icon2.svg" alt="">
              <img @click="showModalEngine" class="map-icon map-icon3" style="cursor: pointer"
                   src="/map-icons/map-icon3.svg" alt="">
              <img @click="showModalEngine" class="map-icon map-icon4" style="cursor: pointer"
                   src="/map-icons/map-icon4.svg" alt="">
              <img @click="showModalService" class="map-icon map-icon5" style="cursor: pointer"
                   src="/map-icons/service3.svg" alt="">
            </div>
          </div>
        </div>
      </transition>
    </div>
    <div ref="legendBlock" class="legend">
      <LegendItem
        v-for="legend in legendList"
        :img="legend.img"
        :title="legend.title"
        :list="legend.list"
        @click="legend.openModal()"
      />
    </div>
    <template v-if="windowWidth <= 1350">
      <div class="statistic">
        <StationTopLeftLine class="top-left-line"/>
        <StationTopRightLine class="top-right-line"/>
        <StationBottomLeftLine class="bottom-left-line"/>
        <StationBottomRightLine class="bottom-right-line"/>
        <div class="row statistic-top flex-nowrap">
          <div class="col px-0">
            <vue3autocounter class="num" ref='counter' :startAmount='0' :endAmount='18' :duration='3' :autoinit='true'/>
            <div class="subtitle">объектов <br> <span class="yellow">генерации</span></div>
          </div>
          <div class="col px-0">
            <vue3autocounter class="num" ref='counter' :startAmount='0' :endAmount='15' :duration='3' :autoinit='true'/>
            <div class="subtitle">регионов <br> <span class="yellow">россии</span></div>
          </div>
        </div>
        <div class="subtitle"><span class="yellow">мощность</span> всех объектов</div>
        <div class="row statistic-bottom flex-nowrap">
          <div class="col px-0">
            <div class="text">Мощность э/э</div>
            <p class="mini"><span><vue3autocounter class="num" ref='counter' :startAmount='0' :endAmount='400' :duration='4' :autoinit='true'/></span> МВт</p>
          </div>
          <div class="col px-0">
            <div class="text">Мощность т/э</div>
            <p class="mini"><span><vue3autocounter class="num" ref='counter' :startAmount='0' :endAmount='1120' :duration='4' :autoinit='true'/></span> Гкал/ч</p>
          </div>
        </div>
      </div>
    </template>
    <transition name="modal">
      <MapModal1 v-if="modal1" @close="modal1 = false"/>
    </transition>
    <transition name="modal">
      <MapModal2 v-if="modal2" @close="modal2 = false"/>
    </transition>
    <transition name="modal">
      <MapModal3 v-if="modal3" @close="modal3 = false"/>
    </transition>
    <transition name="modal">
      <MapModal4 v-if="modal4" @close="modal4 = false"/>
    </transition>
    <transition name="modal">
      <MapModal5 v-if="modal5" @close="modal5 = false"/>
    </transition>
    <transition name="modal">
      <MapModal6 v-if="modal6" @close="modal6 = false"/>
    </transition>
    <transition name="modal">
      <MapModal7 v-if="modal7" @close="modal7 = false"/>
    </transition>
    <transition name="modal">
      <MapModal8 v-if="modal8" @close="modal8 = false"/>
    </transition>
    <transition name="modal">
      <MapModal9 v-if="modal9" @close="modal9 = false"/>
    </transition>
    <transition name="modal">
      <MapModal10 v-if="modal10" @close="modal10 = false"/>
    </transition>
    <transition name="modal">
      <MapModal11 v-if="modal11" @close="modal11 = false"/>
    </transition>
    <transition name="modal">
      <MapModal12 v-if="modal12" @close="modal12 = false"/>
    </transition>
    <transition name="modal">
      <MapModal13 v-if="modal13" @close="modal13 = false"/>
    </transition>
    <transition name="modal">
      <MapModal14 v-if="modal14" @close="modal14 = false"/>
    </transition>
    <transition name="modal">
      <MapModal15 v-if="modal15" @close="modal15 = false"/>
    </transition>
    <transition name="modal">
      <MapModal16 v-if="modal16" @close="modal16 = false"/>
    </transition>
    <transition name="modal">
      <MapModal17 v-if="modal17" @close="modal17 = false"/>
    </transition>
    <transition name="modal">
      <MapModal18 v-if="modal18" @close="modal18 = false"/>
    </transition>
    <transition name="modal">
      <MapModalService v-if="modalService" @close="modalService = false"/>
    </transition>
    <transition name="modal">
      <MapModalEngine v-if="modalEngine" @close="modalEngine = false"/>
    </transition>
  </div>
</template>

<style scoped lang="scss">
.map-enter-active {
  transition: all 0.6s ease;
}

.map-enter-from {
  transform: scale(0.75);
}

.map-out-enter-active {
  transition: all 0.6s ease;
}

.map-out-enter-from {
  transform: scale(1.5);
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(1.1);
}

.statistic {
  max-width: 550px;
  min-height: 390px;
  display: flex;
  flex-direction: column;
  align-items: baseline;
  padding: 50px 35px;
  position: absolute;
  z-index: 10;
  right: 120px;
  bottom: 185px;
  background: linear-gradient(237deg, rgba(241, 167, 59, 0.30) -6.48%, rgba(241, 167, 59, 0.00) 28.88%), linear-gradient(71deg, rgba(241, 167, 59, 0.30) 0%, rgba(241, 167, 59, 0.00) 33.46%);

  &-top {
    margin-bottom: 40px;
    width: 100%;
  }

  &-bottom {
    margin-top: 20px;
    width: 100%;
  }
}

.num {
  font-family: Benzin;
  color: #F1A73B;
  font-size: 40px;
  font-weight: 600 !important;
  letter-spacing: 4px;
  width: 137px;
  text-transform: uppercase;
  display: block;
}

.subtitle {
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 1.8px;
  text-transform: uppercase
}

.top-left-line {
  position: absolute;
  top: 0;
  left: -5px;
}

.top-right-line {
  position: absolute;
  top: 0;
  right: -10px;
}

.bottom-left-line {
  position: absolute;
  bottom: 0;
  left: -7px;
}

.bottom-right-line {
  position: absolute;
  bottom: 0;
  right: 0;
}

.legend {
  position: absolute;
  bottom: 0;
  left: 50%;
  display: flex;
  row-gap: 20px;
  column-gap: 70px;
  flex-basis: 50%;
  justify-content: center;
}

.map-wrap {
  position: relative;

  button {
    border: 0;
    padding: 0;
    margin: 0;
    background: transparent;
  }
}

.map {
  overflow: hidden;
}

.mobile-map {
  position: relative;
  overflow: hidden;
  margin-right: -15px;

  button {
    border: 0;
    padding: 0;
    margin: 0;
    background: transparent;
  }
}

.map-container {
  position: relative;
  min-height: 550px;
  width: 1630px;
  overflow: hidden;
  margin-top: 40px;
  padding-top: 40px;

  &__map {
    position: absolute;
    bottom: -23%;
    left: 0;
    width: 100%;
  }

  //background: url("/map1.png") left/cover no-repeat;
}

.map-item {
  color: #FFF;
  font-size: 10px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  position: absolute;
  cursor: pointer;

  svg {
    width: 80%;
  }

  &:hover {
    p {
      color: $text-yellow;
    }

    svg {
      path {
        stroke: $text-yellow;
      }

      circle {
        stroke: $text-yellow;
      }

      defs {
        radialGradient {
          stop {
            stop-color: $text-yellow;
          }
        }
      }
    }
  }
}

.map-item1 {
  top: 27%;
  left: 22%;

  p {
    padding-left: 60px;
    padding-bottom: 4px;
  }
}

.map-item2 {
  top: 36%;
  left: 16%;

  p {
    padding-left: 56px;
    padding-bottom: 4px;
  }
}

.map-item3 {
  top: 47%;
  left: 7%;

  p {
    position: absolute;
    right: 42px;
    bottom: 36px;
  }
}

.map-item4 {
  top: 40%;
  left: 25%;

  p {
    padding-left: 56px;
    padding-bottom: 4px;
  }
}

.map-item5 {
  top: 47%;
  left: 18%;

  p {
    position: absolute;
    left: 43px;
    top: 7px;
    padding-bottom: 4px;
  }
}

.map-item6 {
  top: 43%;
  left: 34%;

  p {
    position: absolute;
    left: 53px;
    top: 1px;
    padding-bottom: 4px;
  }
}

.map-item7 {
  top: 51%;
  left: 26%;

  p {
    position: absolute;
    left: -74px;
    top: 28px;
    padding-bottom: 4px;
  }
}

.map-item8 {
  top: 51%;
  left: 37.5%;

  p {
    position: absolute;
    left: 48px;
    top: 3px;
    padding-bottom: 4px;
  }
}

.map-item9 {
  top: 62%;
  left: 46%;

  p {
    padding-left: 45px;
  }
}

.map-item10 {
  top: 57%;
  left: 34%;

  p {
    position: absolute;
    left: 36px;
    top: 52px;
    padding-bottom: 4px;
  }
}

.map-item11 {
  top: 60%;
  left: 22%;

  p {
    position: absolute;
    left: 33px;
    top: 6px;
    padding-bottom: 4px;
    white-space: nowrap;
  }
}

.map-item12 {
  top: 63%;
  left: 19%;

  p {
    position: absolute;
    right: -40px;
    top: 39px;
    padding-bottom: 4px;
  }
}

.map-item13 {
  top: 70%;
  left: 20%;

  p {
    position: absolute;
    left: 35px;
    top: 30px;
    padding-bottom: 4px;
    white-space: nowrap;
  }
}

.map-item14 {
  top: 80%;
  left: 19%;

  p {
    position: absolute;
    left: 50px;
    top: 20px;
    padding-bottom: 4px;
    white-space: nowrap;
  }
}

.map-item15 {
  bottom: 3%;
  left: 21%;

  p {
    position: absolute;
    right: -58px;
    top: 19px;
    padding-bottom: 4px;
  }
}

.map-item16 {
  bottom: 6%;
  left: 11%;

  p {
    position: absolute;
    right: 60px;
    top: 3px;
    padding-bottom: 4px;
  }
}

.map-item17 {
  top: 68%;
  left: 9%;
  position: absolute;

  p {
    position: absolute;
    right: 106px;
    top: 0;
    padding-bottom: 4px;
    text-align: right;
  }
}

.map-item18 {
  top: 63%;
  left: 9%;

  p {
    position: absolute;
    right: 77px;
    top: -25px;
    padding-bottom: 4px;
  }
}

.map-icon {
  &:hover {
    transition: all .24s ease;
    transform: scale(1.1);
  }
}

.map-icon1 {
  position: absolute;
  top: 59%;
  left: 15%;
  width: 60px;
}

.map-icon2 {
  position: absolute;
  top: 48%;
  left: 33%;
  width: 60px;
}

.map-icon3 {
  position: absolute;
  top: 58%;
  left: 37%;
  width: 60px;
}

.map-icon4 {
  position: absolute;
  top: 39%;
  left: 11%;
  width: 60px;
}

.map-icon5 {
  position: absolute;
  bottom: 13%;
  left: 14%;
  width: 60px;
}

.zoom {
  position: absolute;
  z-index: 1;
  top: 28px;
  left: 12px;
  width: 49px;
  height: 49px;
}

.touch {
  position: absolute;
  z-index: 1;
  top: 20px;
  right: 20px;
}

@media (max-width: 1450px) {
  .statistic {
    margin-top: 450px;
  }
  .num {
    font-size: 30px;
  }
  .statistic {
    margin-top: 0;
    padding: 20px;
    max-width: 430px;
    top: 220px;
    bottom: auto;
  }
}

@media (max-width: 1350px) {
  .num {
    font-size: 30px;
  }
  .statistic {
    position: relative;
    margin: 40px auto;
    padding: 20px;
    max-width: 430px;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
  }

  .legend {
    position: unset;
  }
}

@media (max-width: 980px) {
  .map-container {
    left: -90px;

  }
  .map {
    overflow-x: scroll;
  }
  .map-container {
    overflow-x: scroll;
  }
}

@media (max-width: 900px) {
  .statistic {
    margin: 60px auto 0px auto;
    padding: 20px;
  }
  .legend {
    flex-direction: column;
    padding-left: 0;
  }
  //.map-container {
  //  background: url("/map1.png") left/cover no-repeat;
  //}
}

@media (max-width: 768px) {
  .num {
    font-size: 27px;
  }
  .subtitle {
    font-size: 14px;
    font-weight: 500;
  }
  .statistic-top {
    column-gap: 8px;
    margin-top: 28px;
  }
  .statistic-bottom {
    column-gap: 8px;
  }
  .text {
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 1.3px;
  }
  .mini {
    font-family: Manrope;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    letter-spacing: 1.3px;
  }
}

@media (min-width: 1940px) {
  .statistic {
    bottom: auto;
    top: 235px;
  }
}

</style>