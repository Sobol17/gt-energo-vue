<script setup>
import HeaderDrop from '@/components/header/HeaderDrop.vue'
import CircleCheck from '@/components/icons/CircleCheck.vue'
import LineFloat from '@/components/icons/layout-lines/LineFloat.vue'
import MobileMenu from '@/components/MobileMenu.vue'
import VideoModal from '@/components/VideoModal.vue'
import { useSoundControl } from '@/stores/sound-control.js'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const videoLink =
  'https://kinescope.io/embed/6LjuWoQAV5auBzS9XaWDFb?background=false&preload=true&t=0'

const links = ref([
  {
    link: '/service',
    text: 'комплексная услуга электроснабжения',
    dropdown: false,
  },
  {
    link: '/activity',
    text: 'направления деятельности',
    dropdown: false,
  },
  {
    link: '/stations',
    text: 'газотурбинные станции',
    dropdown: true,
  },
  {
    link: '/questionnaire',
    text: 'опросный лист',
    dropdown: false,
  },
  {
    link: '/questionnaire',
    text: 'Решение для нефтегаза',
    dropdown: false,
    video: true,
  },
])
const dropLinks = ref([
  {
    link: '/gt-009gt',
    text: 'Моноблок ГТ-009GT',
  },
  {
    link: '/gt-009gth',
    text: 'Моноблок ГТ-009GTh',
  },
  {
    link: '/gt-009gt-arctic',
    text: 'Моноблок ГТ-009gt арктика',
  },
  {
    link: '/turbine',
    text: 'ГАЗОВАЯ ТУРБИНА ГТ-009М(МЭ)',
  },
])
const dropShow = ref(false)
const mobileMenu = ref(false)
const showVideoModal = ref(false)
const closeDrop = () => {
  dropShow.value = false
}

const windowWidth = ref(window.innerWidth)
const handleResize = () => {
  windowWidth.value = window.innerWidth
}

const soundStore = useSoundControl()

const openVideoModal = () => {
  showVideoModal.value = true
  if (soundStore.isPlaying) {
    soundStore.toggleSound()
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <header class="row header">
    <div class="col px-0 flex-grow-0 logo-flex">
      <div>
        <router-link class="logo-link" to="/">
          <img class="logo" src="/logo.svg" alt="" />
        </router-link>
        <a href="https://gtenergo.ru" target="_blank" class="link">
          <span>Корпоративный сайт</span>
          <img src="/link-arrow-right.svg" alt="" />
        </a>
      </div>
      <LineFloat class="logo-line" />
    </div>
    <div class="col ms-auto px-0">
      <div
        v-if="windowWidth >= 1050"
        class="row align-items-center menu justify-content-end"
      >
        <div
          v-for="link in links"
          class="col flex-grow-0 px-0 text-nowrap position-relative"
        >
          <div class="link-wrap">
            <div
              v-if="link.dropdown"
              class="drop-open"
              @click="dropShow = !dropShow"
            >
              <CircleCheck
                v-click-outside="closeDrop"
                :class="{ rotated: dropShow }"
              />
            </div>
            <router-link v-if="!link.video" class="menu-link" :to="link.link">
              {{ link.text }}
            </router-link>
            <button
              v-else
              type="button"
              class="menu-link menu-link--button"
              @click="openVideoModal"
            >
              {{ link.text }}
            </button>
          </div>
          <Transition name="drop">
            <HeaderDrop v-if="link.dropdown && dropShow" :links="dropLinks" />
          </Transition>
        </div>
      </div>
      <div @click="mobileMenu = true" v-else class="mobile-menu text-end">
        МЕНЮ
      </div>
    </div>
  </header>
  <Transition name="slide-fade">
    <MobileMenu v-if="mobileMenu" @close="mobileMenu = false" />
  </Transition>
  <Transition name="fade">
    <VideoModal
      v-if="showVideoModal"
      :video-link="videoLink"
      @close="showVideoModal = false"
    />
  </Transition>
</template>

<style lang="scss" scoped>
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s ease-out;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(20px);
  opacity: 0;
}
.drop-enter-active,
.drop-leave-active {
  transition: opacity 0.3s ease;
}

.drop-enter-from,
.drop-leave-to {
  opacity: 0;
}
.header {
  padding: 18px 100px 0px 30px;
  margin: 0;
  position: relative;
  width: 100%;
  z-index: 100;
}

.logo {
  width: 166px;
  height: 31px;
  &-link {
    text-decoration: none;
  }
  &-flex {
    display: flex;
    column-gap: 8px;
  }
}

.link {
  display: block;
  padding: 10px 0px 0px 10px;
  color: $text-white;
  font-family: 'Manrope', serif;
  text-decoration: none;
  font-size: 13px;
  letter-spacing: 1.3px;
  position: relative;
  &:hover {
    img {
      right: -18px;
    }
  }

  &-wrap {
    display: flex;
    align-items: center;
  }

  img {
    transition: all 0.2s ease;
    position: absolute;
    right: -12px;
    bottom: -12px;
  }
}

.menu {
  column-gap: 40px;
  row-gap: 20px;
  padding-right: 20px;
  padding-top: 5px;
  &-link {
    color: $text-white;
    text-decoration: none;
    font-size: 12px !important;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    transition: color 0.14s ease;
    &:hover {
      color: $text-yellow;
    }
    &--button {
      background: transparent;
      border: none;
      padding: 0;
      font: inherit;
      cursor: pointer;
    }
  }
}
.drop {
  padding-top: 20px;
  max-width: 290px;
  &-open {
    cursor: pointer;
    margin-right: 8px;
    svg {
      transition: all 0.24s ease;
      transform: rotate(0deg);
      &.rotated {
        transform: rotate(180deg);
      }
    }
  }
}

.logo-line {
  margin-top: 4px;
}

@media (max-width: 1050px) {
  .header {
    padding: 18px 80px 0px 30px;
  }
  .link {
    padding-top: 6px;
  }
}

@media (max-width: 768px) {
  .logo-line {
    display: none;
  }
  .header {
    padding: 22px 15px 0px 22px;
  }
  .mobile-menu {
    padding-top: 16px;
  }
}

@media (min-width: 1940px) {
  .menu-link {
    font-size: 0.6vw;
  }
}
</style>
