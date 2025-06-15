<template>
  <view
    class="activity-title"
    :style="{
      color: activityModule.activityTitleFontColor,
      fontSize: activityModule.activityTitleFontSize * 2 + 'rpx',
      fontWeight: activityModule.activityTitleFontWeight,
    }"
  >
    {{ activityModule.activityTitle }}
  </view>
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
  background-color: #fff;
  border-radius: 16rpx 16rpx 16rpx 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 40rpx;
  color: #8041e6;
  margin-bottom: 40rpx;
  padding: 20rpx;
  text-align: center;
}
</style>
