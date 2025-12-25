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
    link: '/parts/monoblock4/turbo1.png',
    active: true
  },
  {
    link: '/parts/monoblock4/turbo2.png',
    active: false
  },
  {
    link: '/parts/monoblock4/turbo3.png',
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
  <MonoblockModal title="осевая турбина" @close="close">
    <div class="modal-flex">
      <div class="modal-left">
        <p class="modal-text">
          <span class="yellow fw-700">Осевая турбина</span> предназначена для привода осевого компрессора и генератора.
        </p>
        <p class="modal-text pt-20">
          Осевая турбина имеет конструкцию, аналогичную конструкции компрессора, но работает в обратном направлении,
          преобразуя поток газов во вращающуюся механическую энергию.
        </p>
        <p class="modal-text fw-700" style="margin-top: 40px">
          <span class="yellow">Описание</span>
        </p>
        <p class="modal-text" style="margin-top: 20px">Двухступенчатая осевая турбина с неохлаждаемыми рабочими лопатками и охлаждаемым первым сопловым аппаратом.</p>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/parts/monoblock4/turbo1.png', '/parts/monoblock4/turbo2.png', '/parts/monoblock4/turbo3.png']"/>
      </div>
    </div>
  </MonoblockModal>
</template>

<style scoped lang="scss">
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
</style>