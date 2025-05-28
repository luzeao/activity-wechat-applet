<template>
  <view class="activity-button">
    <view class="button">立即购买</view>
  </view>
</template>

<script setup lang="ts">
defineProps<{
  activityId: string
}>()
</script>

<style lang="scss" scoped>
.activity-button {
  width: 100vw;
  height: 120rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  bottom: 0;
  left: 0;
  background-color: #fff;
  padding-bottom: 20rpx;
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
