<template>
  <view class="activity-button">
    <view class="button" @click="handleBuy">{{ activityModule.mainButtonText }}</view>
  </view>
</template>

<script setup lang="ts">
import { inject } from 'vue'

defineProps<{
  activityModule: any
}>()

const buyHandler: any = inject('buyHandler')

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
