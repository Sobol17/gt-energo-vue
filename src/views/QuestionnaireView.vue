<script setup>
import Divider from "@/components/UI/Divider.vue";
import {usePointsStore} from "@/stores/slide-points.js";
import {useControlStore} from "@/stores/slide-control.js";
import ButtonBlock from "@/components/UI/ButtonBlock.vue";
import {onMounted, reactive, ref} from "vue";
import axios from "axios";
import Accordion from "@/components/Accordion.vue";
import MonoblockModal from "@/components/MonoblockModal.vue";
import {usePageStore} from "@/stores/page.js";
import anime from "animejs";
import {useHead} from "@vueuse/head";

//meta
useHead({
  title: 'Опросный лист ГТЭнерго',
});

const {points} = usePointsStore();
points.activeIndex = 14;

const controlStore = useControlStore();
controlStore.activeSlide = 15;
controlStore.nextPageLink = '/';
controlStore.prevPageLink = '/turbine-detail';


const form = reactive({
  name: '',
  email: '',
  phone: '',
  comment: '',
  check: false,
  website: '',
  project_name: '',
  project_purpose: '',
  thermal_energy1: '',
  thermal_energy2: '',
  thermal_energy3: '',
  natural_gas: '',
  gas_bar: '',
  cost: '',
  natural_gas_cost: '',
  webs: '',
  voltage: '',
  price_category: '',
  energy_supply : '',
  supply_line : ''
});

const isErrorName = ref(false);
const isErrorEmail = ref(false);
const isErrorPhone = ref(false);
const isErrorProjectName = ref(false);
const isErrorPurpose = ref(false);

const file = ref(null);
const fileUrl = ref(null);

const inputFileVal = ref(null);
const inputFileEmpty = ref(true);
const onUploadFile = e => {
  file.value = e.target.files[0];
  fileUrl.value = URL.createObjectURL(file.value);
  if (inputFileVal.value.value !== '') {
    inputFileEmpty.value = false;
  }
};

const url = '/sendMailQuest.php'
const sendData = async () => {
  const isValid = isErrorName.value && isErrorEmail.value && isErrorPhone.value && isErrorProjectName.value && isErrorPurpose.value;
  isErrorName.value = form.name === '';
  isErrorEmail.value = form.email === '';
  isErrorPhone.value = form.phone === '';
  isErrorProjectName.value = form.project_name === '';
  isErrorPurpose.value = form.project_purpose === '';
  if (form.check && isValid) {
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('email', form.email);
    formData.append('phone', form.phone);
    formData.append('comment', form.comment);
    formData.append('website', form.website);
    formData.append('project_name', form.project_name);
    formData.append('project_purpose', form.project_purpose);
    formData.append('thermal_energy1', form.thermal_energy1);
    formData.append('thermal_energy2', form.thermal_energy2);
    formData.append('thermal_energy3', form.thermal_energy3);
    formData.append('natural_gas', form.natural_gas);
    formData.append('gas_bar', form.gas_bar);
    formData.append('cost', form.cost);
    formData.append('natural_gas_cost', form.natural_gas_cost);
    formData.append('webs', form.webs);
    formData.append('voltage', form.voltage);
    formData.append('price_category', form.price_category);
    formData.append('energy_supply', form.energy_supply);
    formData.append('supply_line', form.supply_line);
    formData.append('file', file.value);
    try {
      const response = await axios.post(url, formData);
      console.log(response.data)
    } catch (error) {
      throw new Error(`Failed to send formdata: ${error}`);
    }
  }
};

const pageStore = usePageStore();
pageStore.isFirstVisit = false;

const isModalShow = ref(false);
const openModal = () => {
  isModalShow.value = true;
};

// refs for animate
const titleBlock = ref('');
const textBlock = ref('');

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
    opacity: [0, 1],
    translateX: [-50, 0],
    duration: 800,
    easing: 'easeInOutQuad',
    delay: 800,
  });
};

onMounted(() => {
  animateBlocks();
})
</script>

