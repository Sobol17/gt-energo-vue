<script setup>
import {onBeforeUnmount, onMounted, ref} from "vue";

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
  <div class="footer">
    <div class="custom-container">
      <div class="footer-inner">
        <div v-if="windowWidth >= 650" class="footer-col flex-col">
          <router-link to="/request" class="request-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="15" viewBox="0 0 22 15" fill="none">
              <path
                  d="M1.83333 1.5C1.46667 1.5 1.331 1.992 1.63533 2.1915L10.3129 8.0265C10.7529 8.32275 11.3175 8.3265 11.7575 8.0265L20.3573 2.199C20.7812 1.93425 20.35 1.284 19.954 1.5735L11.3535 7.401C11.1137 7.5645 10.9575 7.563 10.7155 7.401L2.04087 1.56375C1.97853 1.5225 1.90813 1.5 1.83333 1.5ZM1.1 0C0.4972 0 0 0.5085 0 1.125V13.875C0 14.4915 0.4972 15 1.1 15H20.9C21.5028 15 22 14.4915 22 13.875V1.125C22 0.5085 21.5028 0 20.9 0H1.1ZM1.1 0.75H20.9C21.1097 0.75 21.2667 0.9105 21.2667 1.125V13.875C21.2667 14.0895 21.1097 14.25 20.9 14.25H1.1C0.890267 14.25 0.733333 14.0895 0.733333 13.875V1.125C0.733333 0.9105 0.890267 0.75 1.1 0.75Z"
                  fill="#FFF"/>
            </svg>
            <span class="text-uppercase ">обратная связь</span>
          </router-link>
        </div>
        <div class="footer-col footer-col-2">©2024 АО «ГТ ЭНЕРГО»</div>
        <a href="https://avt.digital/" target="_blank" class="footer-col flex-col maker">
          <img src="/avt.png" alt="">
          <span class="opacity-50 fw-light">Разработано AVT Digital</span>
        </a>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.maker {
  font-size: 14px;
  font-family: 'Manrope', serif;
  display: block;
  color: white;
  text-decoration: none;
}

.request-link {
  display: flex;
  align-items: center;
  column-gap: 6px;
  text-decoration: none;
  color: white;
  transition: all .2s ease;

  &:hover {
    color: $text-yellow;

    svg {
      path {
        transition: all .2s ease;
        fill: $text-yellow;
      }
    }
  }
}

.footer {
  position: relative;
  z-index: 10;
  margin-top: 28px;
  width: 100%;
  padding-bottom: 15px;

  &-col {
    font-size: 12px;

    &:first-child {
      letter-spacing: 1.2px;
    }
  }

  &-inner {
    display: flex;
    align-items: center;
  }

  &-col-2 {
    margin: 0px auto;
    font-size: 10px;
    opacity: 0.8;
  }
}

.flex-col {
  display: flex;
  align-items: center;
  column-gap: 8px;
}

@media (max-width: 1850px) {
  .flex-col {
    padding-left: 8%;
  }
}

@media (max-width: 600px) {
  .footer {
    margin-top: 15px;
  }
  .footer-inner {
    justify-content: space-between;
  }
  .flex-col {
    padding-left: 0;
  }
  .footer-col-2 {
    margin: 0;
    font-size: 8px;
  }
  .maker {
    img {
      width: 15px;
      height: 15px;
    }

    span {
      font-size: 10px;
    }
  }
}

//big screens
@media (min-width: 1940px) {
  .request-link {
    font-size: 0.6vw;
  }
  .flex-col {
    font-size: 0.6vw;
    padding-left: 4%;
  }
  .footer-col-2 {
    font-size: 0.5vw;
  }
}
</style>