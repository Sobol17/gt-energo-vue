<script setup>
import Divider from "@/components/UI/Divider.vue";
import {onBeforeUnmount, onMounted, ref, computed, watch, onBeforeMount} from "vue";
import {usePointsStore} from "@/stores/slide-points.js";
import {useControlStore} from "@/stores/slide-control.js";
import {useVideoStore} from "@/stores/video.js";
import ButtonBlock from "@/components/UI/ButtonBlock.vue";
import {usePageStore} from "@/stores/page.js";
import anime from "animejs";

const videoParts = ref([
  {
    text: '1',
    timecode: '0',
    isActive: true,
  },
  {
    text: '2',
    timecode: '5',
    isActive: false,
  },
  {
    text: '3',
    timecode: '10',
    isActive: false,
  },
  {
    text: '4',
    timecode: '15',
    isActive: false,
  },
]);

// работа с видео
const videoStore = useVideoStore();
const isVideoEnd = ref(false);
const videoRef = computed(() => videoStore.videoRef);

if (videoRef.value) {
  videoRef.value.addEventListener('timeupdate', () => {
    if (videoRef.value.currentTime >= 15) {
      setActivePart(3);
    } else if (videoRef.value.currentTime >= 10) {
      setActivePart(2);
    } else if (videoRef.value.currentTime >= 5) {
      setActivePart(1);
    }
  });
}

if (videoRef.value) {
  videoRef.value.addEventListener('ended', () => {
    isVideoEnd.value = true;
  });
}

const setActivePart = (i) => {
  videoParts.value.forEach((element, index) => {
    element.isActive = (index === i);
  });
}

//stores for control main slider update
const {points} = usePointsStore();
points.activeIndex = 0;

const controlStore = useControlStore();
controlStore.activeSlide = 1;
controlStore.nextPageLink = '/service';

const stations = ref([
  {
    name: 'ГT-009GT',
    img: 'monoblocks/GT_Glass_alpha.png',
  },
  {
    name: 'ГT-009GT',
    img: 'monoblocks/GTH_Glass_alpha.png',
  },
  {
    name: 'ГT-009GT',
    img: 'monoblocks/GT_Arctic_Glass_alpha.png',
  }
]);

const imageBlock = ref('');
const textBlock = ref('');

const animateBlocks = () => {
  anime({
    targets: imageBlock.value,
    translateY: [-50, 0],
    opacity: [0, 1],
    duration: 1000,
    easing: 'easeInOutQuad',
  });
  anime({
    targets: textBlock.value,
    translateY: [-50, 0],
    opacity: [0, 1],
    duration: 1000,
    easing: 'easeInOutQuad',
    delay: 1000, // Задержка перед началом анимации текстового блока
  });
};

const windowWidth = ref(window.innerWidth);
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

const pageStore = usePageStore();
const startVideo = ref(false);

onMounted(() => {
  window.addEventListener('resize', handleResize);
  animateBlocks();
  pageStore.isFirstVisit === false ? setActivePart(3) : null;
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});

</script>

<template>
  <transition name="slide-fade">
    <div v-if="!startVideo" class="custom-container">
      <h1 class="title"><span class="yellow">эволюция</span> решений АО «ГТ Энерго»</h1>
      <Divider width="1260px"/>
      <div class="subtitle">
        Газотурбинные станции
        <span class="video-control">
        <span
          class="video-control-part"
          :class="{active: part.isActive}"
          v-for="(part, index) in videoParts"
        >
          {{ part.text }}
        </span>
        <span class="video-control-text">поколений</span>
      </span>
      </div>

      <transition name="slide-fade">
        <div v-if="isVideoEnd || !pageStore.isFirstVisit || videoStore.isVideoEnd">
          <div ref="imageBlock" v-if="windowWidth >= 768" class="names">
            <router-link class="names-link" to="/gt-009gt">
              <h3>ГT-009GT</h3>
              <img class="names-link-img" src="/monoblocks/GT_Glass_alpha.png" alt="">
            </router-link>
            <router-link class="names-link" to="/gt-009gth">
              <h3>ГT-009GTH</h3>
              <img class="names-link-img img-second" src="/monoblocks/GTH_Glass_alpha.png" alt="">
            </router-link>
            <router-link class="names-link img-third" to="/gt-009gt-arctic">
              <h3>ГT-009GT АРКТИКА</h3>
              <img class="names-link-img" src="/monoblocks/GT_Arctic_Glass_alpha.png" alt="">
            </router-link>
          </div>
          <div ref="imageBlock" v-if="windowWidth <= 768" class="stations">
            <div class="station-main" v-for="item in stations">
              <div class="station-main-name">{{ item.name }}</div>
              <img class="station-main-img" :src="item.img" alt="">
            </div>
          </div>
          <div ref="textBlock" class="content">
            <h2 class="content-title">Новый энергетический <span class="yellow">стандарт</span></h2>
            <div class="content-flex">
              <p class="content-text">«ГТ Энерго» предлагает комплексные решения по строительству объекта генерации «под
                ключ»,
                в том числе за счет собственного финансирования с последующим предоставлением
                <router-link to="/service" class="yellow content-link"> услуги долгосрочного «энергоснабжения» потребителей</router-link></p>
