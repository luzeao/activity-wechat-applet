<template>
  <view class="activity-title">活动标题</view>
</template>

<script setup lang="ts">
defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="scss" scoped>
.activity-title {
  width: 710rpx;
  height: 160rpx;
  background-color: #fff;
  border-radius: 16rpx 16rpx 16rpx 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 40rpx;
  color: #8041e6;
  margin-bottom: 40rpx;
}
</style>
