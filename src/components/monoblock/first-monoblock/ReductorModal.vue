<script setup>
import ModalSlider from "@/components/monoblock/ModalSlider.vue";
import MonoblockModal from "@/components/MonoblockModal.vue";
import {onBeforeUnmount, onMounted, ref} from "vue";

const props = defineProps({
  modalReductor: Boolean,
});
const emits = defineEmits(['close'])

const close = () => {
  emits('close');
};

const toggleLinks = ref([
  {
    link: '/parts/monoblock1/reductor.png',
    active: true
  },
  {
    link: '/parts/monoblock1/reductor2.png',
    active: false
  },
  {
    link: '/parts/monoblock1/reductor3.png',
    active: false
  },
]);
const activeIndex = ref(0);
const setActive = (clickedIndex) => {
  if (clickedIndex !== activeIndex.value) {
    const temp = { ...toggleLinks.value[clickedIndex] };
    toggleLinks.value[clickedIndex] = toggleLinks.value[activeIndex.value];
    toggleLinks.value[activeIndex.value] = temp;
  }
}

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
  <MonoblockModal title="Редуктор" @close="close">
    <div class="modal-flex">
      <div class="modal-left">
        <p class="modal-text">
          <span class="yellow" style="font-weight: 700;">Редуктор</span> предназначен для понижения частоты вращения
          при передаче мощности от вала газотурбинного двигателя на вал турбогенератора.
        </p>
        <p class="modal-text" style="margin-top: 20px;"> Так же как и в генераторе используются подшипники
          скольжения, российского производителя.</p>
        <div class="params">
          <h3 class="params-title">параметры</h3>
          <div class="params-line">
            <div class="params-line-name">Частота вращения ГТУ, об/мин</div>
            <div class="params-line-value">9,0</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Частота вращения генератора, об/мин</div>
            <div class="params-line-value">6,8</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Срок службы, лет</div>
            <div class="params-line-value">560</div>
          </div>
          <div class="params-line">
            <div class="params-line-name">Масса, т</div>
            <div class="params-line-value">6 094</div>
          </div>
        </div>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/parts/monoblock1/reductor.png', '/parts/monoblock1/reductor2.png', '/parts/monoblock1/reductor3.png']"/>
      </div>
    </div>
  </MonoblockModal>
</template>

<style lang="scss">

.fw-700 {
  font-weight: 700 !important;
}
.modal {
  &-text {
    font-family: Manrope;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 25px;
    letter-spacing: 1.6px;
  }
}

.params {
  margin-top: 40px;
  &-dot-list {
    list-style: disc;
    margin-left: 20px;
    font-family: Manrope;
    font-size: 16px;
    font-style: normal;
    line-height: 25px;
    letter-spacing: 1.6px;
  }
  &-title {
    color: #F1A73B;
    font-size: 18px;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    margin-bottom: 25px;
  }

  &-line {
    padding-bottom: 10px;
    display: flex;
    justify-content: space-between;
    font-family: Manrope;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 19px;
    letter-spacing: 1.6px;

    &:last-child {
      padding-bottom: 0;
    }

    &-value {
      color: #F1A73B;
      font-weight: 700;
    }
  }
}

.modal-flex {
  display: flex;
  column-gap: 50px;
  margin-top: 50px;
}

.modal-left,
.modal-right {
  flex: 1 0 0%;
}

.modal-img-flex {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.item1 {
  flex: 1 0 100%;
}

.item2, .item3 {
  flex: 1 0 0%;
}

.flex-item {
  &:nth-child(1) {
    flex: 1 0 100%;
    cursor: auto;
    img {
      max-width: 580px !important;
      height: 400px !important;
      object-fit: cover;
    }
  }
  &:nth-child(2) {
    flex: 1 0 0%;
    cursor: pointer;
    img {
      max-width: 280px !important;
      object-fit: cover;
    }
  }
  &:nth-child(3) {
    flex: 1 0 0%;
    cursor: pointer;
    img {
      max-width: 280px !important;
      object-fit: cover;
    }
  }

  img {
    width: 100%;
    height: 100%;
  }
}

@media (max-width: 1050px) {
  .modal {
    &-flex {
      flex-direction: column-reverse;
      row-gap: 20px;
    }

    &-right {
      flex: 0 1 100%;
    }

    &-left {
      padding: 16px;
    }
  }

  .swiper-pagination {
    position: relative;
  }
}
</style>