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
    link: '/map-icons/service1.jpg',
    active: true
  },
  {
    link: '/map-icons/service2.jpg',
    active: false
  },
  {
    link: '/map-icons/service3.jpg',
    active: false
  },
]);
const activeIndex = ref(0);
const setActive = (clickedIndex) => {
  if (clickedIndex !== activeIndex.value) {
    const temp = {...toggleLinks.value[clickedIndex]};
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
  <MonoblockModal title="сервисные центры" @close="close">
    <div class="modal-flex">
      <div class="modal-left">

        <div class="modal-block">
          <div class="modal-title">Местонахождение</div>
          <div class="modal-subtitle">Екатеринбург</div>
          <div class="modal-subtitle">Волгодонск</div>
          <div class="modal-subtitle">Чехов</div>
        </div>

        <div class="modal-block" style="margin-top: 40px">
          <div class="modal-title">Сервисное обслуживание</div>
          <div class="modal-subtitle">ГТ Энерго предлагает свои услуги по сервисному и техническому обслуживанию,
            ремонту, реконструкции для оборудования ГТ ТЭС.
          </div>
        </div>

        <div class="params">
          <h3 class="modal-text fw-700">Комплекс оказываемых услуг:</h3>
          <ul class="params-dot-list">
            <li>Сервисное обслуживание и ремонт</li>
            <li>Производство и поставка запасных частей</li>
            <li>Пакетное и инженерное проектирование и внедрение</li>
            <li>Капитальный ремонт турбин</li>
            <li>Контроль качества</li>
            <li>Аварийное техническое обслуживание</li>
            <li>Проектирование, интеграция, обновление, монтаж и ввод в эксплуатацию систем управления
              Пуско-наладочные работы</li>
            <li>Проектирование, интеграция, обновление, монтаж и ввод в эксплуатацию систем управления</li>
            <li>Пуско-наладочные работы</li>
            <li>Управление объектом генерации, включающее в себя эксплуатацию, сервис производство, сбыт энергии</li>
            <li>Предоставление комплексной гарантии</li>
          </ul>
        </div>

      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/map-icons/service1.jpg', 'map-icons/service2.jpg', '/map-icons/service3.jpg']"/>
      </div>
    </div>
  </MonoblockModal>
</template>

<style scoped lang="scss">
.mt-20 {
  margin-top: 20px;
}

.modal-df {
  display: flex;
  justify-content: space-between;
}

.modal-title {
  color: #F1A73B;
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  padding-bottom: 7px;
}

.modal-subtitle {
  color: #FFF;
  font-family: Manrope;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 1.6px;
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
</style>