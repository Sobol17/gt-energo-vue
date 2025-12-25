<script setup>
import LineBottom from "@/components/icons/layout-lines/LineBottom.vue";
import LineFloat from "@/components/icons/layout-lines/LineFloat.vue";
import LineLeft from "@/components/icons/layout-lines/LineLeft.vue";
import LineRight from "@/components/icons/layout-lines/LineRight.vue";
import LineTop from "@/components/icons/layout-lines/LineTop.vue";
import Header from "@/components/header/Header.vue";
import Footer from "@/components/footer/Footer.vue";
import IconSound from "@/components/icons/controls/IconSound.vue";
import IconSpeaker from "@/components/icons/controls/IconSpeaker.vue";
import {onBeforeUnmount, onMounted, ref, watch, computed, reactive} from "vue";
import IconMail from "@/components/icons/IconMail.vue";
import SliderPoints from "@/components/SliderPoints.vue";
import SliderControl from "@/components/SliderControl.vue";
import MobileLineLeft from "@/components/icons/mobile-layout-lines/MobileLineLeft.vue";
import MobileLineRight from "@/components/icons/mobile-layout-lines/MobileLineRight.vue";
import MobileLineTop from "@/components/icons/mobile-layout-lines/MobileLineTop.vue";
import {useRouter} from "vue-router";
import {useVideoStore} from "@/stores/video.js";
import {useSpeakerSound} from "@/composables/useSpeakerSound.js";
import {usePageStore} from "@/stores/page.js";
import Notification from "@/components/Notification.vue";
import {useSoundControl} from "@/stores/sound-control.js";
import {useHead} from "@vueuse/head";

//meta

const meta = reactive({
  title: 'ГТЭнерго - Газотурбинные станции',
  description: 'АО «ГТ Энерго» - генерирующая компания, осуществляющая полный комплекс услуг по строительству и управлению газотурбинными станциями с последующей продажей тепловой и электрической энергии.',
});

useHead({
  title: computed(() => meta.title),
  meta: [
    {
      name: 'description',
      content: computed(() => meta.description),
    },
  ],
});

const isSpeakerActive = ref(false);
const isSoundActive = ref(false);

const windowWidth = ref(window.innerWidth);
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

const router = useRouter();
const backgroundStyle = ref('');

watch(
  () => router.currentRoute.value,
  () => {
    switch (router.currentRoute.value.path) {
      case '/':
        if (videoStore.isVideoEnd) {
          backgroundStyle.value = 'linear-gradient(0deg, #0B1020 0%, #0B1020 100%), lightgray 0px -65.048px / 100% 113.651% no-repeat';
        } else {
          backgroundStyle.value = 'linear-gradient(0deg, #0B1020 0%, #0B1020 100%), lightgray 0px -65.048px / 100% 113.651% no-repeat';
        }
        break;
      case '/service':
        backgroundStyle.value = 'url("bg-service.png") no-repeat center 250px';
        break;
      case '/activity':
        backgroundStyle.value = 'url("bg-activity.png") 50% / cover no-repeat';
        break;
      // case '/map':
      //   if (windowWidth.value >= 900) {
      //     backgroundStyle.value = 'url("/map1.png") no-repeat';
      //   }
      //   break;
      default:
        backgroundStyle.value = 'radial-gradient(146.22% 68.22% at 67.34% 51.95%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(96.79% 32.78% at 29.09% 70.11%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(181.45% 136.47% at 48.92% 20.37%, #051856 0%, #000 100%) 100%/100% no-repeat';
    }
  }
);

const videoPlayer = ref(null);
const videoStore = useVideoStore();
const videoRef = computed(() => videoStore.videoRef);
const toggleVideoSound = () => {
  isSoundActive.value = !isSoundActive.value;
  videoRef.value.muted = !videoRef.value.muted;
  videoRef.value.volume = 0.3;
};

const {toggleSound, isPlaying} = useSpeakerSound();
const soundStore = useSoundControl();
const soundHover = ref(false);
const pageStore = usePageStore();
const soundTip = ref(true);

