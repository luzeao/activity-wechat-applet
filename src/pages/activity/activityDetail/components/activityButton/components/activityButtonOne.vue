<template>
  <view class="activity-button">
    <view class="button" :style="{ backgroundColor: color }" @click="handleBuy">{{
      activityModule.mainButtonText
    }}</view>
  </view>
</template>

<script setup lang="ts">
import { inject } from 'vue'

const props = defineProps<{
  activityModule: any
  color: string
}>()

const buyHandler: any = inject('buyHandler')
const { color = '#8041e6' } = props
const handleBuy = () => {
  buyHandler({ type: 'buy' })
}
</script>

<style lang="scss" scoped>
.activity-button {
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  bottom: 0;
  left: 0;
  background-color: #fff;
  padding-bottom: 50rpx;
  padding-top: 20rpx;
  z-index: 10;

  .button {
    width: 90%;
    height: 80rpx;
    background: #8041e6;
    border-radius: 40rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    color: #fff;
    font-weight: bold;
  }
}
</style>
