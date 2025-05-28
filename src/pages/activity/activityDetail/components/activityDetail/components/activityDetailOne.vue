<template>
  <view class="activity-detail">
    <view class="image-list">
      <Limage
        src="https://oss.qieziyk.com/project/customer-wechat-applet/my/expertInviteCard.png"
        mode="widthFix"
        v-for="item in 2"
        :key="item"
      ></Limage>
    </view>
  </view>
</template>

<script setup lang="ts">
defineProps<{
  activityId: string
}>()
</script>

<style lang="scss" scoped>
.activity-detail {
  width: 100vw;
  margin-bottom: 27rpx;
  .image-list {
    width: 100%;
    image {
      margin-top: -5rpx;
    }
  }
}
</style>
