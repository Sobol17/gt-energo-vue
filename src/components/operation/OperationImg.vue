<script setup>
import {onBeforeUnmount, onMounted, ref} from "vue";
import OperationCircle from "@/components/operation/OperationCircle.vue";
import anime from 'animejs/lib/anime.es.js';

const circles = ref([
  {
    number: 1,
    text: "Компрессор",
  },
  {
    number: 2,
    text: "Турбина",
  },
  {
    number: 4,
    text: "Турбогенератор",
  },
  {
    number: 3,
    text: "Камера сгорания",
  },
  {
    number: 5,
    text: "Комплексное воздухо очистительное устройство (КВОУ)",
  },
  {
    number: 6,
    text: "Рекуперативный воздухоподогреватель (РВП)",
  },
  {
    number: 7,
    text: "Котёл-утилизатор водогрейный (КУВ)",
  },
  {
    number: 8,
    text: "Распределительное устройство",
  },
  {
    number: 9,
    text: "Насосы сетевой воды",
  },
  {
    number: 10,
    text: "Водоподготовительная установка (ВПУ)",
  },
  {
    number: 11,
    text: "Сетевые теплообменники",
  },
  {
    number: 12,
    text: "Дымовая труба",
  },
  {
    number: 13,
    text: "Трансформатор собственных нужд",
  },
  {
    number: 14,
    text: "Газораспределительная станция",
  },
  {
    number: 15,
    text: "Распределительное устройство собственных нужд",
  },
])
const showCircles = ref(false);

const windowWidth = ref(window.innerWidth);
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

const elem1 = ref('');
const elem2 = ref('');
const elem3 = ref('');
const elem4 = ref('');
const elem5 = ref('');
const elem6 = ref('');
const elem7 = ref('');
const elem8 = ref('');
const elem9 = ref('');
const elem10 = ref('');
const elem11 = ref('');
const elem12 = ref('');
const elem13 = ref('');
const elem14 = ref('');
const elem15 = ref('');
const elem16 = ref('');
const elem17 = ref('');
const elem18 = ref('');
const elem19 = ref('');
const elem20 = ref('');
const elem21 = ref('');
const elem22 = ref('');
const elem23 = ref('');
const elem24 = ref('');
const elem25 = ref('');
const elem26 = ref('');
const elem27 = ref('');
const elem28 = ref('');
const elem29 = ref('');
const elem30 = ref('');
const elem31 = ref('');
const elem32 = ref('');
const elem33 = ref('');
const elem34 = ref('');
const elem35 = ref('');
const elem36 = ref('');
const elem37 = ref('');
const elem38 = ref('');
const elem39 = ref('');
const elem40 = ref('');
const elem41 = ref('');
const elem42 = ref('');
const elem43 = ref('');
const elem44 = ref('');
const elem45 = ref('');
const elem46 = ref('');
const elem47 = ref('');
const elem48 = ref('');
const elem49 = ref('');
const elem50 = ref('');
const elem51 = ref('');
const elem52 = ref('');
const elem53 = ref('');
const elem54 = ref('');
const elem55 = ref('');
const elem56 = ref('');
const elem57 = ref('');
const elem58 = ref('');
const elem59 = ref('');
const elem60 = ref('');
const elem61 = ref('');
const elem62 = ref('');
const elem63 = ref('');
const elem64 = ref('');
const elem65 = ref('');
const elem66 = ref('');
const elem67 = ref('');
const elem68 = ref('');
const elem69 = ref('');
const elem70 = ref('');
const elem71 = ref('');
const elem72 = ref('');
const elem73 = ref('');
const elem74 = ref('');
const elem75 = ref('');
const elem76 = ref('');
const elem77 = ref('');
const elem78 = ref('');
const elem79 = ref('');
const elem80 = ref('');
const elem81 = ref('');
const elem82 = ref('');
const elem83 = ref('');
const elem84 = ref('');
const elem85 = ref('');
const elem86 = ref('');
const elem87 = ref('');
const elem88 = ref('');
const elem89 = ref('');
const elem90 = ref('');
const elem91 = ref('');
const elem92 = ref('');
const elem93 = ref('');
const elem94 = ref('');
const elem95 = ref('');
const elem96 = ref('');
const elem97 = ref('');
const elem98 = ref('');
const elem99 = ref('');
const elem100 = ref('');
const elem101 = ref('');
const elem102 = ref('');
const elem103 = ref('');
const elem104 = ref('');
const elem105 = ref('');
const elem106 = ref('');
const elem107 = ref('');
const elem108 = ref('');
const elem109 = ref('');
const elem110 = ref('');
const elem111 = ref('');
const elem112 = ref('');
const elem113 = ref('');
const elem114 = ref('');
const elem115 = ref('');
const elem116 = ref('');
const elem117 = ref('');
const elem118 = ref('');

