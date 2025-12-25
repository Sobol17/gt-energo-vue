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
    link: '/map-icons/engine1.png',
    active: true
  },
  {
    link: '/map-icons/engine2.png',
    active: false
  },
  {
    link: '/map-icons/engine3.png',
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
  <MonoblockModal title="инжиниринговые центры" @close="close">
    <div class="modal-flex">
      <div class="modal-left">

        <div class="modal-block">
          <div class="modal-title">описание</div>
          <div class="modal-subtitle">Инжиниринговый центр - подразделение ГТ Энерго, предоставляющее комплексные
            инженерные решения и техническую поддержку.
          </div>
        </div>

        <div class="modal-block" style="margin-top: 40px">
          <div class="modal-title">Функционал инжинирингового центра ГТ Энерго</div>
          <div class="modal-subtitle">ГТ Энерго предлагает свои услуги по сервисному и техническому обслуживанию,
            ремонту, реконструкции для оборудования ГТ ТЭС.
          </div>
        </div>

        <div class="params">
          <h3 class="modal-text fw-700">Преимущества инжинирингового центра ГТ Энерго</h3>
          <ol class="params-dot-list num-list">
            <li>Экспертиза и профессиональные знания. Инжиниринговый центр объединяет команду высококвалифицированных
              инженеров и специалистов, обладающих глубокими знаниями и опытом в отрасли.
            </li>
            <li>Целостность и командная работа. Центр обеспечивает командную работу и позволяет создавать комплексные и
              взаимосвязанные проекты.
            </li>
            <li>Индивидуальный подход и гибкость. Инжиниринговый центр ГТ Энерго предлагает индивидуальные решения,
              учитывая персональные потребности и требования заказчика. Гибкость взгляда на проекты позволяет
              реагировать на изменения рынка и оптимизировать результаты. Цифры смещены ; мощность 400.
            </li>
            <li>Интеграция и удобство. Центр интегрирует различные инженерные задачи и процессы, что обеспечивает более
              эффективную и удобную работу над проектами.
            </li>
          </ol>
        </div>
        <p class="modal-text" style="margin-top: 40px">
          Инжиниринговый центр ГТ Энерго представляет собой неотъемлемую часть компании, обеспечивая инженерные и
          технические отраслевые решения, и выполняет ключевую роль в успешной реализации проектов, инновационном развитии
          и обеспечении конкурентоспособности компании.
        </p>
      </div>
      <div class="modal-right">

        <div v-if="windowWidth > 1050" class="modal-img-flex">
          <div @click="setActive(index)" v-for="(item, index) in toggleLinks" class="flex-item">
            <img :src="item.link" alt="">
          </div>
        </div>
        <ModalSlider v-else
                     :images="['/map-icons/engine1.png', 'map-icons/engine2.png', '/map-icons/engine3.png']"/>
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