<template>
  <div class="custom-container">
    <h1 ref="titleBlock" class="title">
      опросный
      <span class="yellow">лист</span>
    </h1>
    <Divider width="1192px"/>
    <div ref="textBlock" class="form">
      <div class="form-flex">
        <div class="form-item input-name">
          <div class="input">
            <label :class="{errorField: isErrorName}" for="">ФИО*</label>
            <input v-model="form.name" placeholder="Иванов Иван Иванович" type="text">
          </div>
          <div v-if="isErrorName" class="error">Заполните это поле</div>
        </div>
        <div class="form-item">
          <div class="input">
            <label :class="{errorField: isErrorPhone}" for="">Телефон*</label>
            <input v-mask="'+7 ### ### ## ##'" v-model="form.phone" placeholder="+7 999 999 99 99" type="tel">
          </div>
          <div v-if="isErrorPhone" class="error">Заполните это поле</div>
        </div>
        <div class="form-item">
          <div class="input">
            <label :class="{errorField: isErrorEmail}" for="">E-mail*</label>
            <input v-model="form.email" placeholder="mail@domain.ru" type="email">
          </div>
          <div v-if="isErrorEmail" class="error">Заполните это поле</div>
        </div>
      </div>
      <div class="input input-web">
        <label for="">Веб-сайт</label>
        <input placeholder="domain.ru" type="text">
      </div>
      <div class="form-flex mt-50">
        <div class="col">
          <div class="input">
            <label :class="{errorField: isErrorProjectName}" for="">Наименование проекта*</label>
            <input placeholder="Наименование проекта" type="text">
          </div>
          <div v-if="isErrorProjectName" class="error">Заполните это поле</div>
        </div>
        <div class="col">
          <div class="input">
            <label :class="{errorField: isErrorPurpose}" for="">Назначение проекта*</label>
            <input placeholder="Децентрализованное энергоснабжение, аварийный источник и т.п." type="text">
          </div>
          <div v-if="isErrorPurpose" class="error">Заполните это поле</div>
        </div>
      </div>
      <div class="accordions mt-50">
        <Accordion title="Потребность в энергоресурсах">
          <div class="form-flex">
            <div class="input">
              <label class="fz-13" for="">Потребность в тепловой энергии (кВт)</label>
              <input placeholder="Горячая вода" type="text">
            </div>
            <div class="input">
              <label class="fz-13" for="">Потребность в тепловой энергии (кВт)</label>
              <input placeholder="Пар (температура, давление)" type="text">
            </div>
            <div class="input">
              <label class="fz-13" for="">Потребность в электроэнергии (кВт)</label>
              <input placeholder="децентрализованное энергоснабжение" type="text">
            </div>
          </div>
        </Accordion>
        <Accordion title="Газообразное топливо">
          <div class="form-flex">
            <div class="col input">
              <label class="fz-13" for="">Природный магистральный газ</label>
              <input placeholder="Да/нет/иной газ (если иной, тогда требуется приложить полный анализ газа)"
                     type="text">
            </div>
            <div class="col input">
              <label class="fz-13" for="">Давление газа (бар)</label>
              <input placeholder="" type="text">
            </div>
          </div>
        </Accordion>
        <Accordion title="Финансовые данные (без НДС)">
          <div class="input input-name">
            <label class="fz-13" for="">Конечная средневзвешенная стоимость электроэнергии (руб./кВт*час)</label>
            <input placeholder="" type="text">
          </div>
          <div class="input input-name pt-35">
            <label class="fz-13" for="">Стоимость природного газа (руб./1000 м3)</label>
            <input placeholder="" type="text">
          </div>
        </Accordion>
        <Accordion title="Существующие источники энергии">
          <div class="input input-name">
            <label class="fz-13" for="">Текущее присоединение к сетям (МРСК, ФСК)</label>
            <input placeholder="" type="text">
          </div>
          <div class="input input-name pt-35">
            <label class="fz-13" for="">Уровень напряжения в точках поставки по действующему договору энергоснабжения
              или договору оказания услуг по передаче электроэнергии (мощности) (ВН, СН1, СН2, НН)</label>
            <input placeholder="" type="text">
          </div>
          <div class="input input-name pt-35">
            <label class="fz-13" for="">Ценовая категория, выбранная потребителем при работе с Гарантирующим
              поставщиком</label>
            <input placeholder="" type="text">
          </div>
          <div class="input input-name pt-35">
            <label class="fz-13" for="">Энергоснабжающие организации (указать)</label>
            <input placeholder="" type="text">
          </div>
          <div class="input input-name pt-35">
            <label class="fz-13" for="">Питающая линия напряжением (кВ)</label>
            <input placeholder="" type="text">
          </div>
        </Accordion>
      </div>
      <div class="form-flex" style="margin-top: 40px;">
        <a href="/quest_list.doc" download class="form-download">
          <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none">
            <circle cx="17.5" cy="17.5" r="17" transform="matrix(-1 0 0 1 35 0)" stroke="white"/>
            <path d="M17.9078 20.7982C17.8031 20.9268 17.6552 21 17.5 21C17.3448 21 17.1969 20.9268 17.0922 20.7982L14.1448 17.1775C13.9388 16.9245 13.9545 16.5319 14.1797 16.3006C14.405 16.0692 14.7545 16.0868 14.9605 16.3398L16.9474 18.7806V9.62069C16.9474 9.2779 17.1948 9 17.5 9C17.8052 9 18.0526 9.2779 18.0526 9.62069V18.7806L20.0395 16.3398C20.2455 16.0868 20.595 16.0692 20.8203 16.3006C21.0455 16.5319 21.0612 16.9245 20.8552 17.1775L17.9078 20.7982Z" fill="white"/>
            <path d="M10.3077 19.7C10.3077 19.3134 10.015 19 9.65385 19C9.29274 19 9 19.3134 9 19.7V19.7512C8.99998 21.0277 8.99997 22.0565 9.10158 22.8657C9.20709 23.7058 9.43279 24.4131 9.95754 24.9748C10.4823 25.5367 11.143 25.7783 11.9277 25.8913C12.6835 26 13.6445 26 14.8368 26H20.1632C21.3555 26 22.3165 26 23.0723 25.8913C23.857 25.7783 24.5177 25.5367 25.0425 24.9748C25.5672 24.4131 25.7929 23.7058 25.8984 22.8657C26 22.0565 26 21.0277 26 19.7512V19.7C26 19.3134 25.7073 19 25.3462 19C24.9851 19 24.6923 19.3134 24.6923 19.7C24.6923 21.0397 24.6909 21.9741 24.6024 22.6791C24.5164 23.364 24.3591 23.7266 24.1178 23.9849C23.8765 24.2433 23.5378 24.4117 22.8981 24.5038C22.2395 24.5985 21.3668 24.6 20.1154 24.6H14.8846C13.6332 24.6 12.7605 24.5985 12.102 24.5038C11.4623 24.4117 11.1235 24.2433 10.8822 23.9849C10.6409 23.7266 10.4836 23.364 10.3976 22.6791C10.3091 21.9741 10.3077 21.0397 10.3077 19.7Z" fill="white"/>
          </svg>
          <span>Скачать расширенный опросный лист</span>
        </a>
        <div class="form-file" style="margin-top: 0;">
          <input
            @change="onUploadFile"
            type="file"
            name="file"
            id="file"
            ref="inputFileVal"
          />
          <label for="file">
            <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none">
              <circle cx="17.5" cy="17.5" r="17" transform="matrix(-1 0 0 1 35 0)" stroke="white"/>
              <path d="M11.0312 17.0486H24.8662" stroke="white"/>
              <path d="M17.9492 23.9658L17.9492 10.1309" stroke="white"/>
            </svg>
            <span v-if="inputFileEmpty">Приложить расширенный опросный лист</span>
            <span v-else>Файл загружен</span>
          </label>
        </div>
      </div>
      <div class="form-subtitle">Примечание и пожелания</div>
      <textarea v-model="form.comment" class="textarea"></textarea>
      <div class="form-checkbox">
        <input v-model="form.check" class="checkbox" type="checkbox" id="home"/>
        <label class="checkbox-label" for="home">Согласен с
          <a href="https://gtenergo.ru/upload/index/4bd/xf0mzgcldy1faj3y5mwb5w3th7ka321u" target="_blank" class="politics">политикой обработки данных</a>
        </label>
      </div>
      <button-block @click="sendData" class="form-btn">Отправить</button-block>
    </div>
