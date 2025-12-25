<script setup>
const props = defineProps({
  title: String,
  empty: Boolean,
});
</script>

<template>
  <div @click="$emit('close')" class="modal">
    <div @click.stop class="modal-inner" :class="{empty: props.empty}">
      <svg @click.stop="$emit('close')" class="close" xmlns="http://www.w3.org/2000/svg" width="25" height="25"
           viewBox="0 0 25 25" fill="none">
        <path d="M23.6567 1L0.999756 23.6569" stroke="white"/>
        <path d="M23.6567 23.657L0.999758 1.00006" stroke="white"/>
      </svg>

      <svg class="upper-title" xmlns="http://www.w3.org/2000/svg" width="140" height="29" viewBox="0 0 140 29" fill="none">
        <path d="M1 28L38.6458 0.999998L140 0.999994" stroke="white"/>
      </svg>

      <h2 class="modal-title">{{ props.title }}</h2>

      <svg class="under-title" xmlns="http://www.w3.org/2000/svg" width="107" height="16" viewBox="0 0 107 16"
           fill="none">
        <path d="M1.05213 0.999995L20.1876 15L106.052 15" stroke="#F1A73B"/>
      </svg>

      <slot></slot>

      <svg class="top" xmlns="http://www.w3.org/2000/svg" width="181" height="37" viewBox="0 0 181 37" fill="none">
        <path d="M0.999969 36L49.4934 0.999998L180.053 0.999992" stroke="white"/>
      </svg>
      <svg class="left" xmlns="http://www.w3.org/2000/svg" width="22" height="370" viewBox="0 0 22 370" fill="none">
        <path d="M0.999968 -1.00168e-05L0.999991 265.427L21 293.749L21 370" stroke="white"/>
      </svg>
      <svg class="right" xmlns="http://www.w3.org/2000/svg" width="25" height="386" viewBox="0 0 25 386" fill="none">
        <path d="M23.9998 386L23.9998 116.042L0.999729 84.6138L0.999722 2.01073e-06" stroke="white"/>
      </svg>
      <svg class="bottom-left" xmlns="http://www.w3.org/2000/svg" width="178" height="26" viewBox="0 0 178 26"
           fill="none">
        <path d="M1.00001 0.999992L33.257 25L178 25" stroke="#F1A73B"/>
      </svg>
      <svg class="bottom-right" xmlns="http://www.w3.org/2000/svg" width="215" height="30" viewBox="0 0 215 30"
           fill="none">
        <path d="M214 0.999991L175 29L-0.000242917 29" stroke="white"/>
      </svg>
    </div>
  </div>
</template>

<style scoped lang="scss">
.modal {
  position: fixed;
  display: flex;
  z-index: 101;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: auto;

  &-inner {
    &.empty {
      padding: 0px 80% 70px 90px !important;
    }
    max-width: 1400px;
    min-height: 780px;
    position: relative;
    margin: auto;
    padding: 0px 90px 70px 90px;
    box-sizing: border-box;
    backdrop-filter: blur(5px);
    background: linear-gradient(111deg, rgba(217, 217, 217, 0.15) -6.51%, rgba(217, 217, 217, 0.00) 27.88%), linear-gradient(309deg, rgba(217, 217, 217, 0.15) 0%, rgba(217, 217, 217, 0.00) 50.73%), rgba(3, 12, 41, 0.75);
  }

  &-title {
    padding-left: 40px;
    padding-top: 40px;
    color: $text-yellow;
    font-size: 23px;
    letter-spacing: 2.3px;
    text-transform: uppercase;
  }
}

.upper-title {
  display: none;
}

.top {
  position: absolute;
  top: 12px;
  left: 20px;
}

.left {
  position: absolute;
  top: 140px;
  left: 20px;
}

.right {
  position: absolute;
  top: 140px;
  right: 13px;
}

.bottom-left {
  position: absolute;
  bottom: 20px;
  left: 36px;
}

.bottom-right {
  position: absolute;
  right: 14px;
  bottom: 20px;
}

.close {
  position: absolute;
  top: 30px;
  right: 30px;
  cursor: pointer;
}

@media (max-width: 1050px) {
  .modal {
    display: block;
    width: 100%;
    height: 100%;
    &-inner {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background: radial-gradient(146.22% 68.22% at 67.34% 51.95%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(96.79% 32.78% at 29.09% 70.11%, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.00) 100%), radial-gradient(181.45% 136.47% at 48.92% 20.37%, #051856 0%, #000 100%) 100%/100% no-repeat;
    }
    &-title {
      padding-left: 45px;
      padding-right: 20px;
      padding-top: 65px;
      word-wrap: break-word;
    }
  }
  .upper-title {
    display: block;
    position: absolute;
    left: 7px;
    top: 50px;
  }
  .under-title {
    display: none;
  }

  .top {
    display: none;
  }

  .left {
    display: none;
  }

  .right {
    display: none;
  }

  .bottom-left {
    display: none;
  }

  .bottom-right {
    display: none;
  }
}
</style>