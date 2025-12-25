<script setup>
//stores for control main slider
import {useControlStore} from "@/stores/slide-control.js";
import {usePointsStore} from "@/stores/slide-points.js";
import Divider from "@/components/UI/Divider.vue";
import {onBeforeUnmount, onMounted, ref} from "vue";
import ActivityItem from "@/components/activity/ActivityItem.vue";
import ButtonBlock from "@/components/UI/ButtonBlock.vue";
import {usePageStore} from "@/stores/page.js";
import VideoModal from "@/components/VideoModal.vue";
import anime from "animejs";
import {useSpeakerSound} from "@/composables/useSpeakerSound.js";
import {useSoundControl} from "@/stores/sound-control.js";
import {useHead} from "@vueuse/head";

//meta
useHead({
  title: 'Направления деятельности ГТЭнерго',
  meta: [
    {
      name: 'description',
      content: 'Строительство и управлению собственным генерирующим источником энергии.' +
        'Реализация электрической энергии на оптовом (ОРЭМ) и розничном рынке электроэнергии и мощности (РРЭМ).' +
        'Сервисное обслуживание и ремонт оборудования газотурбинных станций и тепловых сетей на базе трех собственных региональных сервисных центров. Эксплуатация и управление газотурбинными станциями с производством электрической энергии в конденсационном режиме и комбинированной выработки электроэнергии и тепла в режиме когенерации.',
    },
  ],
});

const {points} = usePointsStore();
points.activeIndex = 2;

const controlStore = useControlStore();
controlStore.activeSlide = 3;
controlStore.nextPageLink = '/map';
controlStore.prevPageLink = '/service';
const pageStore = usePageStore();
pageStore.isFirstVisit = false;


const activities = ref([
  {
    img: 'activity-icons/1.svg',
    title: 'Комплексная услуга энергоснабжения',
    text: 'На рынке распределенной генерации АО «ГТ Энерго» сформировала Новый энергетический стандарт для Заказчика' +
      ' - качественно иной подход к строительству и управлению собственным генерирующим источником энергии с максимальной' +
      ' прибыльностью и независимостью.',
  },
  {
    img: 'activity-icons/2.svg',
    title: 'Сбыт',
    text: 'Реализация электрической энергии на оптовом (ОРЭМ) и розничном рынке электроэнергии и мощности (РРЭМ), отпуск тепловой энергии потребителям, в том числе населению.',
  },
  {
    img: 'activity-icons/3.svg',
    title: 'сервис и ремонт',
    text: 'Сервисное обслуживание и ремонт оборудования газотурбинных станций и тепловых сетей на базе трех собственных региональных сервисных центров.',
  },
  {
    img: 'activity-icons/4.svg',
    title: 'генерация',
    text: 'Эксплуатация и управление газотурбинными станциями с производством электрической энергии в конденсационном режиме и комбинированной выработки электроэнергии и тепла в режиме когенерации.',
  },
  {
    img: 'activity-icons/5.svg',
    title: 'инжиниринг',
    text: 'Проектирование, энергоаудит, разработка технический решений,строительство и реконструкцииэнергообъектов на базе двух инжиниринговых центров.',
  },
])

const showVideoModal = ref(false);

const windowWidth = ref(window.innerWidth);
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

// refs for animate
const titleBlock = ref('');
const activityItems = ref([]);

const animateBlocks = () => {
  anime({
    targets: titleBlock.value,
    translateY: [-50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeInOutQuad',
  });
  activityItems.value.forEach((elem, index) => {
    anime({
      targets: activityItems.value[index],
      translateY: [-50, 0],
      opacity: [0, 1],
      duration: 800,
      easing: 'easeInOutQuad',
      delay: 800 * index + 1, // Задержка перед началом анимации текстового блока
    });
  });
};

const soundStore = useSoundControl();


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
      <span class="yellow">направления</span>
      деятельности АО «ГТ Энерго»
    </h1>
    <Divider width="1545px"/>
    <div class="flex">
      <div ref="activityItems" v-for="activity in activities" class="activity">
        <ActivityItem :img="activity.img" :title="activity.title" :text="activity.text"/>
      </div>
      <div class="last-item">
        <router-link to="/map" class="last-item__title">
          <span><span class="yellow">карта объектов</span> генерации АО «ГТ Энерго»</span>
          <img src="/link-arrow-right.svg" alt="">
        </router-link>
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
    <transition name="fade">
      <VideoModal
        video-link="https://kinescope.io/embed/ura6WaGiX12MeTAviHeR8C?autoplay&fullscreen&background=false&preload=true&t=0"
        v-if="showVideoModal" @close="showVideoModal = false"/>
    </transition>
  </div>
</template>

<style scoped lang="scss">
.flex {
  margin-top: 60px;
  display: flex;
  row-gap: 45px;
  flex-wrap: wrap;
  column-gap: 40px;
}

.activity {
  flex: 0 1 calc(50% - 20px);
}

.last-item {
  &__title {
    display: flex;
    align-items: center;
    font-size: 18px;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    color: white;
    text-decoration: none;

    img {
      flex-shrink: 0;
      position: relative;
      width: 29px;
      bottom: -15px;
    }
  }
}

.link {
  display: flex;
  align-items: center;
  column-gap: 12px;
}

.button {
  margin-top: 50px;
}

@media (max-width: 768px) {
  .flex {
    flex-direction: column;
    row-gap: 50px;
  }
  .last-item__title {
    max-width: 280px;

    img {
      bottom: -30px;
    }
  }
}
</style>