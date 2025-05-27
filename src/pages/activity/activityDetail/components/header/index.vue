<template>
  <view class="header-container" v-if="isCustomHeader">
    <view class="share">
      <image class="share-icon" src="@/assets/icons/share-icon.png" />
      分享给好友
    </view>
    <view class="browse">
      <view class="avatar-container">
        <image
          v-for="(item, index) in browse.imageList"
          :key="index"
          :src="item"
          class="avatar"
          :style="{ transform: `translateX(${index * -30}rpx)` }"
        />
      </view>
      <view class="browse-num" :style="{ transform: `translateX(${browse.imageList.length * -20}rpx)` }">
        已浏览<span style="color: #ff5858">{{ browse.num }}</span>
      </view>
    </view>
  </view>
</template>活动详情

<script setup lang="ts">
defineProps({
  browse: {
    type: Object,
    default: () => ({
      imageList: [
        'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
      ],
      num: 123,
    }),
  },
  isCustomHeader: {
    type: Boolean,
    default: true,
  },
})
</script>

<style lang="scss">
.header-container {
  width: 100%;
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8rpx;
  padding-left: 30rpx;
  .share {
    display: flex;
    align-items: center;
    height: 64rpx;
    gap: 8rpx;
    font-weight: 400;
    font-size: 24rpx;
    color: #ffffff;
    padding: 0 20rpx;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 32rpx;

    .share-icon {
      width: 32rpx;
      height: 32rpx;
    }
  }
  .browse {
    height: 64rpx;
    display: flex;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 32rpx;
    padding-left: 20rpx;
    .avatar-container {
      display: flex;
      align-items: center;
      .avatar {
        width: 56rpx;
        height: 56rpx;
        border-radius: 50%;
      }
    }
  }
}
</style>