onMounted(() => {
  window.addEventListener('resize', handleResize);
  if (videoPlayer.value) {
    videoStore.setVideoRef(videoPlayer.value)
    videoRef.value.addEventListener('ended', () => {
      videoStore.isVideoEnd = true;
    });
  }
  setTimeout(() => {
    soundTip.value = false;
  }, 5000)
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<template>
  <div class="layout" :style="{ background: backgroundStyle }">
    <transition name="fade">
      <div
        v-if="router.currentRoute.value.path === '/' && !videoStore.isVideoEnd && pageStore.isFirstVisit && windowWidth > 600"
        class="video">
        <video ref="videoPlayer" autoplay muted>
          <source src="https://kinescope.io/dpjsRhFP8vTTfLWY49WRVk/1080p" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      </div>
    </transition>
    <div v-if="windowWidth >= 768" class="desktop-lines">
      <LineBottom class="line-bottom"/>
      <LineLeft class="line-left"/>
      <LineRight class="line-right"/>
      <div class="layout-line-top">
        <LineTop/>
      </div>
    </div>
    <div v-else class="mobile-lines">
      <MobileLineTop class="mobile-line-top"/>
      <MobileLineLeft class="mobile-line-left"/>
      <MobileLineRight class="mobile-line-right"/>
    </div>
    <Header/>
    <div class="main">
      <SliderPoints
        v-if="(router.currentRoute.value.path !== '/' || router.currentRoute.value.path !== '/request') && videoStore.isVideoEnd || !pageStore.isFirstVisit"
        class="slider-points"/>
      <SliderControl
        v-if="(router.currentRoute.value.path !== '/' || router.currentRoute.value.path !== '/request') && videoStore.isVideoEnd || !pageStore.isFirstVisit"
        class="slider-control"/>
      <router-view v-slot="{Component}">
        <transition name="page-fade">
          <component :is="Component"/>
        </transition>
      </router-view>
      <div class="sound-controls" :class="{unset: router.currentRoute.value.path !== '/' || videoStore.isVideoEnd}">
        <IconMail v-if="windowWidth <= 768"/>
        <button v-if="!videoStore.isVideoEnd && router.currentRoute.value.path === '/' && pageStore.isFirstVisit" @click="() => {
          videoStore.isVideoEnd = true;
        }" class="sound mb-4">
          <svg class="sound-top" xmlns="http://www.w3.org/2000/svg" width="67" height="11" viewBox="0 0 67 11"
               fill="none">
            <path d="M1.0015 9.63575L13.03 0.999911L67.0039 0.99991" stroke="#FFF"/>
          </svg>
          <svg class="sound-right" xmlns="http://www.w3.org/2000/svg" width="11" height="46" viewBox="0 0 11 46"
               fill="none">
            <path d="M1.1289 1.01245L9.76474 13.0409L9.76474 45.4253" stroke="#FFF"/>
          </svg>
          <svg class="sound-bottom" xmlns="http://www.w3.org/2000/svg" width="46" height="11" viewBox="0 0 46 11"
               fill="none">
            <path d="M1.2649 0.955564L13.2934 9.5914L45.6777 9.5914" stroke="#FFF"/>
          </svg>
          <span>пропустить видео</span>
        </button>
        <button v-if="soundTip" @click="soundStore.toggleSound()" class="sound">
          <svg class="sound-top" xmlns="http://www.w3.org/2000/svg" width="67" height="11" viewBox="0 0 67 11"
               fill="none">
            <path d="M1.0015 9.63575L13.03 0.999911L67.0039 0.99991" stroke="#FFF"/>
          </svg>
          <svg class="sound-right" xmlns="http://www.w3.org/2000/svg" width="11" height="46" viewBox="0 0 11 46"
               fill="none">
            <path d="M1.1289 1.01245L9.76474 13.0409L9.76474 45.4253" stroke="#FFF"/>
          </svg>
          <svg class="sound-bottom" xmlns="http://www.w3.org/2000/svg" width="46" height="11" viewBox="0 0 46 11"
               fill="none">
            <path d="M1.2649 0.955564L13.2934 9.5914L45.6777 9.5914" stroke="#FFF"/>
          </svg>
          <span>{{ !isPlaying ? 'вкл. музыку' : 'выкл. музыку' }}</span>
        </button>
        <IconSound :hover="soundHover" @mouseenter="soundHover = true" @mouseleave="soundHover = false"
                   @click="soundStore.toggleSound()" :active="soundStore.isPlaying" class="sound-control"/>
      </div>
    </div>
    <Footer/>
    <Notification v-if="windowWidth <= 600"/>
  </div>
</template>

<style lang="scss">
@import "assets/fonts";
@import "assets/reset";

* {
  box-sizing: border-box;
}

body {
  background: radial-gradient(146.22% 68.22% at 67.34% 51.95%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(96.79% 32.78% at 29.09% 70.11%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(181.45% 136.47% at 48.92% 20.37%, #051856 0%, #000 100%) 100%/100% no-repeat;
  overflow-y: scroll;
  font-family: 'Benzin', serif;
  line-height: normal;
  font-weight: 400;
  margin: 0;
  padding: 0;
  color: #fff;

  &:has(.modal) {
    overflow-y: scroll;
  }
}

h1 {
  font-family: 'Benzin', serif;
  font-size: 38px;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.title {
  padding-top: 42px;
  margin-bottom: 15px;
}

.yellow {
  color: $text-yellow;
}

.router-link-active {
  color: $text-yellow !important;

  svg {
    path {
      fill: $text-yellow
    }
  }
}

.custom-container {
  max-width: 1690px;
  margin-left: auto;
  margin-right: 3%;
  padding: 0 30px;
}

.layout {
  position: relative;
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.main {
  flex-grow: 1;
  position: relative;
}

.footer, .header {
  flex-shrink: 0 !important;
}

#speaker-button {
  background-color: transparent;
  border: 0;
  padding: 0;
  margin: 0;
}

.video {
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 0;

  video {
    min-width: 100%;
    min-height: 100%;
    object-fit: cover;
    object-position: center;
  }
}

.sound-controls {
  padding-right: 12px;
  position: absolute;
  z-index: 1;
  display: flex;
  flex-direction: column;
  right: 0;
  bottom: 0px;
  text-align: right;
}

.sound-control {
  cursor: pointer;
}

.sound {
  color: #FFF;
  position: relative;
  background: linear-gradient(131deg, rgba(217, 217, 217, 0.25) -13.57%, rgba(217, 217, 217, 0.00) 39.59%), linear-gradient(309deg, rgba(217, 217, 217, 0.25) 0%, rgba(217, 217, 217, 0.00) 50.73%);
  border: 0;
  padding: 16px 24px;
  margin-right: 32px;
  cursor: pointer;
  font-size: 12px;

  &:hover {
    color: $text-yellow;
    background: linear-gradient(131deg, rgba(241, 167, 59, 0.15) -13.57%, rgba(241, 167, 59, 0.00) 39.59%), linear-gradient(309deg, rgba(241, 167, 59, 0.15) 0%, rgba(241, 167, 59, 0.00) 50.73%);

    svg {
      path {
        transition: all .2s ease;
        stroke: $text-yellow !important;
      }
    }
  }

  &-top {
    position: absolute;
    top: -4px;
    left: 0;
  }

  &-bottom {
    position: absolute;
    bottom: -4px;
    left: 0;
  }

  &-right {
    position: absolute;
    top: 0;
    right: 0;
  }

  span {
    font-size: 12px;
    letter-spacing: 1.2px;
    text-transform: uppercase;
  }
}

.line-float {
  position: absolute;
  left: 206px;
  top: 26px;
}

.line-bottom {
  position: absolute;
  bottom: 6px;
  left: 0;
}

.line-left {
  position: absolute;
  left: 8px;
  top: 66px;
  bottom: 0;
}

.line-right {
  position: absolute;
  right: 9px;
  top: 0;
  bottom: 0;
}

.layout-line-top {
  position: absolute;
  left: 30%;
  right: 0;
  top: 11px;
}

.slider-points {
  position: absolute;
  top: 20px;
  right: 34px;
}

.slider-control {
  position: fixed;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.page-fade-enter-active {
  transition: opacity 2.8s ease;
}

.page-fade-enter-from {
  opacity: 0;
}

@media (min-width: 2000px) {
  .layout-line-top {
    left: auto;
  }
  .custom-container {
    margin: 0 auto;
  }
}

@media (max-width: 900px) {
  .custom-container {
    padding: 0 15px;
  }
  .title {
    font-size: 27px;
  }
}

@media (max-width: 768px) {
  .layout {
    background: #101323 !important;
  }
  .title {
    padding-top: 85px;
  }
  .sound-controls {
    padding: 0px 15px 0px 22px;
    bottom: 0px;
    right: 0;
    left: 0;
    flex-direction: row;
    align-items: center;

    &.unset {
      position: unset;
    }
  }
  .sound-speaker {
    top: 0px;
    right: -20px;
    margin-left: auto;
  }
  .custom-container {
    margin-right: auto;
    padding: 0 15px 0px 15px;
  }
  .slider-points {
    right: auto;
    left: 20px;
  }
  .sound-controls {
    position: relative;
  }
  .slider-control {
    position: absolute;
    right: 25px;
    top: 37px;
  }
  .mobile-line-left {
    position: absolute;
    left: 5px;
    top: 67px;
  }
  .mobile-line-top {
    position: absolute;
    top: 10px;
    right: 18px;
  }
  .mobile-line-right {
    position: absolute;
    right: 5px;
    top: 67px;
  }
}

//big screens
@media (min-width: 1940px) {
  .custom-container {
    max-width: 100%;
    padding: 0px 64px;
  }
  .title {
    font-size: 2.6vw;
  }
}
</style>