<!--    <transition name="modal">-->
<!--      <MonoblockModal v-if="isModalShow" @close="isModalShow = false" :empty="true" />-->
<!--    </transition>-->
  </div>
</template>

<style scoped lang="scss">
.modal-enter-active,
.modal-leave-active {
  transition: all 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(1.1);
}
.mt-50 {
  margin-top: 50px;
}

.pt-35 {
  padding-top: 35px;
}

.fz-13 {
  font-size: 13px !important;
  letter-spacing: 0.6px !important;
  text-transform: none !important;
}


.error {
  font-family: Manrope;
  color: #FF4E51;
  font-size: 14px;
  padding-top: 4px;
}

.errorField {
  color: #FF4E51 !important;
}

.form {
  margin-top: 70px;
  margin-right: 5%;
  position: relative;
  max-height: 500px;
  overflow: auto;
  padding-right: 60px;
  &::-webkit-scrollbar {
    width: 3px;
    background-color: #898E9D;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #F1A73B;
    border-radius: 15px;
  }
}

.form-item {
  flex-basis: 25%;
}

.form-checkbox {
  margin-top: 60px;
}

.form-download {
  text-decoration: none;
  display: flex;
  align-items: center;
  column-gap: 20px;
  background-color: transparent;
  border: 0;
  padding: 0;
  color: white;
  height: 100%;
}