<!--              <ButtonBlock @click="() => {-->
<!--                pageStore.isFirstVisit = true-->
<!--                videoStore.isVideoEnd = false-->
<!--                startVideo = true-->
<!--              }" class="button">-->
<!--                <div class="link">-->
<!--                  <span>Смотреть видео</span>-->
<!--                  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="16" viewBox="0 0 10 16" fill="none">-->
<!--                    <path d="M0.913761 1.28364L8.76314 7.70586L0.913761 14.1281L0.913761 1.28364Z" stroke="white"/>-->
<!--                  </svg>-->
<!--                </div>-->
<!--              </ButtonBlock>-->
            </div>
          </div>
        </div>
      </transition>
    </div>
  </transition>
</template>

<style lang="scss" scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 3s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
}

.subtitle {
  padding-top: 20px;
  font-size: 23px;
  font-weight: 400;
  letter-spacing: 1.15px;
  display: flex;
  align-items: center;
  column-gap: 6px;
}

.button {
  margin-right: 50px;
}

.video-control {
  display: flex;
  align-items: center;
}

.video-control-part {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  transition: all .14s ease;

  &.active {
    background: radial-gradient(50% 50% at 50% 50%, rgba(241, 167, 59, 0.50) 0%, rgba(241, 167, 59, 0.00) 100%);
    border: 1px solid $text-yellow;
    color: $text-yellow;
  }
}

.video-control-text {
  margin-left: 6px;
}

.link {
  display: flex;
  align-items: center;
  column-gap: 12px;
}

.content {
  &-link {
    text-decoration: none;
    border-bottom: 1px solid $text-yellow;
  }
  &-flex {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }

  &-title {
    font-size: 28px;
    line-height: normal;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding-bottom: 24px;
  }

  &-text {
    font-family: 'Manrope', serif;
    font-size: 20px;
    font-weight: 400;
    line-height: 36px;
    letter-spacing: 2.3px;
    max-width: 1130px;
  }
}

.stations {
  margin-top: 60px;
  margin-bottom: 60px;
}

.station-main {
  &-name {
    color: #fff;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    letter-spacing: 0.9px;
  }

  &-img {
    max-width: 100%;
  }
}

.names {
  margin-top: 40px;
  display: flex;
  justify-content: space-around;

  &-link {
    flex: 1 0 0%;
    text-align: center;
    color: white;
    text-decoration: none;

    &:hover {
      h3 {
        color: $text-yellow;
      }
      .names-link-img {
        background: radial-gradient(50% 50% at 50% 50%, rgba(241, 167, 59, 0.30) 0%, rgba(241, 167, 59, 0.00) 100%);
      }
    }

    h3 {
      text-align: left;
      color: #FFF;
      font-size: 27px;
      letter-spacing: 1.35px;
    }

    &-img {
      max-width: 100%;
    }
  }
}

@media (max-width: 1200px) {
  .subtitle {
    font-size: 18px;
    display: block;
  }
  .content {
    margin-top: 20px;
  }
}

@media (max-width: 900px) {
  .subtitle {
    font-size: 18px;
    display: block;
  }
}

@media (max-width: 768px) {
  .station-main {
    margin-top: 20px;

    &:first-child {
      margin-top: 0;
    }

    &-name {
      padding-left: 20px;
    }
  }
  .video-control {
    margin-top: 10px;

    &-part {
      width: 32px;
      height: 32px;
    }
  }
  .content-title {
    font-size: 18px;
    letter-spacing: 0.9px;
    padding-bottom: 30px;
  }
  .content-text {
    font-family: Manrope;
    font-size: 15px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 1.5px;
  }
}

//big screens
@media (min-width: 1920px) {
  .title {
    font-size: 2.6vw;
  }
  .content {
    &-title {
      font-size: 1.8vw;
    }
    &-text {
      font-size: 1.2vw;
      line-height: 1.5;
    }
  }
}
</style>
