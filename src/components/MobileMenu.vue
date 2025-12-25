<script setup>
import {ref} from "vue";
import IconCross from "@/components/icons/menu-modal/IconCross.vue";
import ModalLineTop from "@/components/icons/menu-modal/ModalLineTop.vue";
import ModalLineRight from "@/components/icons/menu-modal/ModalLineRight.vue";

const emits = defineEmits(['close'])
const closeModal = () => {
  emits('close');
};
const links = ref([
  {
    link: '/service',
    text: 'комплексная услуга электроснабжения',
    showSubmenu: false,
  },
  {
    link: '/activity',
    text: 'направления деятельности',
    showSubmenu: false,
  },
  {
    link: '/stations-icons',
    text: 'газотурбинные станции',
    showSubmenu: true,
    submenu: [
      {
        link: '/gt-009gt',
        text: 'Моноблок ГТ-009GT'
      },
      {
        link: '/gt-009gth',
        text: 'Моноблок ГТ-009GTh'
      },
      {
        link: '/gt-009gt-arctic',
        text: 'Моноблок ГТ-009gt арктика'
      },
      {
        link: '/turbine',
        text: 'ГАЗОВАЯ ТУРБИНА ГТ-009М(МЭ)'
      },
    ],
  },
  {
    link: '/questionnaire',
    text: 'опросный лист',
    showSubmenu: false,
  },
]);
</script>

<template>
  <div class="modal">
    <div class="modal-inner">
      <ModalLineTop class="modal-line-top" />
      <ModalLineRight class="modal-line-right" />
      <svg @click="closeModal" class="modal-close" xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M25 1L1.00007 24.9999" stroke="white"/>
        <path d="M25 25L1.00007 1.00006" stroke="white"/>
      </svg>
      <ul class="list">
        <li v-for="link in links">
          <router-link @click="closeModal" class="link" :to="link.link">{{ link.text }}</router-link>
          <ul v-if="link.showSubmenu" class="sublist">
            <li v-for="sublink in link.submenu">
              <router-link @click="closeModal" class="link sublink" :to="sublink.link">{{ sublink.text }}</router-link>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.modal {
  position: fixed;
  display: flex;
  z-index: 200;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
  &-inner {
    width: 100% !important;
    height: 100%;
    position: relative;
    background: radial-gradient(146.22% 68.22% at 67.34% 51.95%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(96.79% 32.78% at 29.09% 70.11%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(181.45% 136.47% at 48.92% 20.37%, #051856 0%, #000 100%) no-repeat;
    border-radius: 12px;
    padding: 20px;
  }
  &-close {
    position: absolute;
    right: 18px;
    top: 44px;
    cursor: pointer;
    &:active {
      path {
        stroke: $text-yellow !important;
      }
    }
  }
  &-line {
    &-top {
      position: absolute;
      top: 9px;
      right: 18px;
    }
    &-right {
      position: absolute;
      top: 87px;
      right: 5px;
    }
  }
}

.list {
  text-align: right;
  line-height: normal;
  margin-top: 150px;
  display: flex;
  flex-direction: column;
  row-gap: 50px;
}

.sublist {
  margin-top: 25px;
  display: flex;
  flex-direction: column;
  row-gap: 25px;
  border-right: 1px solid rgba(255, 255, 255, 0.30);
  padding-right: 14px;
}

.link {
  color: $text-white;
  font-size: 18px;
  letter-spacing: 0.9px;
  text-transform: uppercase;
  text-decoration: none;
}

.sublink {
  font-size: 12px;
  letter-spacing: 1.2px;
}
</style>