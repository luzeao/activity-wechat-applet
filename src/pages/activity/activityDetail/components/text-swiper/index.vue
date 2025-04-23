<template>
  <swiper
    class="swiper"
    circular
    :indicator-dots="indicatorDots"
    autoplay
    :interval="interval"
    :duration="duration"
    disable-touch
    vertical
  >
    <swiper-item v-for="(item, index) in list" :key="index" :style="{ justifyContent: jc }">
      <slot :item="item" name="item"></slot>
    </swiper-item>
  </swiper>
</template>

<script lang="ts" setup>
const props = defineProps<{
  list: any[]
  interval?: number
  duration?: number
  indicatorDots?: boolean
  jc?: string
}>()

const { list, interval = 3000, duration = 2000, indicatorDots = false, jc = 'flex-start' } = props
</script>

<style lang="scss" scoped>
.swiper {
  width: 100%;
  height: 100%;
  swiper-item {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