.form-btn {
  margin-top: 60px;
  margin-left: 8px;
}

.form-subtitle {
  margin-top: 50px;
}

.form-flex {
  display: flex;
  column-gap: 110px;
  align-items: center;
}

.input {
  &-web {
    margin-top: 50px;
    width: 310px;
  }

  &-name {
    flex-basis: 40%;
  }

  label {
    display: block;
    margin-bottom: 4px;
    color: #FFF;
    font-size: 16px;
    font-style: normal;
    line-height: normal;
    letter-spacing: 1.6px;
  }

  input {
    background-color: transparent;
    border: 0;
    border-bottom: 1px solid white;
    outline: none;
    color: white;
    font-family: Manrope;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    letter-spacing: 1.6px;
    width: 100%;
  }
}

.form-file {
  margin-top: 40px;

  input {
    display: none;
  }

  label {
    display: flex;
    align-items: center;
    column-gap: 20px;
    cursor: pointer;
    color: #FFF;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    letter-spacing: 1.6px;
  }
}

.textarea {
  min-height: 60px;
  margin-top: 20px;
  resize: none;
  background-color: transparent;
  border: 0;
  border-bottom: 1px solid white;
  outline: none;
  color: white;
  font-family: Manrope;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 1.6px;
  width: 100%;
}

.politics {
  text-decoration: none;
  color: $text-yellow;
  border-bottom: 1px solid $text-yellow;
  &:hover {
    font-weight: 600;
  }
}

.checkbox {
  position: absolute;
  z-index: -1;
  opacity: 0;
}

.checkbox-label {
  color: white;
  cursor: pointer;
  font-family: Manrope;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 1.6px;
}

.checkbox + .checkbox-label {
  user-select: none;
}

.checkbox + .checkbox-label::before {
  content: "";
  display: inline-block;
  vertical-align: text-bottom;
  width: 23px;
  height: 23px;
  border: 1px solid white;
  margin-right: 8px;
}

.checkbox:checked + .checkbox-label::before {
  background: $text-yellow;
}

@media (max-width: 1050px) {
  .form {
    margin-right: 7%;
  }
  .form-flex {
    flex-direction: column;
    row-gap: 40px;
  }
  .input {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .form-flex {
    flex-direction: column;
    row-gap: 40px;
  }
  .form {
    max-height: 100%;
    overflow: unset;
    margin-right: 0;
    padding-right: 0;
  }
  .form-flex {
    align-items: flex-start;
  }
}

@media (min-width: 1940px) {
  .form {
    max-height: 640px;
    &-subtitle {
      font-size: 0.8vw;
    }
    &-download {
      font-size: 0.8vw;
    }
    &-file {
      label {
        font-size: 0.8vw;
      }
    }
  }
  .input {
    label {
      font-size: 0.8vw;
    }
    input {
      font-size: 0.8vw;
    }
  }
  .checkbox-label {
    font-size: 0.8vw;
  }
}
</style>