<script setup>
import {onMounted} from "vue";
import {useSpeakerSound} from "@/composables/useSpeakerSound.js";

const props = defineProps({
  videoLink: String,
});

const {toggleSound, isPlaying} = useSpeakerSound();

onMounted(() => {

});
</script>

<template>
 <div class="modal">
   <div class="modal-inner">
     <div class="kin-player-embed-container">
       <svg @click="$emit('close')" class="close" xmlns="http://www.w3.org/2000/svg" width="25" height="25"
            viewBox="0 0 25 25" fill="none">
         <path d="M23.6567 1L0.999756 23.6569" stroke="white"/>
         <path d="M23.6567 23.657L0.999758 1.00006" stroke="white"/>
       </svg>
       <iframe :src="props.videoLink"
               allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write;"
               frameborder="0" allowfullscreen
               style="position: absolute; width: 100%; height: 100%; top: 0; left: 0;"></iframe>
     </div>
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
  background-color: rgba(0, 0, 0, 0.4);

  &-inner {
    width: 900px;
    margin: auto;
    box-sizing: border-box;
  }
}

.close {
  position: absolute;
  top: 15px;
  right: 15px;
  z-index: 2;
  cursor: pointer;
}
.kin-player-embed-container {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  max-width: 100%;
  overflow: hidden;
}
.kin-player-embed-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>