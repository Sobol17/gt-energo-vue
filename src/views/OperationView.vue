<script setup>
import Divider from "@/components/UI/Divider.vue";
import {usePointsStore} from "@/stores/slide-points.js";
import {useControlStore} from "@/stores/slide-control.js";
import OperationItem from "@/components/operation/OperationItem.vue";
import {onBeforeUnmount, onMounted, ref} from "vue";
import OperationImg from "@/components/operation/OperationImg.vue";
import anime from "animejs";
import {usePageStore} from "@/stores/page.js";
import ButtonBlock from "@/components/UI/ButtonBlock.vue";
import {useHead} from "@vueuse/head";

//meta
useHead({
  title: 'Принцип работы газотурбинной станции ГТЭнерго',
  meta: [
    {
      name: 'description',
      content: 'Принцип работы газотурбинной станции ГТЭнерго, анимационная схема.',
    },
  ],
});

const {points} = usePointsStore();
points.activeIndex = 5;

const controlStore = useControlStore();
controlStore.activeSlide = 6;
controlStore.nextPageLink = '/gt-009gt';
controlStore.prevPageLink = '/stations';

const pageStore = usePageStore();
pageStore.isFirstVisit = false;

const operations = ref([
  {
    img: '/operation-icons/1.svg',
    text: 'Воздух'
  },
  {
    img: '/operation-icons/2.svg',
    text: 'Продукты сгорания'
  },
  {
    img: '/operation-icons/3.svg',
    text: 'Топливный газ'
  },
  {
    img: '/operation-icons/4.svg',
    text: 'Обратная сетевая вода'
  },
  {
    img: '/operation-icons/5.svg',
    text: 'Прямая сетевая вода'
  },
  {
    img: '/operation-icons/6.svg',
    text: 'Холодная вода'
  },
  {
    img: '/operation-icons/7.svg',
    text: 'Запорная арматура'
  },
  {
    img: '/operation-icons/8.svg',
    text: 'Регулирующая арматура'
  },
]);

const width = ref(100);

const zoomIn = () => {
  width.value <= 150 ? width.value += 150 : null;
};

const zoomOut = () => {
  width.value !== 100 ? width.value -= 150 : null;
}

const childComponentRef = ref('');

const clickAnimate = () => {
  if (childComponentRef.value) {
    childComponentRef.value.animateElements();
  }
};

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
  <div class="custom-container">
    <h1 class="title">
      <span class="yellow">принцип </span>
      работы
    </h1>
    <Divider width="682px"/>

    <div class="flex">
      <div class="left-side">
        <div class="operation-container" :class="{mobile: windowWidth <= 900}">
          <button v-if="width <= 100" class="zoom-btn" @click="zoomIn">
            <img class="zoom" src="/map-icons/zoom-in.svg" alt="">
          </button>
          <button v-else class="zoom-btn" @click="zoomOut">
            <img class="zoom zoom-out" src="/map-icons/zoom-out.svg" alt="">
          </button>
          <img v-if="width > 100" class="touch" src="/map-icons/touch.svg" alt="">
          <img v-if="windowWidth <= 900" id="logo-mob"  class="operation-img" src="/operation1.svg" :style="{ width: `${width}%` }"  alt="">
          <OperationImg ref="childComponentRef" v-else :style="{ width: `${width}%` }" />
        </div>
      </div>
      <div class="right-side">
        <OperationItem
          v-for="operation in operations"
          :img="operation.img"
          :text="operation.text"
        />
        <ol class="legend-list" v-if="windowWidth <= 900">
          <li>Компрессор</li>
          <li>Турбина</li>
          <li>Турбогенератор</li>
          <li>Камера сгорания</li>
          <li>Комплексное воздухо-
            очистительное устройство (КВОУ)</li>
          <li>Рекуперативный
            воздухоподогреватель (РВП)</li>
          <li>Котёл-утилизатор водогрейный (КУВ)</li>
          <li>Распределительное устройство</li>
          <li>Насосы сетевой воды</li>
          <li>Водоподготовительная установка
            (ВПУ)
          </li>
          <li>Сетевые теплообменники</li>
          <li>Дымовая труба</li>
          <li>Трансформатор собственных нужд</li>
          <li>Воздухораспределительный
            клапан</li>
          <li>Газораспределительная станция</li>
          <li>Распределительное устройство
            собственных нужд</li>
        </ol>
        <button-block @click="clickAnimate" class="btn-start">
          Посмотреть анимацию схемы
        </button-block>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.legend-list {
  margin-top: 40px;
  list-style: numeric;
  margin-left: 20px;
  font-size: 16px;
  display: flex;
  flex-direction: column;
  row-gap: 8px;
  li {
    letter-spacing: 1.6px;
    font-family: Manrope;
  }
}
.flex {
  display: flex;
  flex-wrap: wrap;
  margin-top: 40px;
  column-gap: 100px;
  row-gap: 60px;
}
.operation-container {
  button {
    border: 0;
    padding: 0;
    margin: 0;
    background: transparent;
  }
  max-width: 100%;
  position: relative;
  &.mobile {
    overflow: auto;
  }
}

.btn-start {
  margin-top: 60px;
}

.operation-img {
  transition: width 0.3s ease;
  width: 100%;
  height: auto;
}

.zoom {
  position: absolute;
  z-index: 1;
  top: 20px;
  left: 0;
  width: 49px !important;
  height: 49px !important;
  &-btn {
    display: none;
  }
}

.touch {
  position: absolute;
  z-index: 1;
  top: 20px;
  right: 20px;
}

@media (max-width: 768px) {
  .operation-img {
    padding-top: 100px;
  }
  .zoom-btn {
    display: block;
  }
}
</style>