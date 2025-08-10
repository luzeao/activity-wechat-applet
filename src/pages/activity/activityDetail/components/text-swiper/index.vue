<template>
  <swiper
    class="swiper"
    circular
    vertical
    autoplay
    :indicator-dots="indicatorDots"
    :interval="interval"
    :duration="duration"
    :display-multiple-items="multiple"
  >
    <swiper-item v-for="(item, index) in list" :key="index">
      <view class="swiper-item-content" :style="{ justifyContent: jc }">
        <slot :item="item" name="item"></slot>
      </view>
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
  multiple?: number
  vertical?: boolean
}>()

const { list, interval = 2000, duration = 500, indicatorDots = false, jc = 'flex-start', multiple = 1 } = props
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
    .swiper-item-content {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
  }
}
</style>
