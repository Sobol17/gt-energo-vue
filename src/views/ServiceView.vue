<script setup>
import {usePointsStore} from "@/stores/slide-points.js";
import {useControlStore} from "@/stores/slide-control.js";
import {computed, onBeforeUnmount, onMounted, ref} from "vue";
import Divider from "@/components/UI/Divider.vue";
import ButtonBlock from "@/components/UI/ButtonBlock.vue";
import StationItem from "@/components/service/StationItem.vue";
import StationTopLeftLine from "@/components/icons/activity-lines/ActivityTopLeftLine.vue";
import StationTopRightLine from "@/components/icons/activity-lines/ActivityTopRightLine.vue";
import StationBottomLeftLine from "@/components/icons/activity-lines/ActivityBottomLeftLine.vue";
import StationBottomRightLine from "@/components/icons/activity-lines/ActivityBottomRightLine.vue";
import {usePageStore} from "@/stores/page.js";
import VideoModal from "@/components/VideoModal.vue";
import anime from "animejs";
import {useSpeakerSound} from "@/composables/useSpeakerSound.js";
import {useSoundControl} from "@/stores/sound-control.js";
import {useHead} from "@vueuse/head";

//meta
useHead({
  title: 'Комплексная услуга электроснабжения',
  meta: [
    {
      name: 'description',
      content: 'Комплексная услуга электроснабжения - качественно иной подход к строительству и управлению собственным генерирующим источником энергии с максимальной прибыльностью и независимостью.',
    },
  ],
});

const {points} = usePointsStore();
points.activeIndex = 1;

const controlStore = useControlStore();
controlStore.activeSlide = 2;
controlStore.nextPageLink = '/activity';
controlStore.prevPageLink = '/';

const windowWidth = ref(window.innerWidth);
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

const pageStore = usePageStore();
pageStore.isFirstVisit = false;

const showVideoModal = ref(false);

// refs for animate
const titleBlock = ref('');
const textBlock = ref('');
const schemaBlock = ref('');