const animateElements = () => {
  anime({
    targets: elem1.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 400,
  });
  anime({
    targets: elem2.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 400,
  });
  anime({
    targets: elem3.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 400,
  });
  anime({
    targets: elem4.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 800,
  });
  anime({
    targets: elem5.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 1200,
  });
  anime({
    targets: elem6.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 1200,
  });
  anime({
    targets: elem7.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 1600,
  });
  anime({
    targets: elem8.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 2000,
  });
  anime({
    targets: elem9.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 2000,
  });
  anime({
    targets: elem10.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 2400,
  });
  anime({
    targets: elem11.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 2400,
  });
  anime({
    targets: elem12.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 2400,
  });
  anime({
    targets: elem13.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 2800,
  });
  anime({
    targets: elem14.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 2800,
  });
  anime({
    targets: elem15.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem16.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem17.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem18.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem19.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem20.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem21.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem22.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem23.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem24.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem25.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem26.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem27.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 3200,
  });
  anime({
    targets: elem28.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4000,
  });
  anime({
    targets: elem29.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4000,
  });
  anime({
    targets: elem30.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4000,
    complete: () => {
      anime({
        targets: elem7.value,
        fillOpacity: [1, 0.5, 1],
        duration: 2000,
        easing: 'easeInOutQuad',
      });
    }
  });
  anime({
    targets: elem31.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4000,
  });
  anime({
    targets: elem32.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4000,
  });
  anime({
    targets: elem38.value,
    strokeOpacity: [0, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4000,
  });
  anime({
    targets: elem33.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4000,
  });
  anime({
    targets: elem34.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4400,
  });
  anime({
    targets: elem35.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4400,
  });
  anime({
    targets: elem36.value,
    strokeOpacity: [0, 1],
    fillOpacity: [0, 0.2],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4800,
  });
  anime({
    targets: elem37.value,
    fillOpacity: [0, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 4800,
    complete: () => {
      anime({
        targets: elem36.value,
        strokeOpacity: [1, 0],
        fillOpacity: [0.2, 0],
        duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
        easing: 'easeInOutQuad',
        delay: 2000,
      });
      anime({
        targets: elem37.value,
        fillOpacity: [1, 0],
        duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
        easing: 'easeInOutQuad',
        delay: 2000,
      });
    }
  });
  anime({
    targets: elem39.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 7800,
  });
  anime({
    targets: elem40.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 7800,
  });
  anime({
    targets: elem41.value,
    fillOpacity: [0.2, 0.8],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 7800,
  });
  anime({
    targets: elem42.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 7800,
  });
  anime({
    targets: elem43.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 7800,
  });
  anime({
    targets: elem44.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 7800,
  });
  anime({
    targets: elem45.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 8200,
  });
  anime({
    targets: elem46.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 8200,
  });
  anime({
    targets: elem47.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 8400,
  });
  anime({
    targets: elem48.value,
    fillOpacity: [0.2, 0.8],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 8800,
  });
  anime({
    targets: elem49.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 8800,
  });
  anime({
    targets: elem50.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 8800,
  });
  anime({
    targets: elem51.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 8800,
  });
  anime({
    targets: elem52.value,
    fillOpacity: [0.2, 0.8],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 8800,
  });
  anime({
    targets: elem53.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 11200,
  });
  anime({
    targets: elem54.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 9600,
  });
  anime({
    targets: elem55.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10000,
  });
  anime({
    targets: elem56.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10000,
  });
  anime({
    targets: elem57.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10000,
  });
  anime({
    targets: elem58.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem59.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem60.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10800,
  });
  anime({
    targets: elem61.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10800,
  });
  anime({
    targets: elem62.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10800,
  });
  anime({
    targets: elem63.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 11500,
  });
  anime({
    targets: elem64.value,
    fillOpacity: [0.2, 0.8],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 11500,
  });
  anime({
    targets: elem65.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10800,
  });
  anime({
    targets: elem66.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 11000,
  });
  anime({
    targets: elem67.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 11600,
  });
  anime({
    targets: elem68.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 11000,
  });
  anime({
    targets: elem69.value,
    fillOpacity: [0.2, 0.8],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 9800,
  });
  anime({
    targets: elem70.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 9800,
  });
  anime({
    targets: elem71.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 9800,
  });
  anime({
    targets: elem72.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 9800,
  });
  anime({
    targets: elem73.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 9800,
  });
  anime({
    targets: elem74.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 9800,
  });
  anime({
    targets: elem75.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem76.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem77.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem78.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem79.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem80.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem81.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem82.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem83.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem84.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem85.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem86.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem88.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem89.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem87.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem90.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem91.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem92.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem93.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem94.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem95.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem96.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem97.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem98.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem99.value,
    fillOpacity: [0.2, 0.8],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem100.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem101.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem102.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem103.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem103.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem104.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem105.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem106.value,
    fillOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem107.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem108.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem109.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem110.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem111.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem112.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem113.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem114.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem115.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem116.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  anime({
    targets: elem117.value,
    strokeOpacity: [0.2, 1],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 12000,
  });
  anime({
    targets: elem118.value,
    strokeOpacity: [0.2, 1],
    fillOpacity: [0.2, 0.8],
    duration: 800, filter: ['drop-shadow(0px 0px 3px rgba(255, 255, 255, 0.7))'],
    easing: 'easeInOutQuad',
    delay: 10400,
  });
  showNums();
};

defineExpose({
  animateElements,
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});

const showNums = () => {
  setTimeout(() => {
    showCircles.value = true;
  }, 3000);
};

onMounted(() => {
  animateElements();
  window.addEventListener('resize', handleResize);
});
</script>

<template>
  <div class="cont">
    <svg width="1072" height="643" viewBox="0 0 1072 643" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path  ref="elem36" d="M244 551V388.674H410.128V302H516V551H244Z" fill="#6489FF" fill-opacity="0.2" stroke="#6489FF" stroke-width="2"/>
      <path ref="elem37" xmlns="http://www.w3.org/2000/svg"
            d="M269.608 534.64V536.25H263.014V545H261.194V534.64H269.608ZM274.158 537.034C275.334 537.034 276.389 537.258 277.322 537.706C278.255 538.154 278.722 538.943 278.722 540.072V545H277.168L276.972 543.53C276.841 543.801 276.566 544.062 276.146 544.314C275.735 544.557 275.236 544.753 274.648 544.902C274.069 545.051 273.472 545.126 272.856 545.126C272.137 545.126 271.358 544.977 270.518 544.678C269.678 544.379 269.258 543.726 269.258 542.718C269.258 542.055 269.44 541.551 269.804 541.206C270.168 540.851 270.565 540.623 270.994 540.52C271.423 540.408 271.806 540.352 272.142 540.352C273.757 540.352 274.872 540.343 275.488 540.324C276.113 540.296 276.519 540.245 276.706 540.17C276.893 540.086 276.991 539.941 277 539.736V539.61C276.991 539.377 276.851 539.162 276.58 538.966C276.319 538.761 275.969 538.597 275.53 538.476C275.091 538.355 274.625 538.294 274.13 538.294C273.29 538.275 272.576 538.392 271.988 538.644C271.4 538.896 271.106 539.302 271.106 539.862H269.342C269.342 539.143 269.599 538.574 270.112 538.154C270.625 537.734 271.246 537.445 271.974 537.286C272.702 537.118 273.43 537.034 274.158 537.034ZM273.528 543.586C274.835 543.586 275.735 543.32 276.23 542.788C276.734 542.256 276.986 541.654 276.986 540.982C276.529 541.327 275.595 541.5 274.186 541.5C273.411 541.5 272.809 541.523 272.38 541.57C271.96 541.617 271.647 541.71 271.442 541.85C271.237 541.981 271.125 542.177 271.106 542.438C271.134 542.793 271.325 543.073 271.68 543.278C272.044 543.483 272.66 543.586 273.528 543.586ZM290.648 542.55C290.639 543.502 290.205 544.202 289.346 544.65C288.487 545.089 287.367 545.308 285.986 545.308C284.978 545.308 284.11 545.177 283.382 544.916C282.663 544.645 282.113 544.267 281.73 543.782C281.357 543.297 281.17 542.737 281.17 542.102H282.92C282.92 542.699 283.214 543.143 283.802 543.432C284.399 543.721 285.127 543.871 285.986 543.88C286.779 543.889 287.456 543.787 288.016 543.572C288.576 543.357 288.856 543.012 288.856 542.536C288.856 542.312 288.814 542.153 288.73 542.06C288.655 541.957 288.455 541.883 288.128 541.836C287.811 541.78 287.283 541.752 286.546 541.752H284.642V540.464H286.546C287.246 540.464 287.778 540.403 288.142 540.282C288.515 540.161 288.702 539.927 288.702 539.582C288.702 539.265 288.436 539.031 287.904 538.882C287.381 538.723 286.742 538.644 285.986 538.644C285.127 538.625 284.399 538.705 283.802 538.882C283.214 539.059 282.92 539.353 282.92 539.764H281.17C281.17 538.775 281.669 538.103 282.668 537.748C283.667 537.393 284.773 537.216 285.986 537.216C287.199 537.216 288.245 537.361 289.122 537.65C290.009 537.939 290.452 538.555 290.452 539.498C290.452 540.235 290.186 540.749 289.654 541.038C290.317 541.327 290.648 541.827 290.648 542.536V542.55ZM297.89 537.048C298.805 537.048 299.626 537.225 300.354 537.58C301.092 537.935 301.666 538.429 302.076 539.064C302.496 539.689 302.706 540.394 302.706 541.178C302.706 541.953 302.496 542.657 302.076 543.292C301.666 543.917 301.092 544.407 300.354 544.762C299.626 545.117 298.805 545.294 297.89 545.294C297.013 545.294 296.187 545.117 295.412 544.762C294.647 544.398 294.036 543.903 293.578 543.278C293.121 542.643 292.892 541.943 292.892 541.178C292.892 540.403 293.121 539.703 293.578 539.078C294.036 538.443 294.647 537.949 295.412 537.594C296.178 537.23 297.004 537.048 297.89 537.048ZM297.904 544.034C298.763 544.034 299.486 543.805 300.074 543.348C300.662 542.881 300.956 542.158 300.956 541.178C300.956 540.198 300.662 539.475 300.074 539.008C299.486 538.541 298.763 538.308 297.904 538.308C297.363 538.308 296.845 538.406 296.35 538.602C295.856 538.798 295.45 539.111 295.132 539.54C294.824 539.969 294.67 540.515 294.67 541.178C294.67 541.841 294.824 542.387 295.132 542.816C295.45 543.236 295.851 543.544 296.336 543.74C296.831 543.936 297.354 544.034 297.904 544.034ZM306.917 542.396C306.907 542.48 306.903 542.597 306.903 542.746L306.917 542.396ZM313.175 541.01C313.781 541.131 314.234 541.337 314.533 541.626C314.841 541.906 314.995 542.312 314.995 542.844V542.872C314.995 543.385 314.859 543.801 314.589 544.118C314.318 544.426 313.889 544.655 313.301 544.804C312.722 544.944 311.947 545.014 310.977 545.014H305.153V537.37H311.173H311.411C312.353 537.37 313.077 537.529 313.581 537.846C314.094 538.163 314.351 538.625 314.351 539.232V539.288C314.351 539.736 314.253 540.1 314.057 540.38C313.87 540.66 313.576 540.87 313.175 541.01ZM312.643 539.54C312.643 539.241 312.563 539.027 312.405 538.896C312.246 538.765 312.041 538.686 311.789 538.658C311.546 538.621 311.187 538.602 310.711 538.602H306.917V540.534L310.501 540.562H310.711C311.187 540.562 311.541 540.548 311.775 540.52C312.017 540.492 312.223 540.408 312.391 540.268C312.559 540.119 312.643 539.876 312.643 539.54ZM310.949 543.712C311.481 543.712 311.887 543.698 312.167 543.67C312.456 543.633 312.689 543.544 312.867 543.404C313.044 543.255 313.133 543.021 313.133 542.704C313.133 542.387 313.044 542.158 312.867 542.018C312.689 541.878 312.456 541.794 312.167 541.766C311.887 541.729 311.481 541.71 310.949 541.71H310.921H306.917V543.712H310.949ZM322.209 537.034C323.385 537.034 324.44 537.258 325.373 537.706C326.306 538.154 326.773 538.943 326.773 540.072V545H325.219L325.023 543.53C324.892 543.801 324.617 544.062 324.197 544.314C323.786 544.557 323.287 544.753 322.699 544.902C322.12 545.051 321.523 545.126 320.907 545.126C320.188 545.126 319.409 544.977 318.569 544.678C317.729 544.379 317.309 543.726 317.309 542.718C317.309 542.055 317.491 541.551 317.855 541.206C318.219 540.851 318.616 540.623 319.045 540.52C319.474 540.408 319.857 540.352 320.193 540.352C321.808 540.352 322.923 540.343 323.539 540.324C324.164 540.296 324.57 540.245 324.757 540.17C324.944 540.086 325.042 539.941 325.051 539.736V539.61C325.042 539.377 324.902 539.162 324.631 538.966C324.37 538.761 324.02 538.597 323.581 538.476C323.142 538.355 322.676 538.294 322.181 538.294C321.341 538.275 320.627 538.392 320.039 538.644C319.451 538.896 319.157 539.302 319.157 539.862H317.393C317.393 539.143 317.65 538.574 318.163 538.154C318.676 537.734 319.297 537.445 320.025 537.286C320.753 537.118 321.481 537.034 322.209 537.034ZM321.579 543.586C322.886 543.586 323.786 543.32 324.281 542.788C324.785 542.256 325.037 541.654 325.037 540.982C324.58 541.327 323.646 541.5 322.237 541.5C321.462 541.5 320.86 541.523 320.431 541.57C320.011 541.617 319.698 541.71 319.493 541.85C319.288 541.981 319.176 542.177 319.157 542.438C319.185 542.793 319.376 543.073 319.731 543.278C320.095 543.483 320.711 543.586 321.579 543.586ZM339.035 544.972H337.285V543.026H333.533L331.405 544.972H329.221L331.629 542.76C330.892 542.555 330.318 542.233 329.907 541.794C329.506 541.346 329.305 540.805 329.305 540.17V540.114C329.305 539.563 329.487 539.078 329.851 538.658C330.225 538.229 330.743 537.897 331.405 537.664C332.077 537.431 332.847 537.314 333.715 537.314H339.035V544.972ZM331.055 540.226C331.055 540.693 331.181 541.033 331.433 541.248C331.695 541.463 332.012 541.598 332.385 541.654C332.759 541.701 333.253 541.724 333.869 541.724H333.897H337.285V538.672C335.689 538.672 334.667 538.658 334.219 538.63C334.154 538.621 334.037 538.616 333.869 538.616C333.253 538.616 332.759 538.644 332.385 538.7C332.012 538.747 331.695 538.887 331.433 539.12C331.181 539.353 331.055 539.722 331.055 540.226ZM357.389 537.37V538.924H353.595V545H351.845V538.924H347.995V537.37H357.389ZM370.307 537.37L365.827 546.722C365.603 547.142 365.216 547.417 364.665 547.548C364.124 547.688 363.447 547.758 362.635 547.758L362.621 546.036C363.051 546.036 363.354 545.994 363.531 545.91C363.709 545.835 363.797 545.723 363.797 545.574C363.797 545.471 363.76 545.345 363.685 545.196C363.62 545.056 363.578 544.967 363.559 544.93L359.625 537.37H361.599L365.113 544.678L368.333 537.37H370.307ZM381.703 541.36C381.684 542.032 381.525 542.667 381.227 543.264C380.928 543.852 380.499 544.333 379.939 544.706C379.388 545.07 378.739 545.252 377.993 545.252C376.378 545.252 375.146 544.851 374.297 544.048V547.66H372.547V537.37H374.003L374.227 538.49C375.104 537.631 376.359 537.202 377.993 537.202C378.711 537.202 379.346 537.379 379.897 537.734C380.457 538.089 380.895 538.574 381.213 539.19C381.53 539.806 381.693 540.497 381.703 541.262V541.304V541.36ZM377.013 544.02C377.619 544.02 378.133 543.88 378.553 543.6C378.982 543.311 379.304 542.956 379.519 542.536C379.743 542.107 379.859 541.691 379.869 541.29C379.859 540.814 379.752 540.361 379.547 539.932C379.351 539.493 379.038 539.134 378.609 538.854C378.189 538.565 377.657 538.42 377.013 538.42C376.481 538.42 376.009 538.555 375.599 538.826C375.188 539.087 374.866 539.433 374.633 539.862C374.409 540.282 374.297 540.725 374.297 541.192C374.297 541.705 374.409 542.177 374.633 542.606C374.857 543.035 375.174 543.381 375.585 543.642C376.005 543.894 376.481 544.02 377.013 544.02ZM393.832 541.472V541.486C393.823 543.978 392.255 545.224 389.128 545.224C387.635 545.224 386.459 544.893 385.6 544.23C384.741 543.567 384.219 542.494 384.032 541.01C384.023 540.861 384.018 540.646 384.018 540.366C384.018 538.845 384.303 537.701 384.872 536.936C385.451 536.161 386.151 535.667 386.972 535.452C387.793 535.237 388.75 535.13 389.842 535.13H389.87C390.281 535.149 390.775 535.13 391.354 535.074C391.933 535.018 392.222 534.873 392.222 534.64L394.112 534.654C394.112 535.401 393.795 535.914 393.16 536.194C392.525 536.474 391.76 536.614 390.864 536.614C390.481 536.614 390.103 536.595 389.73 536.558L389.422 536.544C388.302 536.544 387.401 536.773 386.72 537.23C386.048 537.687 385.67 538.453 385.586 539.526C385.969 539.022 386.515 538.691 387.224 538.532C387.933 538.364 388.745 538.28 389.66 538.28C390.911 538.28 391.914 538.56 392.67 539.12C393.435 539.671 393.823 540.45 393.832 541.458V541.472ZM389.1 543.614C389.52 543.614 389.926 543.591 390.318 543.544C390.71 543.488 391.107 543.311 391.508 543.012C391.909 542.704 392.11 542.223 392.11 541.57C392.129 540.758 391.872 540.189 391.34 539.862C390.817 539.535 390.159 539.377 389.366 539.386C388.199 539.405 387.35 539.54 386.818 539.792C386.295 540.044 386.001 540.422 385.936 540.926C385.927 540.991 385.922 541.089 385.922 541.22C385.922 542.135 386.249 542.765 386.902 543.11C387.565 543.446 388.297 543.614 389.1 543.614ZM398.384 543.138L404.25 537.37H406V545H404.25V539.232L398.384 545H396.634V537.37H398.384V543.138ZM416.329 540.464V537.37H418.037V545H416.329V541.822H410.365V545H408.657V537.37H410.365V540.464H416.329ZM425.454 537.034C426.63 537.034 427.684 537.258 428.618 537.706C429.551 538.154 430.018 538.943 430.018 540.072V545H428.464L428.268 543.53C428.137 543.801 427.862 544.062 427.442 544.314C427.031 544.557 426.532 544.753 425.944 544.902C425.365 545.051 424.768 545.126 424.152 545.126C423.433 545.126 422.654 544.977 421.814 544.678C420.974 544.379 420.554 543.726 420.554 542.718C420.554 542.055 420.736 541.551 421.1 541.206C421.464 540.851 421.86 540.623 422.29 540.52C422.719 540.408 423.102 540.352 423.438 540.352C425.052 540.352 426.168 540.343 426.784 540.324C427.409 540.296 427.815 540.245 428.002 540.17C428.188 540.086 428.286 539.941 428.296 539.736V539.61C428.286 539.377 428.146 539.162 427.876 538.966C427.614 538.761 427.264 538.597 426.826 538.476C426.387 538.355 425.92 538.294 425.426 538.294C424.586 538.275 423.872 538.392 423.284 538.644C422.696 538.896 422.402 539.302 422.402 539.862H420.638C420.638 539.143 420.894 538.574 421.408 538.154C421.921 537.734 422.542 537.445 423.27 537.286C423.998 537.118 424.726 537.034 425.454 537.034ZM424.824 543.586C426.13 543.586 427.031 543.32 427.526 542.788C428.03 542.256 428.282 541.654 428.282 540.982C427.824 541.327 426.891 541.5 425.482 541.5C424.707 541.5 424.105 541.523 423.676 541.57C423.256 541.617 422.943 541.71 422.738 541.85C422.532 541.981 422.42 542.177 422.402 542.438C422.43 542.793 422.621 543.073 422.976 543.278C423.34 543.483 423.956 543.586 424.824 543.586Z"
            fill="#85A1FF" fill-opacity="0"/>
      <path
        d="M34.0252 21.4613V29.6793L42.2852 21.4613H44.1052V31.8213H42.2852V23.6033L34.0252 31.8213H32.2052V21.4613H34.0252ZM56.2394 29.3713C56.2301 30.3233 55.7961 31.0233 54.9374 31.4713C54.0787 31.91 52.9587 32.1293 51.5774 32.1293C50.5694 32.1293 49.7014 31.9986 48.9734 31.7373C48.2547 31.4666 47.7041 31.0886 47.3214 30.6033C46.9481 30.118 46.7614 29.558 46.7614 28.9233H48.5114C48.5114 29.5206 48.8054 29.964 49.3934 30.2533C49.9907 30.5426 50.7187 30.692 51.5774 30.7013C52.3707 30.7106 53.0474 30.608 53.6074 30.3933C54.1674 30.1786 54.4474 29.8333 54.4474 29.3573C54.4474 29.1333 54.4054 28.9746 54.3214 28.8813C54.2467 28.7786 54.0461 28.704 53.7194 28.6573C53.4021 28.6013 52.8747 28.5733 52.1374 28.5733H50.2334V27.2853H52.1374C52.8374 27.2853 53.3694 27.2246 53.7334 27.1033C54.1067 26.982 54.2934 26.7486 54.2934 26.4033C54.2934 26.086 54.0274 25.8526 53.4954 25.7033C52.9727 25.5446 52.3334 25.4653 51.5774 25.4653C50.7187 25.4466 49.9907 25.526 49.3934 25.7033C48.8054 25.8806 48.5114 26.1746 48.5114 26.5853H46.7614C46.7614 25.596 47.2607 24.924 48.2594 24.5693C49.2581 24.2146 50.3641 24.0373 51.5774 24.0373C52.7907 24.0373 53.8361 24.182 54.7134 24.4713C55.6001 24.7606 56.0434 25.3766 56.0434 26.3193C56.0434 27.0566 55.7774 27.57 55.2454 27.8593C55.9081 28.1486 56.2394 28.648 56.2394 29.3573V29.3713ZM64.7782 28.0133C64.7782 27.2293 64.9929 26.5246 65.4222 25.8993C65.8609 25.2646 66.4582 24.77 67.2142 24.4153C67.9795 24.0606 68.8289 23.8833 69.7622 23.8833C71.1062 23.8833 72.1469 24.1633 72.8842 24.7233C73.6215 25.2833 74.1675 26.0673 74.5222 27.0753H72.7582C72.6742 26.7393 72.4969 26.422 72.2262 26.1233C71.9555 25.8246 71.6102 25.5866 71.1902 25.4093C70.7702 25.232 70.3082 25.1433 69.8042 25.1433C69.1135 25.1433 68.5255 25.2693 68.0402 25.5213C67.5549 25.7733 67.1862 26.1186 66.9342 26.5573C66.6915 26.9866 66.5702 27.472 66.5702 28.0133C66.5702 28.48 66.6869 28.9373 66.9202 29.3853C67.1535 29.8333 67.5129 30.202 67.9982 30.4913C68.4835 30.7713 69.0855 30.902 69.8042 30.8833C70.3175 30.8833 70.7842 30.7946 71.2042 30.6173C71.6242 30.4306 71.9649 30.1926 72.2262 29.9033C72.4969 29.6046 72.6695 29.292 72.7442 28.9653H74.5082C74.4429 29.488 74.1769 29.9966 73.7102 30.4913C73.2529 30.9766 72.6695 31.3733 71.9602 31.6813C71.2602 31.9893 70.5275 32.1433 69.7622 32.1433C68.8755 32.1433 68.0495 31.966 67.2842 31.6113C66.5189 31.2473 65.9075 30.748 65.4502 30.1133C65.0022 29.4786 64.7782 28.7786 64.7782 28.0133ZM86.4622 28.1113H78.5102C78.5382 28.5873 78.6736 29.0353 78.9162 29.4553C79.1589 29.866 79.5182 30.202 79.9942 30.4633C80.4702 30.7246 81.0489 30.8553 81.7302 30.8553C82.3182 30.8553 82.8362 30.7526 83.2842 30.5473C83.7416 30.3326 84.0916 30.0713 84.3342 29.7633C84.5862 29.446 84.7122 29.1426 84.7122 28.8533H86.4622C86.4622 29.3386 86.2756 29.8333 85.9022 30.3373C85.5289 30.8413 84.9829 31.2613 84.2642 31.5973C83.5456 31.9333 82.6916 32.1013 81.7022 32.1013C80.8156 32.1013 79.9942 31.9286 79.2382 31.5833C78.4822 31.2286 77.8802 30.7386 77.4322 30.1133C76.9842 29.4786 76.7602 28.76 76.7602 27.9573C76.7602 27.136 76.9749 26.4126 77.4042 25.7873C77.8429 25.1526 78.4356 24.6673 79.1822 24.3313C79.9382 23.986 80.7782 23.8133 81.7022 23.8133C82.6449 23.8133 83.4709 23.9813 84.1802 24.3173C84.8989 24.6533 85.4542 25.1293 85.8462 25.7453C86.2476 26.352 86.4529 27.066 86.4622 27.8873V28.1113ZM81.7302 25.0733C80.9276 25.0733 80.2789 25.2506 79.7842 25.6053C79.2896 25.96 78.9349 26.4266 78.7202 27.0053H84.6002C84.4416 26.4266 84.1289 25.96 83.6622 25.6053C83.2049 25.2506 82.5609 25.0733 81.7302 25.0733ZM97.608 24.1913V25.7453H93.814V31.8213H92.064V25.7453H88.214V24.1913H97.608ZM102.014 29.9593L107.88 24.1913H109.63V31.8213H107.88V26.0533L102.014 31.8213H100.264V24.1913H102.014V29.9593ZM36.7832 42.8693C37.6979 42.8693 38.5192 43.0466 39.2472 43.4013C39.9846 43.756 40.5586 44.2506 40.9692 44.8853C41.3892 45.5106 41.5992 46.2153 41.5992 46.9993C41.5992 47.774 41.3892 48.4786 40.9692 49.1133C40.5586 49.7386 39.9846 50.2286 39.2472 50.5833C38.5192 50.938 37.6979 51.1153 36.7832 51.1153C35.9059 51.1153 35.0799 50.938 34.3052 50.5833C33.5399 50.2193 32.9286 49.7246 32.4712 49.0993C32.0139 48.4646 31.7852 47.7646 31.7852 46.9993C31.7852 46.2246 32.0139 45.5246 32.4712 44.8993C32.9286 44.2646 33.5399 43.77 34.3052 43.4153C35.0706 43.0513 35.8966 42.8693 36.7832 42.8693ZM36.7972 49.8553C37.6559 49.8553 38.3792 49.6266 38.9672 49.1693C39.5552 48.7026 39.8492 47.9793 39.8492 46.9993C39.8492 46.0193 39.5552 45.296 38.9672 44.8293C38.3792 44.3626 37.6559 44.1293 36.7972 44.1293C36.2559 44.1293 35.7379 44.2273 35.2432 44.4233C34.7486 44.6193 34.3426 44.932 34.0252 45.3613C33.7172 45.7906 33.5632 46.3366 33.5632 46.9993C33.5632 47.662 33.7172 48.208 34.0252 48.6373C34.3426 49.0573 34.7439 49.3653 35.2292 49.5613C35.7239 49.7573 36.2466 49.8553 36.7972 49.8553ZM52.7424 43.1913V44.7453H48.9484V50.8213H47.1984V44.7453H43.3484V43.1913H52.7424ZM59.6262 42.8693C60.5409 42.8693 61.3622 43.0466 62.0902 43.4013C62.8275 43.756 63.4015 44.2506 63.8122 44.8853C64.2322 45.5106 64.4422 46.2153 64.4422 46.9993C64.4422 47.774 64.2322 48.4786 63.8122 49.1133C63.4015 49.7386 62.8275 50.2286 62.0902 50.5833C61.3622 50.938 60.5409 51.1153 59.6262 51.1153C58.7489 51.1153 57.9229 50.938 57.1482 50.5833C56.3829 50.2193 55.7715 49.7246 55.3142 49.0993C54.8569 48.4646 54.6282 47.7646 54.6282 46.9993C54.6282 46.2246 54.8569 45.5246 55.3142 44.8993C55.7715 44.2646 56.3829 43.77 57.1482 43.4153C57.9135 43.0513 58.7395 42.8693 59.6262 42.8693ZM59.6402 49.8553C60.4989 49.8553 61.2222 49.6266 61.8102 49.1693C62.3982 48.7026 62.6922 47.9793 62.6922 46.9993C62.6922 46.0193 62.3982 45.296 61.8102 44.8293C61.2222 44.3626 60.4989 44.1293 59.6402 44.1293C59.0989 44.1293 58.5809 44.2273 58.0862 44.4233C57.5915 44.6193 57.1855 44.932 56.8682 45.3613C56.5602 45.7906 56.4062 46.3366 56.4062 46.9993C56.4062 47.662 56.5602 48.208 56.8682 48.6373C57.1855 49.0573 57.5869 49.3653 58.0722 49.5613C58.5669 49.7573 59.0895 49.8553 59.6402 49.8553ZM66.8886 43.1913H76.4086V50.8213H74.6586V44.7453H68.6386V50.8213H66.8886V43.1913ZM88.946 43.2193V50.8213H87.196V44.6613H82.408C82.296 46.1266 82.1887 47.1673 82.086 47.7833C81.9834 48.3993 81.8154 48.908 81.582 49.3093C81.3114 49.72 80.9894 50.0373 80.616 50.2613C80.2427 50.4853 79.888 50.6393 79.552 50.7233C79.2254 50.8073 79.062 50.84 79.062 50.8213V49.0713C79.5567 49.0713 79.93 48.8193 80.182 48.3153C80.378 47.802 80.5134 47.3306 80.588 46.9013C80.672 46.4626 80.7234 46.0053 80.742 45.5293C80.7607 45.0533 80.77 44.2833 80.77 43.2193H88.946ZM101.097 47.1113H93.1446C93.1726 47.5873 93.3079 48.0353 93.5506 48.4553C93.7933 48.866 94.1526 49.202 94.6286 49.4633C95.1046 49.7246 95.6833 49.8553 96.3646 49.8553C96.9526 49.8553 97.4706 49.7526 97.9186 49.5473C98.3759 49.3326 98.7259 49.0713 98.9686 48.7633C99.2206 48.446 99.3466 48.1426 99.3466 47.8533H101.097C101.097 48.3386 100.91 48.8333 100.537 49.3373C100.163 49.8413 99.6173 50.2613 98.8986 50.5973C98.1799 50.9333 97.3259 51.1013 96.3366 51.1013C95.4499 51.1013 94.6286 50.9286 93.8726 50.5833C93.1166 50.2286 92.5146 49.7386 92.0666 49.1133C91.6186 48.4786 91.3946 47.76 91.3946 46.9573C91.3946 46.136 91.6093 45.4126 92.0386 44.7873C92.4773 44.1526 93.0699 43.6673 93.8166 43.3313C94.5726 42.986 95.4126 42.8133 96.3366 42.8133C97.2793 42.8133 98.1053 42.9813 98.8146 43.3173C99.5333 43.6533 100.089 44.1293 100.481 44.7453C100.882 45.352 101.087 46.066 101.097 46.8873V47.1113ZM96.3646 44.0733C95.5619 44.0733 94.9133 44.2506 94.4186 44.6053C93.9239 44.96 93.5693 45.4266 93.3546 46.0053H99.2346C99.0759 45.4266 98.7633 44.96 98.2966 44.6053C97.8393 44.2506 97.1953 44.0733 96.3646 44.0733ZM111.218 46.2853V43.1913H112.926V50.8213H111.218V47.6433H105.254V50.8213H103.546V43.1913H105.254V46.2853H111.218ZM117.332 48.9593L123.198 43.1913H124.948V50.8213H123.198V45.0533L117.332 50.8213H115.582V43.1913H117.332V48.9593ZM137.209 50.7933H135.459V48.8473H131.707L129.579 50.7933H127.395L129.803 48.5813C129.066 48.376 128.492 48.054 128.081 47.6153C127.68 47.1673 127.479 46.626 127.479 45.9913V45.9353C127.479 45.3846 127.661 44.8993 128.025 44.4793C128.399 44.05 128.917 43.7186 129.579 43.4853C130.251 43.252 131.021 43.1353 131.889 43.1353H137.209V50.7933ZM129.229 46.0473C129.229 46.514 129.355 46.8546 129.607 47.0693C129.869 47.284 130.186 47.4193 130.559 47.4753C130.933 47.522 131.427 47.5453 132.043 47.5453H132.071H135.459V44.4933C133.863 44.4933 132.841 44.4793 132.393 44.4513C132.328 44.442 132.211 44.4373 132.043 44.4373C131.427 44.4373 130.933 44.4653 130.559 44.5213C130.186 44.568 129.869 44.708 129.607 44.9413C129.355 45.1746 129.229 45.5433 129.229 46.0473Z"
        fill="white" fill-opacity="0.5"/>
      <path
        d="M41.8512 94.3512C42.6352 94.5099 43.2279 94.7852 43.6292 95.1772C44.0306 95.5599 44.2312 96.1105 44.2312 96.8292V96.8852C44.2312 97.7532 44.0259 98.3925 43.6152 98.8032C43.2139 99.2139 42.6726 99.4799 41.9912 99.6012C41.3192 99.7132 40.3766 99.7785 39.1632 99.7972H39.1352H38.4632L32.2052 99.7832V89.4232H39.8072C40.8899 89.4325 41.7532 89.6565 42.3972 90.0952C43.0412 90.5339 43.3632 91.1545 43.3632 91.9572V92.0132C43.3632 92.6199 43.2372 93.1145 42.9852 93.4972C42.7332 93.8799 42.3552 94.1645 41.8512 94.3512ZM41.5712 92.2512C41.5712 91.8219 41.4779 91.5092 41.2912 91.3132C41.1139 91.1172 40.8806 90.9959 40.5912 90.9492C40.3019 90.9025 39.8866 90.8792 39.3452 90.8792H39.3172H34.0112V93.6232C34.4406 93.6325 34.8652 93.6372 35.2852 93.6372C35.7052 93.6372 36.1019 93.6419 36.4752 93.6512C37.3526 93.6512 37.8192 93.6559 37.8752 93.6652H39.3452C39.9146 93.6652 40.3299 93.6465 40.5912 93.6092C40.8619 93.5719 41.0906 93.4552 41.2772 93.2592C41.4732 93.0539 41.5712 92.7179 41.5712 92.2512ZM34.0112 93.8052H34.0392L34.0112 93.7912V93.8052ZM39.7932 98.2852C40.4372 98.2852 40.9179 98.2619 41.2352 98.2152C41.5526 98.1592 41.8046 98.0192 41.9912 97.7952C42.1872 97.5619 42.2852 97.1885 42.2852 96.6752C42.2852 96.1805 42.1872 95.8259 41.9912 95.6112C41.8046 95.3872 41.5526 95.2519 41.2352 95.2052C40.9179 95.1492 40.4372 95.1212 39.7932 95.1212H39.7792H34.0112V98.2572C36.3539 98.2572 38.0479 98.2665 39.0932 98.2852H39.7932ZM52.9055 95.9752C52.9055 95.1912 53.1202 94.4865 53.5495 93.8612C53.9882 93.2265 54.5855 92.7319 55.3415 92.3772C56.1069 92.0225 56.9562 91.8452 57.8895 91.8452C59.2335 91.8452 60.2742 92.1252 61.0115 92.6852C61.7489 93.2452 62.2949 94.0292 62.6495 95.0372H60.8855C60.8015 94.7012 60.6242 94.3839 60.3535 94.0852C60.0829 93.7865 59.7375 93.5485 59.3175 93.3712C58.8975 93.1939 58.4355 93.1052 57.9315 93.1052C57.2409 93.1052 56.6529 93.2312 56.1675 93.4832C55.6822 93.7352 55.3135 94.0805 55.0615 94.5192C54.8189 94.9485 54.6975 95.4339 54.6975 95.9752C54.6975 96.4419 54.8142 96.8992 55.0475 97.3472C55.2809 97.7952 55.6402 98.1639 56.1255 98.4532C56.6109 98.7332 57.2129 98.8639 57.9315 98.8452C58.4449 98.8452 58.9115 98.7565 59.3315 98.5792C59.7515 98.3925 60.0922 98.1545 60.3535 97.8652C60.6242 97.5665 60.7969 97.2539 60.8715 96.9272H62.6355C62.5702 97.4499 62.3042 97.9585 61.8375 98.4532C61.3802 98.9385 60.7969 99.3352 60.0875 99.6432C59.3875 99.9512 58.6549 100.105 57.8895 100.105C57.0029 100.105 56.1769 99.9279 55.4115 99.5732C54.6462 99.2092 54.0349 98.7099 53.5775 98.0752C53.1295 97.4405 52.9055 96.7405 52.9055 95.9752ZM74.5896 96.0732H66.6376C66.6656 96.5492 66.8009 96.9972 67.0436 97.4172C67.2862 97.8279 67.6456 98.1639 68.1216 98.4252C68.5976 98.6865 69.1762 98.8172 69.8576 98.8172C70.4456 98.8172 70.9636 98.7145 71.4116 98.5092C71.8689 98.2945 72.2189 98.0332 72.4616 97.7252C72.7136 97.4079 72.8396 97.1045 72.8396 96.8152H74.5896C74.5896 97.3005 74.4029 97.7952 74.0296 98.2992C73.6562 98.8032 73.1102 99.2232 72.3916 99.5592C71.6729 99.8952 70.8189 100.063 69.8296 100.063C68.9429 100.063 68.1216 99.8905 67.3656 99.5452C66.6096 99.1905 66.0076 98.7005 65.5596 98.0752C65.1116 97.4405 64.8876 96.7219 64.8876 95.9192C64.8876 95.0979 65.1022 94.3745 65.5316 93.7492C65.9702 93.1145 66.5629 92.6292 67.3096 92.2932C68.0656 91.9479 68.9056 91.7752 69.8296 91.7752C70.7722 91.7752 71.5982 91.9432 72.3076 92.2792C73.0262 92.6152 73.5816 93.0912 73.9736 93.7072C74.3749 94.3139 74.5802 95.0279 74.5896 95.8492V96.0732ZM69.8576 93.0352C69.0549 93.0352 68.4062 93.2125 67.9116 93.5672C67.4169 93.9219 67.0622 94.3885 66.8476 94.9672H72.7276C72.5689 94.3885 72.2562 93.9219 71.7896 93.5672C71.3322 93.2125 70.6882 93.0352 69.8576 93.0352ZM85.7353 92.1532V93.7072H81.9413V99.7832H80.1913V93.7072H76.3413V92.1532H85.7353ZM93.2357 94.1412C94.6171 94.1412 95.6297 94.3792 96.2737 94.8552C96.9271 95.3312 97.2537 96.0359 97.2537 96.9692V97.0112C97.2537 97.8979 96.9924 98.5839 96.4697 99.0692C95.9564 99.5452 95.0744 99.7832 93.8237 99.7832C93.5624 99.7832 93.3711 99.7785 93.2497 99.7692V99.7832H88.4337L88.3917 92.1532H90.1417L90.1557 94.1412H93.2077H93.2357ZM93.5157 98.4672C93.8517 98.4672 94.1597 98.4439 94.4397 98.3972C94.7197 98.3412 94.9811 98.2012 95.2237 97.9772C95.4664 97.7439 95.5877 97.3845 95.5877 96.8992C95.5877 96.4139 95.4664 96.0639 95.2237 95.8492C94.9811 95.6252 94.7291 95.4945 94.4677 95.4572C94.2157 95.4199 93.8984 95.4012 93.5157 95.4012H93.4877H90.1557L90.1697 98.4672H93.5157ZM36.7832 110.831C37.6979 110.831 38.5192 111.009 39.2472 111.363C39.9846 111.718 40.5586 112.213 40.9692 112.847C41.3892 113.473 41.5992 114.177 41.5992 114.961C41.5992 115.736 41.3892 116.441 40.9692 117.075C40.5586 117.701 39.9846 118.191 39.2472 118.545C38.5192 118.9 37.6979 119.077 36.7832 119.077C35.9059 119.077 35.0799 118.9 34.3052 118.545C33.5399 118.181 32.9286 117.687 32.4712 117.061C32.0139 116.427 31.7852 115.727 31.7852 114.961C31.7852 114.187 32.0139 113.487 32.4712 112.861C32.9286 112.227 33.5399 111.732 34.3052 111.377C35.0706 111.013 35.8966 110.831 36.7832 110.831ZM36.7972 117.817C37.6559 117.817 38.3792 117.589 38.9672 117.131C39.5552 116.665 39.8492 115.941 39.8492 114.961C39.8492 113.981 39.5552 113.258 38.9672 112.791C38.3792 112.325 37.6559 112.091 36.7972 112.091C36.2559 112.091 35.7379 112.189 35.2432 112.385C34.7486 112.581 34.3426 112.894 34.0252 113.323C33.7172 113.753 33.5632 114.299 33.5632 114.961C33.5632 115.624 33.7172 116.17 34.0252 116.599C34.3426 117.019 34.7439 117.327 35.2292 117.523C35.7239 117.719 36.2466 117.817 36.7972 117.817ZM52.7424 111.153V112.707H48.9484V118.783H47.1984V112.707H43.3484V111.153H52.7424ZM59.6262 110.831C60.5409 110.831 61.3622 111.009 62.0902 111.363C62.8275 111.718 63.4015 112.213 63.8122 112.847C64.2322 113.473 64.4422 114.177 64.4422 114.961C64.4422 115.736 64.2322 116.441 63.8122 117.075C63.4015 117.701 62.8275 118.191 62.0902 118.545C61.3622 118.9 60.5409 119.077 59.6262 119.077C58.7489 119.077 57.9229 118.9 57.1482 118.545C56.3829 118.181 55.7715 117.687 55.3142 117.061C54.8569 116.427 54.6282 115.727 54.6282 114.961C54.6282 114.187 54.8569 113.487 55.3142 112.861C55.7715 112.227 56.3829 111.732 57.1482 111.377C57.9135 111.013 58.7395 110.831 59.6262 110.831ZM59.6402 117.817C60.4989 117.817 61.2222 117.589 61.8102 117.131C62.3982 116.665 62.6922 115.941 62.6922 114.961C62.6922 113.981 62.3982 113.258 61.8102 112.791C61.2222 112.325 60.4989 112.091 59.6402 112.091C59.0989 112.091 58.5809 112.189 58.0862 112.385C57.5915 112.581 57.1855 112.894 56.8682 113.323C56.5602 113.753 56.4062 114.299 56.4062 114.961C56.4062 115.624 56.5602 116.17 56.8682 116.599C57.1855 117.019 57.5869 117.327 58.0722 117.523C58.5669 117.719 59.0895 117.817 59.6402 117.817ZM66.8886 111.153H76.4086V118.783H74.6586V112.707H68.6386V118.783H66.8886V111.153ZM88.946 111.181V118.783H87.196V112.623H82.408C82.296 114.089 82.1887 115.129 82.086 115.745C81.9834 116.361 81.8154 116.87 81.582 117.271C81.3114 117.682 80.9894 117.999 80.616 118.223C80.2427 118.447 79.888 118.601 79.552 118.685C79.2254 118.769 79.062 118.802 79.062 118.783V117.033C79.5567 117.033 79.93 116.781 80.182 116.277C80.378 115.764 80.5134 115.293 80.588 114.863C80.672 114.425 80.7234 113.967 80.742 113.491C80.7607 113.015 80.77 112.245 80.77 111.181H88.946ZM101.097 115.073H93.1446C93.1726 115.549 93.3079 115.997 93.5506 116.417C93.7933 116.828 94.1526 117.164 94.6286 117.425C95.1046 117.687 95.6833 117.817 96.3646 117.817C96.9526 117.817 97.4706 117.715 97.9186 117.509C98.3759 117.295 98.7259 117.033 98.9686 116.725C99.2206 116.408 99.3466 116.105 99.3466 115.815H101.097C101.097 116.301 100.91 116.795 100.537 117.299C100.163 117.803 99.6173 118.223 98.8986 118.559C98.1799 118.895 97.3259 119.063 96.3366 119.063C95.4499 119.063 94.6286 118.891 93.8726 118.545C93.1166 118.191 92.5146 117.701 92.0666 117.075C91.6186 116.441 91.3946 115.722 91.3946 114.919C91.3946 114.098 91.6093 113.375 92.0386 112.749C92.4773 112.115 93.0699 111.629 93.8166 111.293C94.5726 110.948 95.4126 110.775 96.3366 110.775C97.2793 110.775 98.1053 110.943 98.8146 111.279C99.5333 111.615 100.089 112.091 100.481 112.707C100.882 113.314 101.087 114.028 101.097 114.849V115.073ZM96.3646 112.035C95.5619 112.035 94.9133 112.213 94.4186 112.567C93.9239 112.922 93.5693 113.389 93.3546 113.967H99.2346C99.0759 113.389 98.7633 112.922 98.2966 112.567C97.8393 112.213 97.1953 112.035 96.3646 112.035ZM111.218 114.247V111.153H112.926V118.783H111.218V115.605H105.254V118.783H103.546V111.153H105.254V114.247H111.218ZM117.332 116.921L123.198 111.153H124.948V118.783H123.198V113.015L117.332 118.783H115.582V111.153H117.332V116.921ZM137.209 118.755H135.459V116.809H131.707L129.579 118.755H127.395L129.803 116.543C129.066 116.338 128.492 116.016 128.081 115.577C127.68 115.129 127.479 114.588 127.479 113.953V113.897C127.479 113.347 127.661 112.861 128.025 112.441C128.399 112.012 128.917 111.681 129.579 111.447C130.251 111.214 131.021 111.097 131.889 111.097H137.209V118.755ZM129.229 114.009C129.229 114.476 129.355 114.817 129.607 115.031C129.869 115.246 130.186 115.381 130.559 115.437C130.933 115.484 131.427 115.507 132.043 115.507H132.071H135.459V112.455C133.863 112.455 132.841 112.441 132.393 112.413C132.328 112.404 132.211 112.399 132.043 112.399C131.427 112.399 130.933 112.427 130.559 112.483C130.186 112.53 129.869 112.67 129.607 112.903C129.355 113.137 129.229 113.505 129.229 114.009Z"
        fill="white" fill-opacity="0.5"/>
      <path ref="elem1" id="elem-1"
            d="M94.3385 350.192C95.1225 350.351 95.7152 350.626 96.1165 351.018C96.5179 351.401 96.7185 351.951 96.7185 352.67V352.726C96.7185 353.594 96.5132 354.233 96.1025 354.644C95.7012 355.055 95.1599 355.321 94.4785 355.442C93.8065 355.554 92.8639 355.619 91.6505 355.638H91.6225H90.9505L84.6925 355.624V345.264H92.2945C93.3772 345.273 94.2405 345.497 94.8845 345.936C95.5285 346.375 95.8505 346.995 95.8505 347.798V347.854C95.8505 348.461 95.7245 348.955 95.4725 349.338C95.2205 349.721 94.8425 350.005 94.3385 350.192ZM94.0585 348.092C94.0585 347.663 93.9652 347.35 93.7785 347.154C93.6012 346.958 93.3679 346.837 93.0785 346.79C92.7892 346.743 92.3739 346.72 91.8325 346.72H91.8045H86.4985V349.464C86.9279 349.473 87.3525 349.478 87.7725 349.478C88.1925 349.478 88.5892 349.483 88.9625 349.492C89.8399 349.492 90.3065 349.497 90.3625 349.506H91.8325C92.4019 349.506 92.8172 349.487 93.0785 349.45C93.3492 349.413 93.5779 349.296 93.7645 349.1C93.9605 348.895 94.0585 348.559 94.0585 348.092ZM86.4985 349.646H86.5265L86.4985 349.632V349.646ZM92.2805 354.126C92.9245 354.126 93.4052 354.103 93.7225 354.056C94.0399 354 94.2919 353.86 94.4785 353.636C94.6745 353.403 94.7725 353.029 94.7725 352.516C94.7725 352.021 94.6745 351.667 94.4785 351.452C94.2919 351.228 94.0399 351.093 93.7225 351.046C93.4052 350.99 92.9245 350.962 92.2805 350.962H92.2665H86.4985V354.098C88.8412 354.098 90.5352 354.107 91.5805 354.126H92.2805ZM104.096 347.672C105.011 347.672 105.832 347.849 106.56 348.204C107.298 348.559 107.872 349.053 108.282 349.688C108.702 350.313 108.912 351.018 108.912 351.802C108.912 352.577 108.702 353.281 108.282 353.916C107.872 354.541 107.298 355.031 106.56 355.386C105.832 355.741 105.011 355.918 104.096 355.918C103.219 355.918 102.393 355.741 101.618 355.386C100.853 355.022 100.242 354.527 99.7843 353.902C99.327 353.267 99.0983 352.567 99.0983 351.802C99.0983 351.027 99.327 350.327 99.7843 349.702C100.242 349.067 100.853 348.573 101.618 348.218C102.384 347.854 103.21 347.672 104.096 347.672ZM104.11 354.658C104.969 354.658 105.692 354.429 106.28 353.972C106.868 353.505 107.162 352.782 107.162 351.802C107.162 350.822 106.868 350.099 106.28 349.632C105.692 349.165 104.969 348.932 104.11 348.932C103.569 348.932 103.051 349.03 102.556 349.226C102.062 349.422 101.656 349.735 101.338 350.164C101.03 350.593 100.876 351.139 100.876 351.802C100.876 352.465 101.03 353.011 101.338 353.44C101.656 353.86 102.057 354.168 102.542 354.364C103.037 354.56 103.56 354.658 104.11 354.658ZM120.627 353.174C120.617 354.126 120.183 354.826 119.325 355.274C118.466 355.713 117.346 355.932 115.965 355.932C114.957 355.932 114.089 355.801 113.361 355.54C112.642 355.269 112.091 354.891 111.709 354.406C111.335 353.921 111.149 353.361 111.149 352.726H112.899C112.899 353.323 113.193 353.767 113.781 354.056C114.378 354.345 115.106 354.495 115.965 354.504C116.758 354.513 117.435 354.411 117.995 354.196C118.555 353.981 118.835 353.636 118.835 353.16C118.835 352.936 118.793 352.777 118.709 352.684C118.634 352.581 118.433 352.507 118.107 352.46C117.789 352.404 117.262 352.376 116.525 352.376H114.621V351.088H116.525C117.225 351.088 117.757 351.027 118.121 350.906C118.494 350.785 118.681 350.551 118.681 350.206C118.681 349.889 118.415 349.655 117.883 349.506C117.36 349.347 116.721 349.268 115.965 349.268C115.106 349.249 114.378 349.329 113.781 349.506C113.193 349.683 112.899 349.977 112.899 350.388H111.149C111.149 349.399 111.648 348.727 112.647 348.372C113.645 348.017 114.751 347.84 115.965 347.84C117.178 347.84 118.223 347.985 119.101 348.274C119.987 348.563 120.431 349.179 120.431 350.122C120.431 350.859 120.165 351.373 119.633 351.662C120.295 351.951 120.627 352.451 120.627 353.16V353.174ZM133.791 354.182H135.177V356.968H133.441V355.638L124.621 355.624V356.968H122.871V354.182H123.571C124.075 353.547 124.439 352.978 124.663 352.474C124.896 351.961 125.05 351.387 125.125 350.752C125.2 350.108 125.237 349.189 125.237 347.994H133.777L133.791 354.182ZM126.847 349.352C126.838 350.192 126.8 350.878 126.735 351.41C126.67 351.933 126.548 352.409 126.371 352.838C126.194 353.267 125.932 353.715 125.587 354.182H132.027V349.366L126.847 349.352ZM147.061 347.994L142.581 357.346C142.357 357.766 141.97 358.041 141.419 358.172C140.878 358.312 140.201 358.382 139.389 358.382L139.375 356.66C139.805 356.66 140.108 356.618 140.285 356.534C140.463 356.459 140.551 356.347 140.551 356.198C140.551 356.095 140.514 355.969 140.439 355.82C140.374 355.68 140.332 355.591 140.313 355.554L136.379 347.994H138.353L141.867 355.302L145.087 347.994H147.061ZM156.819 347.994H159.003L155.559 351.844L159.003 355.624H156.819L153.907 352.474L150.995 355.624H148.811L152.269 351.844L148.811 347.994H150.995L153.907 351.186L156.819 347.994Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem44"
            d="M10.486 630.188C11.27 630.347 11.8627 630.622 12.264 631.014C12.6653 631.397 12.866 631.947 12.866 632.666V632.722C12.866 633.59 12.6607 634.229 12.25 634.64C11.8487 635.051 11.3073 635.317 10.626 635.438C9.954 635.55 9.01133 635.615 7.798 635.634H7.77H7.098L0.84 635.62V625.26H8.442C9.52467 625.269 10.388 625.493 11.032 625.932C11.676 626.371 11.998 626.991 11.998 627.794V627.85C11.998 628.457 11.872 628.951 11.62 629.334C11.368 629.717 10.99 630.001 10.486 630.188ZM10.206 628.088C10.206 627.659 10.1127 627.346 9.926 627.15C9.74867 626.954 9.51533 626.833 9.226 626.786C8.93667 626.739 8.52133 626.716 7.98 626.716H7.952H2.646V629.46C3.07533 629.469 3.5 629.474 3.92 629.474C4.34 629.474 4.73667 629.479 5.11 629.488C5.98733 629.488 6.454 629.493 6.51 629.502H7.98C8.54933 629.502 8.96467 629.483 9.226 629.446C9.49667 629.409 9.72533 629.292 9.912 629.096C10.108 628.891 10.206 628.555 10.206 628.088ZM2.646 629.642H2.674L2.646 629.628V629.642ZM8.428 634.122C9.072 634.122 9.55267 634.099 9.87 634.052C10.1873 633.996 10.4393 633.856 10.626 633.632C10.822 633.399 10.92 633.025 10.92 632.512C10.92 632.017 10.822 631.663 10.626 631.448C10.4393 631.224 10.1873 631.089 9.87 631.042C9.55267 630.986 9.072 630.958 8.428 630.958H8.414H2.646V634.094C4.98867 634.094 6.68267 634.103 7.728 634.122H8.428ZM21.5403 631.812C21.5403 631.028 21.755 630.323 22.1843 629.698C22.623 629.063 23.2203 628.569 23.9763 628.214C24.7416 627.859 25.591 627.682 26.5243 627.682C27.8683 627.682 28.909 627.962 29.6463 628.522C30.3836 629.082 30.9296 629.866 31.2843 630.874H29.5203C29.4363 630.538 29.259 630.221 28.9883 629.922C28.7176 629.623 28.3723 629.385 27.9523 629.208C27.5323 629.031 27.0703 628.942 26.5663 628.942C25.8756 628.942 25.2876 629.068 24.8023 629.32C24.317 629.572 23.9483 629.917 23.6963 630.356C23.4536 630.785 23.3323 631.271 23.3323 631.812C23.3323 632.279 23.449 632.736 23.6823 633.184C23.9156 633.632 24.275 634.001 24.7603 634.29C25.2456 634.57 25.8476 634.701 26.5663 634.682C27.0796 634.682 27.5463 634.593 27.9663 634.416C28.3863 634.229 28.727 633.991 28.9883 633.702C29.259 633.403 29.4316 633.091 29.5063 632.764H31.2703C31.205 633.287 30.939 633.795 30.4723 634.29C30.015 634.775 29.4316 635.172 28.7223 635.48C28.0223 635.788 27.2896 635.942 26.5243 635.942C25.6376 635.942 24.8116 635.765 24.0463 635.41C23.281 635.046 22.6696 634.547 22.2123 633.912C21.7643 633.277 21.5403 632.577 21.5403 631.812ZM43.2243 631.91H35.2723C35.3003 632.386 35.4357 632.834 35.6783 633.254C35.921 633.665 36.2803 634.001 36.7563 634.262C37.2323 634.523 37.811 634.654 38.4923 634.654C39.0803 634.654 39.5983 634.551 40.0463 634.346C40.5037 634.131 40.8537 633.87 41.0963 633.562C41.3483 633.245 41.4743 632.941 41.4743 632.652H43.2243C43.2243 633.137 43.0377 633.632 42.6643 634.136C42.291 634.64 41.745 635.06 41.0263 635.396C40.3077 635.732 39.4537 635.9 38.4643 635.9C37.5777 635.9 36.7563 635.727 36.0003 635.382C35.2443 635.027 34.6423 634.537 34.1943 633.912C33.7463 633.277 33.5223 632.559 33.5223 631.756C33.5223 630.935 33.737 630.211 34.1663 629.586C34.605 628.951 35.1977 628.466 35.9443 628.13C36.7003 627.785 37.5403 627.612 38.4643 627.612C39.407 627.612 40.233 627.78 40.9423 628.116C41.661 628.452 42.2163 628.928 42.6083 629.544C43.0097 630.151 43.215 630.865 43.2243 631.686V631.91ZM38.4923 628.872C37.6897 628.872 37.041 629.049 36.5463 629.404C36.0517 629.759 35.697 630.225 35.4823 630.804H41.3623C41.2037 630.225 40.891 629.759 40.4243 629.404C39.967 629.049 39.323 628.872 38.4923 628.872ZM54.3701 627.99V629.544H50.5761V635.62H48.8261V629.544H44.9761V627.99H54.3701ZM61.8705 629.978C63.2518 629.978 64.2645 630.216 64.9085 630.692C65.5618 631.168 65.8885 631.873 65.8885 632.806V632.848C65.8885 633.735 65.6272 634.421 65.1045 634.906C64.5912 635.382 63.7092 635.62 62.4585 635.62C62.1972 635.62 62.0058 635.615 61.8845 635.606V635.62H57.0685L57.0265 627.99H58.7765L58.7905 629.978H61.8425H61.8705ZM62.1505 634.304C62.4865 634.304 62.7945 634.281 63.0745 634.234C63.3545 634.178 63.6158 634.038 63.8585 633.814C64.1012 633.581 64.2225 633.221 64.2225 632.736C64.2225 632.251 64.1012 631.901 63.8585 631.686C63.6158 631.462 63.3638 631.331 63.1025 631.294C62.8505 631.257 62.5332 631.238 62.1505 631.238H62.1225H58.7905L58.8045 634.304H62.1505ZM87.1631 632.19C87.1631 633.03 86.8971 633.73 86.3651 634.29C85.8331 634.85 85.1191 635.265 84.2231 635.536C83.3271 635.797 82.3191 635.928 81.1991 635.928C79.2018 635.928 77.6571 635.583 76.5651 634.892C75.4825 634.192 74.8431 633.086 74.6471 631.574C74.6378 631.425 74.6331 631.21 74.6331 630.93C74.6331 628.69 75.2725 627.15 76.5511 626.31C77.8391 625.461 79.3885 625.036 81.1991 625.036C82.9071 625.036 84.2838 625.311 85.3291 625.862C86.3745 626.403 86.8971 627.211 86.8971 628.284L85.0631 628.228C85.0631 627.593 84.6898 627.131 83.9431 626.842C83.2058 626.543 82.3005 626.399 81.2271 626.408C80.4525 626.389 79.7245 626.492 79.0431 626.716C78.3618 626.931 77.7925 627.299 77.3351 627.822C76.8871 628.335 76.6351 629.012 76.5791 629.852C77.1111 629.469 77.7505 629.189 78.4971 629.012C79.2438 628.835 79.8878 628.732 80.4291 628.704C80.9705 628.676 81.5445 628.662 82.1511 628.662C83.1871 628.662 84.0831 628.811 84.8391 629.11C85.5951 629.399 86.1691 629.81 86.5611 630.342C86.9531 630.865 87.1538 631.471 87.1631 632.162V632.176V632.19ZM81.2271 634.29C82.3471 634.281 83.2991 634.113 84.0831 633.786C84.8671 633.459 85.2591 632.955 85.2591 632.274C85.2591 631.593 85.0631 631.089 84.6711 630.762C84.2885 630.426 83.7845 630.211 83.1591 630.118C82.5338 630.015 81.7311 629.964 80.7511 629.964C79.7991 629.964 78.8985 630.085 78.0491 630.328C77.2091 630.561 76.7845 631.079 76.7751 631.882C76.7751 632.647 77.0551 633.207 77.6151 633.562C78.1751 633.907 78.7305 634.113 79.2811 634.178C79.8411 634.243 80.4898 634.281 81.2271 634.29ZM92.32 637.44C91.34 636.059 90.6074 634.775 90.122 633.59C89.646 632.395 89.408 631.229 89.408 630.09C89.408 628.97 89.646 627.827 90.122 626.66C90.598 625.484 91.3307 624.224 92.32 622.88H93.23C92.642 624.187 92.208 625.419 91.928 626.576C91.648 627.724 91.508 628.863 91.508 629.992C91.508 631.131 91.648 632.302 91.928 633.506C92.2174 634.71 92.6514 636.021 93.23 637.44H92.32ZM98.9954 625.26V635.62H97.1754V628.298H94.8374V627.024C95.6774 627.024 96.2981 626.917 96.6994 626.702C97.1101 626.487 97.3574 626.259 97.4414 626.016C97.5348 625.764 97.5814 625.512 97.5814 625.26H98.9954ZM108.254 625.288C110.812 625.279 112.529 625.801 113.406 626.856C114.293 627.911 114.736 629.133 114.736 630.524C114.736 631.887 114.288 633.133 113.392 634.262C112.506 635.382 110.793 635.942 108.254 635.942C106.472 635.942 105.095 635.643 104.124 635.046C103.163 634.439 102.528 633.73 102.22 632.918C101.912 632.106 101.772 631.308 101.8 630.524C101.8 629.171 102.234 627.962 103.102 626.898C103.98 625.825 105.697 625.288 108.254 625.288ZM108.268 634.612C109.388 634.612 110.294 634.416 110.984 634.024C111.684 633.632 112.184 633.128 112.482 632.512C112.781 631.887 112.916 631.21 112.888 630.482C112.916 629.791 112.781 629.152 112.482 628.564C112.184 627.967 111.684 627.486 110.984 627.122C110.294 626.749 109.388 626.562 108.268 626.562C107.158 626.562 106.252 626.749 105.552 627.122C104.862 627.486 104.367 627.967 104.068 628.564C103.779 629.152 103.648 629.791 103.676 630.482C103.648 631.21 103.779 631.887 104.068 632.512C104.367 633.128 104.862 633.632 105.552 634.024C106.252 634.416 107.158 634.612 108.268 634.612ZM116.205 637.44C116.784 636.021 117.213 634.71 117.493 633.506C117.782 632.302 117.927 631.131 117.927 629.992C117.927 628.863 117.787 627.724 117.507 626.576C117.227 625.419 116.793 624.187 116.205 622.88H117.115C118.104 624.224 118.837 625.484 119.313 626.66C119.789 627.827 120.027 628.97 120.027 630.09C120.027 631.229 119.784 632.395 119.299 633.59C118.823 634.775 118.095 636.059 117.115 637.44H116.205ZM132.228 631.392L138.01 635.606H135.308L130.31 631.91V635.62H128.56V627.99H130.31V630.916L134.874 628.018H137.618L132.228 631.392ZM150.043 630.188C150.827 630.347 151.42 630.622 151.821 631.014C152.222 631.397 152.423 631.947 152.423 632.666V632.722C152.423 633.59 152.218 634.229 151.807 634.64C151.406 635.051 150.864 635.317 150.183 635.438C149.511 635.55 148.568 635.615 147.355 635.634H147.327H146.655L140.397 635.62V625.26H147.999C149.082 625.269 149.945 625.493 150.589 625.932C151.233 626.371 151.555 626.991 151.555 627.794V627.85C151.555 628.457 151.429 628.951 151.177 629.334C150.925 629.717 150.547 630.001 150.043 630.188ZM149.763 628.088C149.763 627.659 149.67 627.346 149.483 627.15C149.306 626.954 149.072 626.833 148.783 626.786C148.494 626.739 148.078 626.716 147.537 626.716H147.509H142.203V629.46C142.632 629.469 143.057 629.474 143.477 629.474C143.897 629.474 144.294 629.479 144.667 629.488C145.544 629.488 146.011 629.493 146.067 629.502H147.537C148.106 629.502 148.522 629.483 148.783 629.446C149.054 629.409 149.282 629.292 149.469 629.096C149.665 628.891 149.763 628.555 149.763 628.088ZM142.203 629.642H142.231L142.203 629.628V629.642ZM147.985 634.122C148.629 634.122 149.11 634.099 149.427 634.052C149.744 633.996 149.996 633.856 150.183 633.632C150.379 633.399 150.477 633.025 150.477 632.512C150.477 632.017 150.379 631.663 150.183 631.448C149.996 631.224 149.744 631.089 149.427 631.042C149.11 630.986 148.629 630.958 147.985 630.958H147.971H142.203V634.094C144.546 634.094 146.24 634.103 147.285 634.122H147.985Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem47"
            d="M291.153 596.983C291.153 597.643 290.944 598.193 290.526 598.633C290.108 599.073 289.547 599.399 288.843 599.612C288.139 599.817 287.347 599.92 286.466 599.92C284.897 599.92 283.684 599.648 282.826 599.106C281.975 598.556 281.473 597.687 281.319 596.499C281.311 596.381 281.308 596.213 281.308 595.993C281.308 594.233 281.81 593.023 282.815 592.363C283.827 591.695 285.044 591.362 286.466 591.362C287.809 591.362 288.89 591.578 289.712 592.011C290.533 592.436 290.944 593.07 290.944 593.914L289.503 593.87C289.503 593.371 289.209 593.008 288.623 592.781C288.043 592.546 287.332 592.432 286.489 592.44C285.88 592.425 285.308 592.506 284.773 592.682C284.237 592.85 283.79 593.14 283.431 593.551C283.079 593.954 282.881 594.486 282.837 595.146C283.255 594.845 283.757 594.625 284.344 594.486C284.93 594.346 285.436 594.266 285.862 594.244C286.287 594.222 286.738 594.211 287.215 594.211C288.029 594.211 288.733 594.328 289.327 594.563C289.921 594.79 290.372 595.113 290.68 595.531C290.988 595.941 291.145 596.418 291.153 596.961V596.972V596.983ZM286.489 598.633C287.369 598.625 288.117 598.493 288.733 598.237C289.349 597.98 289.657 597.584 289.657 597.049C289.657 596.513 289.503 596.117 289.195 595.861C288.894 595.597 288.498 595.428 288.007 595.355C287.515 595.274 286.885 595.234 286.115 595.234C285.367 595.234 284.659 595.329 283.992 595.52C283.332 595.703 282.998 596.11 282.991 596.741C282.991 597.342 283.211 597.782 283.651 598.061C284.091 598.332 284.527 598.493 284.96 598.545C285.4 598.596 285.909 598.625 286.489 598.633ZM295.204 601.108C294.434 600.022 293.859 599.014 293.477 598.083C293.103 597.144 292.916 596.227 292.916 595.333C292.916 594.453 293.103 593.554 293.477 592.638C293.851 591.714 294.427 590.724 295.204 589.668H295.919C295.457 590.694 295.116 591.662 294.896 592.572C294.676 593.474 294.566 594.368 294.566 595.256C294.566 596.15 294.676 597.071 294.896 598.017C295.124 598.963 295.465 599.993 295.919 601.108H295.204ZM300.449 591.538V599.678H299.019V593.925H297.182V592.924C297.842 592.924 298.33 592.839 298.645 592.671C298.968 592.502 299.162 592.322 299.228 592.132C299.302 591.934 299.338 591.736 299.338 591.538H300.449ZM307.724 591.56C309.733 591.552 311.083 591.963 311.772 592.792C312.469 593.62 312.817 594.581 312.817 595.674C312.817 596.744 312.465 597.723 311.761 598.611C311.064 599.491 309.719 599.931 307.724 599.931C306.323 599.931 305.242 599.696 304.479 599.227C303.724 598.75 303.225 598.193 302.983 597.555C302.741 596.917 302.631 596.29 302.653 595.674C302.653 594.61 302.994 593.661 303.676 592.825C304.365 591.981 305.715 591.56 307.724 591.56ZM307.735 598.886C308.615 598.886 309.326 598.732 309.869 598.424C310.419 598.116 310.811 597.72 311.046 597.236C311.281 596.744 311.387 596.213 311.365 595.641C311.387 595.098 311.281 594.596 311.046 594.134C310.811 593.664 310.419 593.287 309.869 593.001C309.326 592.707 308.615 592.561 307.735 592.561C306.862 592.561 306.151 592.707 305.601 593.001C305.058 593.287 304.67 593.664 304.435 594.134C304.208 594.596 304.105 595.098 304.127 595.641C304.105 596.213 304.208 596.744 304.435 597.236C304.67 597.72 305.058 598.116 305.601 598.424C306.151 598.732 306.862 598.886 307.735 598.886ZM313.971 601.108C314.426 599.993 314.763 598.963 314.983 598.017C315.21 597.071 315.324 596.15 315.324 595.256C315.324 594.368 315.214 593.474 314.994 592.572C314.774 591.662 314.433 590.694 313.971 589.668H314.686C315.463 590.724 316.039 591.714 316.413 592.638C316.787 593.554 316.974 594.453 316.974 595.333C316.974 596.227 316.783 597.144 316.402 598.083C316.028 599.014 315.456 600.022 314.686 601.108H313.971ZM326.561 596.356L331.104 599.667H328.981L325.054 596.763V599.678H323.679V593.683H325.054V595.982L328.64 593.705H330.796L326.561 596.356ZM340.558 595.41C341.174 595.534 341.64 595.751 341.955 596.059C342.27 596.359 342.428 596.792 342.428 597.357V597.401C342.428 598.083 342.267 598.585 341.944 598.908C341.629 599.23 341.203 599.439 340.668 599.535C340.14 599.623 339.399 599.674 338.446 599.689H338.424H337.896L332.979 599.678V591.538H338.952C339.803 591.545 340.481 591.721 340.987 592.066C341.493 592.41 341.746 592.898 341.746 593.529V593.573C341.746 594.049 341.647 594.438 341.449 594.739C341.251 595.039 340.954 595.263 340.558 595.41ZM340.338 593.76C340.338 593.422 340.265 593.177 340.118 593.023C339.979 592.869 339.795 592.773 339.568 592.737C339.341 592.7 339.014 592.682 338.589 592.682H338.567H334.398V594.838C334.735 594.845 335.069 594.849 335.399 594.849C335.729 594.849 336.041 594.852 336.334 594.86C337.023 594.86 337.39 594.863 337.434 594.871H338.589C339.036 594.871 339.363 594.856 339.568 594.827C339.781 594.797 339.96 594.706 340.107 594.552C340.261 594.39 340.338 594.126 340.338 593.76ZM334.398 594.981H334.42L334.398 594.97V594.981ZM338.941 598.501C339.447 598.501 339.825 598.482 340.074 598.446C340.323 598.402 340.521 598.292 340.668 598.116C340.822 597.932 340.899 597.639 340.899 597.236C340.899 596.847 340.822 596.568 340.668 596.4C340.521 596.224 340.323 596.117 340.074 596.081C339.825 596.037 339.447 596.015 338.941 596.015H338.93H334.398V598.479C336.239 598.479 337.57 598.486 338.391 598.501H338.941Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem51"
            d="M440.237 590.804C442.246 590.797 443.595 591.207 444.285 592.036C444.981 592.865 445.33 593.825 445.33 594.918C445.33 595.989 444.978 596.968 444.274 597.855C443.577 598.735 442.231 599.175 440.237 599.175C438.836 599.175 437.754 598.94 436.992 598.471C436.236 597.994 435.738 597.437 435.496 596.799C435.254 596.161 435.144 595.534 435.166 594.918C435.166 593.855 435.507 592.905 436.189 592.069C436.878 591.226 438.227 590.804 440.237 590.804ZM440.248 598.13C441.128 598.13 441.839 597.976 442.382 597.668C442.932 597.36 443.324 596.964 443.559 596.48C443.793 595.989 443.9 595.457 443.878 594.885C443.9 594.342 443.793 593.84 443.559 593.378C443.324 592.909 442.932 592.531 442.382 592.245C441.839 591.952 441.128 591.805 440.248 591.805C439.375 591.805 438.664 591.952 438.114 592.245C437.571 592.531 437.182 592.909 436.948 593.378C436.72 593.84 436.618 594.342 436.64 594.885C436.618 595.457 436.72 595.989 436.948 596.48C437.182 596.964 437.571 597.36 438.114 597.668C438.664 597.976 439.375 598.13 440.248 598.13ZM447.32 598.922V597.382H448.959V598.922L448.134 599.912H447.309L448.134 598.922H447.32ZM458.215 596.48H459.37V597.69H458.215V598.922H456.785V597.69H450.999V596.48L456.785 590.782H458.215V596.48ZM456.785 592.322L452.825 596.48H456.785V592.322ZM469.283 595.6L473.826 598.911H471.703L467.776 596.007V598.922H466.401V592.927H467.776V595.226L471.362 592.949H473.518L469.283 595.6ZM483.28 594.654C483.896 594.779 484.362 594.995 484.677 595.303C484.992 595.604 485.15 596.036 485.15 596.601V596.645C485.15 597.327 484.989 597.829 484.666 598.152C484.351 598.475 483.925 598.684 483.39 598.779C482.862 598.867 482.121 598.918 481.168 598.933H481.146H480.618L475.701 598.922V590.782H481.674C482.525 590.789 483.203 590.965 483.709 591.31C484.215 591.655 484.468 592.142 484.468 592.773V592.817C484.468 593.294 484.369 593.682 484.171 593.983C483.973 594.284 483.676 594.507 483.28 594.654ZM483.06 593.004C483.06 592.667 482.987 592.421 482.84 592.267C482.701 592.113 482.517 592.018 482.29 591.981C482.063 591.944 481.736 591.926 481.311 591.926H481.289H477.12V594.082C477.457 594.089 477.791 594.093 478.121 594.093C478.451 594.093 478.763 594.097 479.056 594.104C479.745 594.104 480.112 594.108 480.156 594.115H481.311C481.758 594.115 482.085 594.1 482.29 594.071C482.503 594.042 482.682 593.95 482.829 593.796C482.983 593.635 483.06 593.371 483.06 593.004ZM477.12 594.225H477.142L477.12 594.214V594.225ZM481.663 597.745C482.169 597.745 482.547 597.727 482.796 597.69C483.045 597.646 483.243 597.536 483.39 597.36C483.544 597.177 483.621 596.883 483.621 596.48C483.621 596.091 483.544 595.813 483.39 595.644C483.243 595.468 483.045 595.362 482.796 595.325C482.547 595.281 482.169 595.259 481.663 595.259H481.652H477.12V597.723C478.961 597.723 480.292 597.73 481.113 597.745H481.663Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem100"
            d="M326.647 137.829V148.189H324.757V139.439H317.197V148.189H315.307V137.829H326.647ZM333.877 140.237C334.791 140.237 335.613 140.415 336.341 140.769C337.078 141.124 337.652 141.619 338.063 142.253C338.483 142.879 338.693 143.583 338.693 144.367C338.693 145.142 338.483 145.847 338.063 146.481C337.652 147.107 337.078 147.597 336.341 147.951C335.613 148.306 334.791 148.483 333.877 148.483C332.999 148.483 332.173 148.306 331.399 147.951C330.633 147.587 330.022 147.093 329.565 146.467C329.107 145.833 328.879 145.133 328.879 144.367C328.879 143.593 329.107 142.893 329.565 142.267C330.022 141.633 330.633 141.138 331.399 140.783C332.164 140.419 332.99 140.237 333.877 140.237ZM333.891 147.223C334.749 147.223 335.473 146.995 336.061 146.537C336.649 146.071 336.943 145.347 336.943 144.367C336.943 143.387 336.649 142.664 336.061 142.197C335.473 141.731 334.749 141.497 333.891 141.497C333.349 141.497 332.831 141.595 332.337 141.791C331.842 141.987 331.436 142.3 331.119 142.729C330.811 143.159 330.657 143.705 330.657 144.367C330.657 145.03 330.811 145.576 331.119 146.005C331.436 146.425 331.837 146.733 332.323 146.929C332.817 147.125 333.34 147.223 333.891 147.223ZM351.288 146.747H352.674V149.533H350.938V148.203L342.118 148.189V149.533H340.368V146.747H341.068C341.572 146.113 341.936 145.543 342.16 145.039C342.394 144.526 342.548 143.952 342.622 143.317C342.697 142.673 342.734 141.754 342.734 140.559H351.274L351.288 146.747ZM344.344 141.917C344.335 142.757 344.298 143.443 344.232 143.975C344.167 144.498 344.046 144.974 343.868 145.403C343.691 145.833 343.43 146.281 343.084 146.747H349.524V141.931L344.344 141.917ZM355.131 140.559H364.651V148.189H362.901V142.113H356.881V148.189H355.131V140.559ZM369.054 146.327L374.92 140.559H376.67V148.189H374.92V142.421L369.054 148.189H367.304V140.559H369.054V146.327ZM388.721 140.559V142.113H384.927V148.189H383.177V142.113H379.327V140.559H388.721ZM395.046 143.961L400.828 148.175H398.126L393.128 144.479V148.189H391.378V140.559H393.128V143.485L397.692 140.587H400.436L395.046 143.961ZM407.204 140.223C408.38 140.223 409.434 140.447 410.368 140.895C411.301 141.343 411.768 142.132 411.768 143.261V148.189H410.214L410.018 146.719C409.887 146.99 409.612 147.251 409.192 147.503C408.781 147.746 408.282 147.942 407.694 148.091C407.115 148.241 406.518 148.315 405.902 148.315C405.183 148.315 404.404 148.166 403.564 147.867C402.724 147.569 402.304 146.915 402.304 145.907C402.304 145.245 402.486 144.741 402.85 144.395C403.214 144.041 403.61 143.812 404.04 143.709C404.469 143.597 404.852 143.541 405.188 143.541C406.802 143.541 407.918 143.532 408.534 143.513C409.159 143.485 409.565 143.434 409.752 143.359C409.938 143.275 410.036 143.131 410.046 142.925V142.799C410.036 142.566 409.896 142.351 409.626 142.155C409.364 141.95 409.014 141.787 408.576 141.665C408.137 141.544 407.67 141.483 407.176 141.483C406.336 141.465 405.622 141.581 405.034 141.833C404.446 142.085 404.152 142.491 404.152 143.051H402.388C402.388 142.333 402.644 141.763 403.158 141.343C403.671 140.923 404.292 140.634 405.02 140.475C405.748 140.307 406.476 140.223 407.204 140.223ZM406.574 146.775C407.88 146.775 408.781 146.509 409.276 145.977C409.78 145.445 410.032 144.843 410.032 144.171C409.574 144.517 408.641 144.689 407.232 144.689C406.457 144.689 405.855 144.713 405.426 144.759C405.006 144.806 404.693 144.899 404.488 145.039C404.282 145.17 404.17 145.366 404.152 145.627C404.18 145.982 404.371 146.262 404.726 146.467C405.09 146.673 405.706 146.775 406.574 146.775Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem23"
            d="M575.286 393.813V395.423H568.692V404.173H566.872V393.813H575.286ZM579.836 396.207C581.012 396.207 582.067 396.431 583 396.879C583.933 397.327 584.4 398.116 584.4 399.245V404.173H582.846L582.65 402.703C582.519 402.974 582.244 403.235 581.824 403.487C581.413 403.73 580.914 403.926 580.326 404.075C579.747 404.224 579.15 404.299 578.534 404.299C577.815 404.299 577.036 404.15 576.196 403.851C575.356 403.552 574.936 402.899 574.936 401.891C574.936 401.228 575.118 400.724 575.482 400.379C575.846 400.024 576.243 399.796 576.672 399.693C577.101 399.581 577.484 399.525 577.82 399.525C579.435 399.525 580.55 399.516 581.166 399.497C581.791 399.469 582.197 399.418 582.384 399.343C582.571 399.259 582.669 399.114 582.678 398.909V398.783C582.669 398.55 582.529 398.335 582.258 398.139C581.997 397.934 581.647 397.77 581.208 397.649C580.769 397.528 580.303 397.467 579.808 397.467C578.968 397.448 578.254 397.565 577.666 397.817C577.078 398.069 576.784 398.475 576.784 399.035H575.02C575.02 398.316 575.277 397.747 575.79 397.327C576.303 396.907 576.924 396.618 577.652 396.459C578.38 396.291 579.108 396.207 579.836 396.207ZM579.206 402.759C580.513 402.759 581.413 402.493 581.908 401.961C582.412 401.429 582.664 400.827 582.664 400.155C582.207 400.5 581.273 400.673 579.864 400.673C579.089 400.673 578.487 400.696 578.058 400.743C577.638 400.79 577.325 400.883 577.12 401.023C576.915 401.154 576.803 401.35 576.784 401.611C576.812 401.966 577.003 402.246 577.358 402.451C577.722 402.656 578.338 402.759 579.206 402.759ZM596.326 401.723C596.317 402.675 595.883 403.375 595.024 403.823C594.165 404.262 593.045 404.481 591.664 404.481C590.656 404.481 589.788 404.35 589.06 404.089C588.341 403.818 587.791 403.44 587.408 402.955C587.035 402.47 586.848 401.91 586.848 401.275H588.598C588.598 401.872 588.892 402.316 589.48 402.605C590.077 402.894 590.805 403.044 591.664 403.053C592.457 403.062 593.134 402.96 593.694 402.745C594.254 402.53 594.534 402.185 594.534 401.709C594.534 401.485 594.492 401.326 594.408 401.233C594.333 401.13 594.133 401.056 593.806 401.009C593.489 400.953 592.961 400.925 592.224 400.925H590.32V399.637H592.224C592.924 399.637 593.456 399.576 593.82 399.455C594.193 399.334 594.38 399.1 594.38 398.755C594.38 398.438 594.114 398.204 593.582 398.055C593.059 397.896 592.42 397.817 591.664 397.817C590.805 397.798 590.077 397.878 589.48 398.055C588.892 398.232 588.598 398.526 588.598 398.937H586.848C586.848 397.948 587.347 397.276 588.346 396.921C589.345 396.566 590.451 396.389 591.664 396.389C592.877 396.389 593.923 396.534 594.8 396.823C595.687 397.112 596.13 397.728 596.13 398.671C596.13 399.408 595.864 399.922 595.332 400.211C595.995 400.5 596.326 401 596.326 401.709V401.723Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem27"
            d="M512.394 195.205V196.815H505.8V205.565H503.98V195.205H512.394ZM522.28 195.205C523.148 195.205 523.913 195.35 524.576 195.639C525.248 195.929 525.766 196.335 526.13 196.857C526.503 197.371 526.69 197.968 526.69 198.649V198.705C526.69 199.853 526.368 200.726 525.724 201.323C525.08 201.911 524.105 202.205 522.798 202.205H517.03V205.565H515.196V195.205H522.28ZM522.182 200.651C522.742 200.651 523.199 200.619 523.554 200.553C523.918 200.488 524.226 200.32 524.478 200.049C524.739 199.769 524.87 199.335 524.87 198.747C524.87 198.131 524.739 197.679 524.478 197.389C524.226 197.091 523.923 196.909 523.568 196.843C523.213 196.778 522.751 196.745 522.182 196.745H521.58C521.309 196.745 520.843 196.75 520.18 196.759C519.527 196.759 518.472 196.759 517.016 196.759L517.03 200.651H522.168H522.182ZM529.209 200.399C529.209 199.363 529.484 198.43 530.035 197.599C530.595 196.769 531.355 196.12 532.317 195.653C533.278 195.177 534.347 194.939 535.523 194.939C536.932 194.939 538.169 195.289 539.233 195.989C540.306 196.689 541.081 197.683 541.557 198.971L539.653 198.999C539.457 198.477 539.125 198.029 538.659 197.655C538.192 197.282 537.674 197.002 537.105 196.815C536.545 196.619 536.022 196.521 535.537 196.521C534.809 196.521 534.095 196.675 533.395 196.983C532.704 197.282 532.135 197.725 531.687 198.313C531.248 198.901 531.029 199.597 531.029 200.399C531.029 201.221 531.234 201.921 531.645 202.499C532.055 203.078 532.601 203.517 533.283 203.815C533.973 204.114 534.725 204.263 535.537 204.263C536.013 204.263 536.512 204.175 537.035 203.997C537.557 203.811 538.047 203.535 538.505 203.171C538.962 202.807 539.326 202.364 539.597 201.841H541.571C541.048 203.148 540.259 204.142 539.205 204.823C538.159 205.505 536.932 205.845 535.523 205.845C534.356 205.845 533.287 205.607 532.317 205.131C531.355 204.655 530.595 204.002 530.035 203.171C529.484 202.341 529.209 201.417 529.209 200.399Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem66" d="M979.245 161.119L956.626 161.119L956.626 283.042L938.972 283.042" stroke="#F1A73B"
            stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem67" d="M964.348 176.677L978.912 161.45L964.348 146.224" stroke="#F1A73B" stroke-opacity="0.2"
            stroke-width="2"/>
      <rect ref="elem69" width="70.6161" height="124.681" transform="matrix(1 0 0 -1 225.088 131.88)" fill="white"
            fill-opacity="0.5"/>
      <rect ref="elem99" width="61.7891" height="62.8924" transform="matrix(1 0 0 -1 476.658 158.361)" fill="#16C5FF"
            fill-opacity="0.5"/>
      <rect ref="elem26" width="46.3418" height="49.6519" transform="matrix(1 0 0 -1 552.793 226.77)" fill="#FF4E51"
            fill-opacity="0.5"/>
      <rect ref="elem14" width="48.5485" height="51.8587" transform="matrix(1 0 0 -1 453.49 408.826)" fill="#FF4E51"
            fill-opacity="0.5"/>
      <rect ref="elem65" width="139.025" height="139.025" transform="matrix(1 0 0 -1 799.951 392.276)" fill="#F1A73B"
            fill-opacity="0.5"/>
      <rect ref="elem10" width="99.3038" height="104.821" transform="matrix(1 0 0 -1 604.65 524.681)" fill="#F1A73B"
            fill-opacity="0.5"/>
      <rect ref="elem4" id="elem-4" width="45.2384" height="52.962" transform="matrix(1 0 0 -1 290.185 377.933)"
            fill="#75DCFF" fill-opacity="0.5"/>
      <line ref="elem31" x1="223.982" y1="470.72" x2="477.759" y2="470.72" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem7" d="M312.259 511.441L357.497 494.339V448.549L312.259 430.895V511.441Z" fill="#75DCFF"
            fill-opacity="0.5"/>
      <path ref="elem30" d="M523.002 511.441L477.764 494.339V448.549L523.002 430.895V511.441Z" fill="#F1A73B"
            fill-opacity="0.5"/>
      <path ref="elem34" d="M521.896 433.101L521.896 409.93L554.446 409.93L554.446 470.064L598.581 470.064"
            stroke="#F1A73B" stroke-opacity="0.2" stroke-width="2"/>
      <rect ref="elem41" x="144.537" y="595.298" width="44.135" height="111.441" transform="rotate(-90 144.537 595.298)"
            fill="white" fill-opacity="0.5"/>
      <rect ref="elem52" x="514.171" y="595.298" width="44.135" height="48.5485" transform="rotate(-90 514.171 595.298)"
            fill="white" fill-opacity="0.5"/>
      <circle ref="elem48" cx="401.626" cy="573.231" r="22.0675" fill="white" fill-opacity="0.5"/>
      <circle ref="elem38" cx="199.71" cy="469.513" r="22.0675" fill="white" stroke="white" stroke-opacity="0"
              stroke-width="2" fill-opacity="0.5"/>
      <circle cx="199.71" cy="469.513" r="23.0675" stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <circle ref="elem117" cx="914.144" cy="109.261" r="25.826" stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <mask id="path-29-outside-1_591_2024" maskUnits="userSpaceOnUse" x="981.107" y="104.502" width="91" height="91"
            fill="black">
        <rect fill="white" x="981.107" y="104.502" width="91" height="91"/>
        <path
          d="M1069.17 149.534C1069.17 173.299 1049.9 192.565 1026.14 192.565C1002.37 192.565 983.107 173.299 983.107 149.534C983.107 125.768 1002.37 106.502 1026.14 106.502C1049.9 106.502 1069.17 125.768 1069.17 149.534ZM997.964 149.534C997.964 165.094 1010.58 177.709 1026.14 177.709C1041.7 177.709 1054.31 165.094 1054.31 149.534C1054.31 133.973 1041.7 121.359 1026.14 121.359C1010.58 121.359 997.964 133.973 997.964 149.534Z"/>
      </mask>
      <path ref="elem64"
            d="M1069.17 149.534C1069.17 173.299 1049.9 192.565 1026.14 192.565C1002.37 192.565 983.107 173.299 983.107 149.534C983.107 125.768 1002.37 106.502 1026.14 106.502C1049.9 106.502 1069.17 125.768 1069.17 149.534ZM997.964 149.534C997.964 165.094 1010.58 177.709 1026.14 177.709C1041.7 177.709 1054.31 165.094 1054.31 149.534C1054.31 133.973 1041.7 121.359 1026.14 121.359C1010.58 121.359 997.964 133.973 997.964 149.534Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem63"
            d="M1069.17 149.534C1069.17 173.299 1049.9 192.565 1026.14 192.565C1002.37 192.565 983.107 173.299 983.107 149.534C983.107 125.768 1002.37 106.502 1026.14 106.502C1049.9 106.502 1069.17 125.768 1069.17 149.534ZM997.964 149.534C997.964 165.094 1010.58 177.709 1026.14 177.709C1041.7 177.709 1054.31 165.094 1054.31 149.534C1054.31 133.973 1041.7 121.359 1026.14 121.359C1010.58 121.359 997.964 133.973 997.964 149.534Z"
            stroke="white" stroke-opacity="0.2" stroke-width="4" mask="url(#path-29-outside-1_591_2024)"/>
      <path ref="elem32"
            d="M179.851 469.513C181.506 469.145 185.698 469.182 189.229 472.272C193.643 476.133 199.16 469.513 203.573 469.513C207.987 469.513 212.4 475.03 217.917 472.272"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <line ref="elem39" x1="199.834" y1="502.614" x2="199.834" y2="541.673" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem40" d="M184.265 527.771L199.491 542.335L214.718 527.771" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem5" d="M311.376 376.828L311.376 423.611" stroke="#75DCFF" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem6" d="M295.704 409.708L310.931 424.272L326.157 409.708" stroke="#75DCFF" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem12" d="M477.852 286.5L477.852 350.789" stroke="#75DCFF" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem13" d="M462.18 336.887L477.406 351.451L492.633 336.887" stroke="#75DCFF" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem28" d="M477.989 409.379L477.989 441.818" stroke="#F1A73B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem29" d="M462.318 427.916L477.544 442.48L492.771 427.916" stroke="#F1A73B" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem61" d="M859.756 425.379L859.756 396.25" stroke="#F1A73B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem62" d="M844.084 410.152L859.311 395.588L874.537 410.152" stroke="#F1A73B" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem22" d="M544.629 382.787L577.068 382.787L577.068 359.727" stroke="#FF4E51" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem25" d="M577.068 328.17L577.068 226.77" stroke="#FF4E51" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem17" d="M509.765 382.787L502.038 382.787" stroke="#FF4E51" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem21" d="M558.531 398.455L543.967 383.228L558.531 368.002" stroke="#FF4E51" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem53" d="M1027.47 425.377L1027.47 199.847" stroke="#F1A73B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem54"
            d="M1027.47 457.375L1027.47 470.615L860.083 470.615M706.714 470.615L860.083 470.615M860.083 470.615L860.083 456.823"
            stroke="#F1A73B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem68" d="M1011.8 213.749L1027.02 199.185L1042.25 213.749" stroke="#F1A73B" stroke-opacity="0.2"
            stroke-width="2"/>
      <line ref="elem79" x1="457.921" y1="-4.37113e-08" x2="457.921" y2="28.2308" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem80" d="M445.42 17.7749L457.967 29.2764L470.514 17.7749" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <line ref="elem19" x1="525.884" y1="332.694" x2="525.884" y2="371.753" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem20" d="M510.315 357.851L525.541 372.415L540.768 357.851" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <line ref="elem91" x1="752.504" y1="104.398" x2="771.261" y2="104.398" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem92" d="M761.329 115.329L772.362 104.295L761.329 93.2617" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <line x1="179.849" y1="37.5332" x2="218.908" y2="37.5332" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path d="M205.009 53.0974L219.573 37.871L205.009 22.6445" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <line ref="elem70" y1="-1" x2="39.0591" y2="-1" transform="matrix(1 -8.74228e-08 -8.74228e-08 -1 179.849 37.21)"
            stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem71" d="M205.009 22.6457L219.573 37.8722L205.009 53.0986" stroke="#A7FF9F" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem2" id="elem-2" d="M174.889 351.672L284.012 351.672" stroke="#75DCFF" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem3" id="elem-3" d="M270.111 336.004L284.676 351.231L270.111 366.457" stroke="#75DCFF"
            stroke-opacity="0.2" stroke-width="2"/>
      <line ref="elem101" y1="-1" x2="39.0591" y2="-1"
            transform="matrix(1 -8.74228e-08 -8.74228e-08 -1 431.414 144.237)" stroke="#16C5FF" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem102" d="M456.574 129.673L471.139 144.9L456.574 160.126" stroke="#16C5FF" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem77" d="M412.656 104.846L285.768 104.846L270.32 89.9507L291.284 70.6416" stroke="#A7FF9F"
            stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem98" d="M413.591 105.397L474.449 105.397" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem103" d="M541.752 105.397L702.845 105.397L702.845 73.3994" stroke="#A7FF9F" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem75" d="M441.346 38.0921L286.873 38.0921L271.426 52.9877L291.287 71.1934" stroke="#FF919B"
            stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem82" d="M473.343 38.0918H744.773V198.633" stroke="#FF919B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem78" d="M399.195 120.403L413.76 105.177L399.195 89.9502" stroke="#A7FF9F" stroke-opacity="0.2"
            stroke-width="2"/>
      <line ref="elem56" x1="810.977" y1="440.706" x2="850.036" y2="440.706" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem57" d="M836.137 456.27L850.701 441.044L836.137 425.817" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <line ref="elem59" x1="976.48" y1="440.706" x2="1015.54" y2="440.706" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem60" d="M1001.64 456.27L1016.21 441.044L1001.64 425.817" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path d="M441.9 50.2305V27.6113L457.434 38.7846L473.347 27.0596V50.2305L457.434 38.7846L441.9 50.2305Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem81"
            d="M455.735 38.7943L442.9 48.2515V29.5624L455.735 38.7943ZM472.347 48.2793L459.133 38.7749L472.347 29.0386V48.2793Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path d="M509.763 392.276V369.657L525.296 380.83L541.209 369.105V392.276L525.296 380.83L509.763 392.276Z"
            fill="white" fill-opacity="0.5"/>
      <path ref="elem18"
            d="M523.597 380.84L510.763 390.297V371.608L523.597 380.84ZM540.209 390.325L526.995 380.821L540.209 371.084V390.325Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path
        d="M564.928 328.28L587.547 328.28L576.374 343.814L588.099 359.726L564.928 359.726L576.374 343.814L564.928 328.28Z"
        fill="white" fill-opacity="0.5"/>
      <path ref="elem24"
            d="M576.364 342.115L566.907 329.28L585.596 329.28L576.364 342.115ZM566.879 358.726L576.383 345.513L586.12 358.726L566.879 358.726Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path
        d="M712.778 285.248L735.398 285.248L724.224 300.782L735.949 316.694L712.778 316.694L724.224 300.782L712.778 285.248Z"
        fill="white" fill-opacity="0.5"/>
      <path ref="elem95"
            d="M724.214 299.083L714.757 286.248L733.446 286.248L724.214 299.083ZM714.729 315.694L724.234 302.481L733.97 315.694L714.729 315.694Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path
        d="M890.429 205.806L913.048 205.806L901.875 221.339L913.6 237.252L890.429 237.252L901.875 221.339L890.429 205.806Z"
        fill="white" fill-opacity="0.5"/>
      <path ref="elem112"
            d="M901.865 219.64L892.408 206.806L911.097 206.806L901.865 219.64ZM892.38 236.252L901.884 223.038L911.621 236.252L892.38 236.252Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path
        d="M790.014 120.294L767.394 120.294L778.568 104.76L766.843 88.8477L790.014 88.8477L778.568 104.76L790.014 120.294Z"
        fill="white" fill-opacity="0.5"/>
      <path ref="elem93"
            d="M778.578 106.459L788.035 119.294L769.346 119.294L778.578 106.459ZM788.063 89.8477L778.558 103.061L768.822 89.8477L788.063 89.8477Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path
        d="M871.666 456.824L849.047 456.824L860.22 441.291L848.495 425.378L871.666 425.378L860.22 441.291L871.666 456.824Z"
        fill="white" fill-opacity="0.5"/>
      <path ref="elem55"
            d="M860.23 442.99L869.687 455.824L850.998 455.824L860.23 442.99ZM869.715 426.378L860.21 439.592L850.474 426.378L869.715 426.378Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path
        d="M1037.17 456.824L1014.55 456.824L1025.73 441.291L1014 425.378L1037.17 425.378L1025.73 441.291L1037.17 456.824Z"
        fill="white" fill-opacity="0.5"/>
      <path ref="elem58"
            d="M1025.74 442.99L1035.19 455.824L1016.5 455.824L1025.74 442.99ZM1035.22 426.378L1025.72 439.592L1015.98 426.378L1035.22 426.378Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <line ref="elem45" x1="264.805" y1="570.023" x2="369.625" y2="570.023" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem46" d="M356.167 586.029L370.731 570.803L356.167 555.576" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem49" d="M432.524 570.473L504.796 570.473" stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem50" d="M490.785 586.029L505.35 570.803L490.785 555.576" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <line ref="elem42" x1="199.473" y1="603.479" x2="199.473" y2="634.71" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem43" d="M184.265 620.575L199.491 635.14L214.718 620.575" stroke="white" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem72" d="M278.05 71.7461L258.189 52.9887L273.636 38.0931L225.64 38.0931" stroke="#A7FF9F"
            stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem73" d="M278.605 71.1934L258.192 90.5025L273.639 105.398L187.024 105.398" stroke="#FF919B"
            stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem74" d="M201.034 89.9504L186.47 105.177L201.034 120.403" stroke="#FF919B" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem76" d="M313.58 22.6448L299.016 37.8712L313.58 53.0977" stroke="#FF919B" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem97" d="M738.819 222.577L723.593 208.013L708.366 222.577" stroke="#FF919B" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem83" d="M714.989 198.082L856.221 198.082" stroke="#FF919B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem90" d="M777.878 120.846L777.878 198.082" stroke="#FF919B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem96" d="M723.816 198.013L723.816 285.249" stroke="#FF919B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem94" d="M723.816 317.246L723.816 354.209L818.154 354.209L850.152 311.729" stroke="#FF919B"
            stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem111" d="M850.152 311.178L901.459 350.9V237.804" stroke="#A7FF9F" stroke-opacity="0.2"
            stroke-width="2"/>
      <path d="M777.878 73.4004L777.878 88.296" stroke="#FF919B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem105" d="M682.986 73.4004L938.97 73.4004" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem104" d="M682.986 77.8145L682.986 67.8841" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem114" d="M938.972 77.8145L938.972 67.8841" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path d="M938.972 150.637L938.972 140.706" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem109" d="M802.155 149.533L802.155 139.603" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem87" d="M856.217 202.496L856.217 192.566" stroke="#FF919B" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem110" d="M802.155 145.12L938.974 145.12" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem113" d="M901.459 144.258L901.459 205.806" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem115" d="M913.6 135.189L913.6 145.12" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem116" d="M913.6 73.4004L913.6 83.3308" stroke="#A7FF9F" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem107" d="M744.78 171.601L846.291 171.601L846.291 145.12" stroke="#A7FF9F" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem118" d="M914.149 127.467L928.96 101.813H899.338L914.149 127.467Z" fill="#A7FF9F" fill-opacity="0.5"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <circle ref="elem106" cx="702.852" cy="72.2988" r="2.20699" fill="#A7FF9F" fill-opacity="0.5"/>
      <circle ref="elem86" cx="777.881" cy="73.4003" r="2.20699" fill="#FF919B" fill-opacity="0.5"/>
      <circle cx="913.595" cy="72.2988" r="2.20699" fill="#A7FF9F" fill-opacity="0.5"/>
      <circle cx="913.595" cy="145.12" r="2.20699" fill="#A7FF9F" fill-opacity="0.5"/>
      <circle cx="846.291" cy="145.12" r="2.20699" fill="#A7FF9F" fill-opacity="0.5"/>
      <circle ref="elem85" cx="744.779" cy="171.602" r="2.20699" fill="#A7FF9F" fill-opacity="0.5"/>
      <circle ref="elem88" cx="744.779" cy="198.082" r="2.20699" fill="#FF919B" fill-opacity="0.5"/>
      <circle ref="elem89" cx="777.881" cy="198.082" r="2.20699" fill="#FF919B" fill-opacity="0.5"/>
      <circle ref="elem84" cx="714.992" cy="198.082" r="2.20699" fill="#FF919B" fill-opacity="0.5"/>
      <path ref="elem8" d="M356.391 450.755L356.391 287.455L356.391 248.837L690.713 248.837L690.713 415.447"
            stroke="#75DCFF" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem11"
            d="M477.5 287.455L616.788 287.455L616.788 416.55M691.265 420.412L691.265 506.476L654.854 474.478L616.788 506.476L616.788 420.412"
            stroke="#75DCFF" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem9" d="M675.268 402.206L690.494 416.771L705.721 402.206" stroke="#75DCFF" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem35" d="M583.688 485.621L598.252 470.394L583.688 455.168" stroke="#F1A73B" stroke-opacity="0.2"
            stroke-width="2"/>
      <path ref="elem15"
            d="M490.001 382.898C490.001 386.409 488.526 389.595 486.123 391.914C483.709 394.243 480.363 395.69 476.657 395.69C472.692 395.69 469.138 394.033 466.698 391.411C464.589 389.145 463.313 386.163 463.313 382.898C463.313 379.37 464.802 376.171 467.224 373.85C469.636 371.539 472.968 370.105 476.657 370.105C480.087 370.105 483.208 371.345 485.568 373.375C488.297 375.724 490.001 379.124 490.001 382.898Z"
            stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <path ref="elem16" fill-rule="evenodd" clip-rule="evenodd"
            d="M466.725 375.324L468.531 373.518L476.655 381.642L484.779 373.518L486.585 375.324L478.461 383.449L486.585 391.573L484.779 393.379L476.655 385.255L468.531 393.379L466.725 391.573L474.849 383.449L466.725 375.324Z"
            fill="white" fill-opacity="0.5"/>
    </svg>

    <transition name="circles-fade">
      <div class="circles" v-if="showCircles">
        <OperationCircle v-for="(item, index) in circles" :number="item.number" :class="`circle-${index + 1}`"
                         :text="item.text"/>
      </div>
    </transition>
  </div>
</template>

<style lang="scss" scoped>

.circles-fade-enter-active,
.circles-fade-leave-active {
  transition: all 0.5s ease;
}

.circles-fade-enter-from,
.circles-fade-leave-to {
  opacity: 0;
}

.cont {
  position: relative;
}

.circle-1 {
  position: absolute;
  top: 75%;
  left: 34.2%;
}

.circle-2 {
  position: absolute;
  top: 75%;
  left: 40.7%;
}

.circle-3 {
  position: absolute;
  top: 75%;
  left: 20.7%;
}

.circle-4 {
  position: absolute;
  top: 55%;
  left: 38.7%;
}

.circle-5 {
  position: absolute;
  top: 44%;
  left: 27.7%;
}

.circle-6 {
  position: absolute;
  top: 75%;
  left: 66.7%;
}

.circle-7 {
  position: absolute;
  top: 56%;
  left: 88.7%;
}

.circle-8 {
  position: absolute;
  top: 87%;
  left: 6.7%;
}

.circle-9 {
  position: absolute;
  top: 11.5%;
  left: 88.2%;
}

.circle-10 {
  position: absolute;
  top: 20%;
  left: 51%;
}

.circle-11 {
  position: absolute;
  top: 22%;
  left: 20.7%;
}

.circle-12 {
  position: absolute;
  top: 30%;
  left: 97.7%;
}

.circle-13 {
  position: absolute;
  top: 94%;
  left: 36%;
}

.circle-14 {
  position: absolute;
  top: 29%;
  left: 56.7%;
}

.circle-15 {
  position: absolute;
  top: 87%;
  left: 53.7%;
}

.circle-16 {
  position: absolute;
  top: 87%;
  left: 53.7%;
}
</style>