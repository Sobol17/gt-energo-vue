<script setup>
import Divider from "@/components/UI/Divider.vue";
import ButtonBlock from "@/components/UI/ButtonBlock.vue";
import {reactive, ref} from "vue";
import axios from "axios";
import MonoblockModal from "@/components/MonoblockModal.vue";
import {usePageStore} from "@/stores/page.js";

const form = reactive({
  name: '',
  email: '',
  phone: '',
  comment: '',
  check: false,
});

const isErrorName = ref(false);
const isErrorEmail = ref(false);
const isErrorPhone = ref(false);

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

const url = '/sendMail.php'
const sendData = async () => {
  const isValid = isErrorName.value && isErrorEmail.value && isErrorPhone.value;
  isErrorName.value = form.name === '';
  isErrorEmail.value = form.email === '';
  isErrorPhone.value = form.phone === '';
  if (form.check && isValid) {
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('email', form.email);
    formData.append('phone', form.phone);
    formData.append('comment', form.comment);
    formData.append('file', file.value);
    try {
      const response = await axios.post(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      form.name = '';
      form.email = '';
      form.phone = '';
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
</script>

<template>
  <div class="custom-container">
    <h1 class="title">
      оставить
      <span class="yellow">заявку</span>
    </h1>
    <Divider width="1192px"/>
    <div class="form">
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
      <div class="form-subtitle">Ваш вопрос</div>
      <textarea v-model="form.comment" class="textarea"></textarea>
      <div class="form-file">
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
          <span v-if="inputFileEmpty">Приложить файл</span>
          <span v-else>Файл загружен</span>
        </label>
      </div>
      <div class="form-checkbox">
        <input v-model="form.check" class="checkbox" type="checkbox" id="home"/>
        <label class="checkbox-label" for="home">Согласен с <a href="https://gtenergo.ru/upload/index/4bd/xf0mzgcldy1faj3y5mwb5w3th7ka321u" target="_blank" class="politics">политикой обработки данных</a></label>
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

.error {
  font-family: Manrope;
  color: #FF4E51;
  font-size: 14px;
  padding-top: 4px;
}

.errorField {
  color: #FF4E51;
}

.form {
  margin-top: 70px;
  max-width: 1440px;
  position: relative;
}

.form-checkbox {
  margin-top: 60px;
}

.form-btn {
  margin-top: 60px;
}

.form-subtitle {
  margin-top: 50px;
}

.form-flex {
  display: flex;
  column-gap: 110px;
}

.form-item {
  flex-basis: 25%;
}

.input {
  &-name {
    flex-basis: 40%;
  }

  label {
    display: block;
    margin-bottom: 4px;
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

@media (max-width: 768px) {
  .form-flex {
    flex-direction: column;
    row-gap: 40px;
  }

}
</style>