const soundStore = useSoundControl();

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
    translateY: [-50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800, // Задержка перед началом анимации текстового блока
  });
  anime({
    targets: schemaBlock.value,
    translateX: [-50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 1600, // Задержка перед началом анимации текстового блока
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
    <h1 ref="titleBlock" class="title">комплексная
      <span v-if="windowWidth >= 480" class="yellow">услуга электроснабжения</span>
      <span v-else class="yellow">услуга электро- <br>снабжения</span>
    </h1>
    <Divider width="1462px"/>
    <div ref="textBlock" class="flex">
      <div class="column">
        <p>На рынке распределенной генерации АО «ГТ Энерго» сформировала Новый энергетический стандарт для Заказчика -
          качественно иной подход
          к строительству и управлению собственным генерирующим источником энергии
          с максимальной прибыльностью и независимостью.
        </p>
        <p>
          ГТ Энерго не занимается отдельной поставкой газотурбинного оборудования,
          а предлагает комплексные решения по строительству объекта генерации
          «под ключ», в том числе за счет собственного финансирования с последующим предоставлением услуги долгосрочного
          «энергоснабжения» потребителей.
        </p>
      </div>
      <div class="column">
        <h2 class="subtitle yellow">
          условия сотрудничества
        </h2>
        <ul class="list">
          <li>Долгосрочный контракт 20 лет</li>
          <li>Гарантированный объем потребления энергоресурсов</li>
          <li>Природный / попутный газ</li>
          <li>Режим работы: автономный / параллельный (с энергосистемой)</li>
        </ul>
        <ButtonBlock @click="() => {
          showVideoModal = true;
          if(soundStore.isPlaying) {
            soundStore.toggleSound()
          }
        }" class="button">
          <div class="link">
            <span>видеопрезентация</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="16" viewBox="0 0 10 16" fill="none">
              <path d="M0.913761 1.28364L8.76314 7.70586L0.913761 14.1281L0.913761 1.28364Z" stroke="white"/>
            </svg>
          </div>
        </ButtonBlock>
      </div>
    </div>
    <div ref="schemaBlock" class="schema">
      <div class="schema-left">
        <div class="station-block">
          <img class="logo" src="/logo.png" alt="">
          <StationTopLeftLine class="top-left-line"/>
          <StationTopRightLine class="top-right-line"/>
          <StationBottomLeftLine class="bottom-left-line"/>
          <StationBottomRightLine class="bottom-right-line"/>
          <div class="station-block-top">
            <StationItem title="Инвестиции" icon="bottom">
              <img class="station-block-icon" src="/service-icons/1.svg" alt="">
            </StationItem>
            <StationItem title="ПИР" icon="bottom">
              <img class="station-block-icon" src="/service-icons/2.svg" alt="">
            </StationItem>
            <StationItem title="СМР" icon="bottom">
              <img class="station-block-icon" src="/service-icons/3.svg" alt="">
            </StationItem>
            <StationItem title="ПНР" icon="bottom">
              <img class="station-block-icon" src="/service-icons/4.svg" alt="">
            </StationItem>
          </div>
          <div class="station-block-center">
            газотурбинная станция
          </div>
          <div class="station-block-bottom">
            <StationItem title="ПНР" icon="top">
              <img class="station-block-icon" src="/service-icons/5.svg" alt="">
            </StationItem>
            <StationItem title="ПНР" icon="top">
              <img class="station-block-icon" src="/service-icons/6.svg" alt="">
            </StationItem>
            <StationItem title="ПНР" icon="top">
              <img class="station-block-icon" src="/service-icons/7.svg" alt="">
            </StationItem>
          </div>
        </div>
      </div>
      <div class="schema-center">
        <svg class="schema-center__arrow-vertical" xmlns="http://www.w3.org/2000/svg" width="9" height="67" viewBox="0 0 9 67" fill="none">
          <path d="M4.60352 0.503418L4.6035 65.7149" stroke="#F1A73B"/>
          <path d="M0.355315 62.3352L4.27043 66.0801L8.18555 62.3352" stroke="#F1A73B"/>
        </svg>
       <div class="schema-center__text"> <span class="yellow">Электроснабжение:</span> электрическая и тепловая энергия</div>
        <svg class="schema-center__arrow-vertical" xmlns="http://www.w3.org/2000/svg" width="9" height="67" viewBox="0 0 9 67" fill="none">
          <path d="M4.60352 0.503418L4.6035 65.7149" stroke="#F1A73B"/>
          <path d="M0.355315 62.3352L4.27043 66.0801L8.18555 62.3352" stroke="#F1A73B"/>
        </svg>
        <svg class="schema-center__arrow" xmlns="http://www.w3.org/2000/svg" width="190" height="17" viewBox="0 0 190 17" fill="none">
          <line x1="0.347656" y1="8.56494" x2="188.309" y2="8.56496" stroke="#F1A73B"/>
          <path d="M181.377 16.3056L188.656 8.69552L181.377 1.08545" stroke="#F1A73B"/>
        </svg>
      </div>
      <div class="schema-right">
        <StationTopLeftLine class="top-left-line"/>
        <StationTopRightLine class="top-right-line"/>
        <StationBottomLeftLine class="bottom-left-line"/>
        <StationBottomRightLine class="bottom-right-line"/>
        <div class="schema-right__title">
          партнер
        </div>
        <div class="schema-right__subtitle">Выгоды</div>
        <img src="/service-icons/8.svg" alt="">
        <div class="schema-right__center">
          потребитель
        </div>
        <img src="/service-icons/9.svg" alt="">
        <div class="schema-right__subtitle">Благоприятные условия для развития основного бизнеса</div>
      </div>
    </div>
    <transition name="fade">
      <VideoModal video-link="https://kinescope.io/embed/ura6WaGiX12MeTAviHeR8C?background=false&preload=true&t=0" v-if="showVideoModal" @close="showVideoModal = false" />
    </transition>
  </div>
</template>

<style scoped lang="scss">
.subtitle {
  font-size: 23px;
  letter-spacing: 2.3px;
  text-transform: uppercase;
}

.flex {
  margin-top: 42px;
  display: flex;
  justify-content: space-between;
  column-gap: 160px;
}

.column {
  flex: 1 0 0%;

  p {
    font-size: 16px;
    letter-spacing: 1.6px;
    font-family: 'Manrope', serif;

    &:first-child {
      padding-bottom: 20px;
    }
  }
}

.list {
  font-size: 16px;
  letter-spacing: 1.6px;
  font-family: 'Manrope', serif;
  margin-top: 15px;
  list-style: disc;
  padding-left: 20px;
}

.link {
  display: flex;
  align-items: center;
  column-gap: 12px;
}

.button {
  margin-top: 40px;
}

.schema {
  margin-top: 32px;
  display: flex;
  column-gap: 50px;
  align-items: center;
  &-center {
    max-width: 210px;
    &__text {
      color: #FFF;
      font-family: Manrope;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      letter-spacing: 1.6px;
      text-align: center;
    }
    &__arrow {
      padding-left: 7px;
    }
  }
  &-right {
    max-width: 360px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16px;
    position: relative;
    background: linear-gradient(237deg, rgba(241, 167, 59, 0.30) -6.48%, rgba(241, 167, 59, 0.00) 28.88%), linear-gradient(71deg, rgba(241, 167, 59, 0.30) 0%, rgba(241, 167, 59, 0.00) 33.46%);
    &__title {
      font-size: 18px;
      letter-spacing: 1.8px;
      text-transform: uppercase;
      padding-bottom: 25px;
    }

    &__subtitle {
      text-align: center;
      font-family: 'Manrope', serif;
      font-size: 16px;
      letter-spacing: 1.6px;
      padding: 4px 0px;
    }

    &__center {
      margin: 18px 0px;
      color: #F1A73B;
      text-align: center;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      letter-spacing: 1.6px;
      text-transform: uppercase;
      padding: 8px 25px;
      border: 1px dashed #fff;
      max-width: 230px;
      background: linear-gradient(274deg, rgba(241, 167, 59, 0.20) 2.22%, rgba(241, 167, 59, 0.00) 60.18%), linear-gradient(107deg, rgba(241, 167, 59, 0.20) -56.69%, rgba(241, 167, 59, 0.00) 61.54%);
    }
  }
}

.station-block {
  max-width: 650px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 65px;
  position: relative;
  background: linear-gradient(237deg, rgba(241, 167, 59, 0.30) -6.48%, rgba(241, 167, 59, 0.00) 28.88%), linear-gradient(71deg, rgba(241, 167, 59, 0.30) 0%, rgba(241, 167, 59, 0.00) 33.46%);
}

.station-block-icon {
  max-width: 100%;
}

.station-block-top {
  margin-top: 20px;
  display: flex;
  max-width: 460px;
  column-gap: 50px;
  justify-content: space-between;
}

.station-block-bottom {
  display: flex;
  max-width: 460px;
  column-gap: 50px;
  justify-content: space-between;
}

.station-block-center {
  margin: 10px 0px;
  color: #F1A73B;
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  padding: 8px 65px;
  border: 1px dashed #fff;
  max-width: 460px;
  background: linear-gradient(274deg, rgba(241, 167, 59, 0.20) 2.22%, rgba(241, 167, 59, 0.00) 60.18%), linear-gradient(107deg, rgba(241, 167, 59, 0.20) -56.69%, rgba(241, 167, 59, 0.00) 61.54%);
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

.schema-center__arrow-vertical {
  display: none;
}

@media (max-width: 1200px) {
  .schema {
    flex-direction: column;
    row-gap: 20px;
    &-center {
      display: flex;
      column-gap: 15px;
      &__arrow-vertical {
        display: block;
        flex-shrink: 0;
      }
      &__arrow {
        display: none;
      }
    }
  }

  .flex {
    column-gap: 30px;
  }

  .station-block {
    padding: 18px 35px;
    &-top {
      column-gap: 0px;
      width: 100%;
    }
    &-center {
      padding: 8px 0px;
      width: 100%;
    }
    &-bottom {
      column-gap: 0px;
      width: 100%;
    }
  }
}

@media (max-width: 768px) {
  .schema-center__arrow-vertical {
    display: block;;
  }
  .flex {
    flex-direction: column;
    row-gap: 50px;
  }
  .schema-center {
    max-width: 250px;
  }
  .station-block {
    padding: 10px;
  }
  .schema-left {
    width: 100%;
    max-width: 100%;
  }
  .schema-right {
    max-width: 100%;
    &__center {
      max-width: 100%;
    }
  }
}

//big screens
@media (min-width: 1940px) {
  .column {
    p {
      font-size: 1vw;
    }
  }
  .subtitle {
    font-size: 1.8vw;
  }
  .list {
    font-size: 1vw;
  }
  .schema-center {
    max-width: 270px;
    text-align: center;
    &__text {
      font-size: 1vw;
    }
  }

}

</style>