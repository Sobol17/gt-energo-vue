<script setup>
import StationBottomLine from "@/components/icons/station-lines/StationBottomLine.vue";
import StationLeftLine from "@/components/icons/station-lines/StationLeftLine.vue";
import StationTopLine from "@/components/icons/station-lines/StationTopLine.vue";
import StationArrow from "@/components/icons/station-lines/StationArrow.vue";

const props = defineProps({
  name: String,
  img: String,
  link: String,
});
</script>

<template>
  <router-link :to="props.link" class="station">
    <StationTopLine class="station-line-top"/>
    <StationBottomLine class="station-line-bottom"/>
    <StationLeftLine class="station-line-left"/>
    <div class="station-link">
      <StationArrow/>
      <h3 class="station-name" :class="{stationWrap: props.name.split(' ').length === 2}">{{ props.name }}</h3>
    </div>
    <video style="padding: 20px;" autoplay muted loop>
      <source :src="props.img" type="video/webm">
      Your browser does not support the video tag.
    </video>
<!--    <iframe :src="props.img"-->
<!--            allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write;"-->
<!--            frameborder="0" allowfullscreen-->
<!--            style="padding: 32px; width: 100%; height: 100%; top: 0; left: 0;"></iframe>-->
  </router-link>
</template>

<style lang="scss">
.stationWrap {
  word-spacing: 1000px;
}

.station {
  position: relative;
  max-width: 340px;

  &-link {
    color: $text-white;
    text-decoration: none;
    position: absolute;
    bottom: 0;
    left: 0;
  }

  &-name {
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 1.3px;
    text-transform: uppercase;
    padding-top: 15px;
  }

  &-img {
    width: 300px;
    height: 160px;
    padding: 0px 0px 40px 35px;
    object-fit: cover;
  }

  &:hover {
    background: radial-gradient(50% 50% at 50% 50%, rgba(241, 167, 59, 0.30) 0%, rgba(241, 167, 59, 0.00) 100%);

    .station-name {
      color: $text-yellow;
    }

    svg {
      path {
        stroke: $text-yellow;
      }

      line {
        stroke: $text-yellow;
      }
    }
  }
}

.station-line-top {
  position: absolute;
  top: 0;
  right: 0;
}

.station-line-bottom {
  position: absolute;
  bottom: 0;
  right: 0;
}

.station-line-left {
  position: absolute;
  top: 0;
  left: 0;
}

@media (max-width: 1460px) {
  .station {
    max-width: 280px;
  }
}

@media (max-width: 768px) {
  .station {
    max-width: 100%;

    &-img {
      width: 100%;
      height: auto;
    }

    &-name {
      padding-right: 120px;
    }
  }
}

@media (min-width: 1940px) {
  .station {
    max-width: 100%;
  }
  .station-img {
    width: 450px;
    height: 280px;
  }
  .station-name {
    font-size: 0.8vw;
  }
}
</style>