<template>
  <view class="success-page">
    <view class="top-box">
      <view class="image-box">
        <image :src="localImageUrl('images/paySuccess.png')" mode="scaleToFill" />
      </view>
      <view class="text">支付成功</view>
    </view>
    <view class="bottom-box">
      <view class="left-btn" @click="viewRecord">更多活动</view>
      <view class="right-btn" @click="goPage">查看报名记录</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { localImageUrl } from '@/utils/common'
const viewRecord = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}

const goPage = () => {
  uni.reLaunch({ url: '/pages/my/voting-details/index' })
}
</script>

<style lang="scss">
.success-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  background-color: #fff;
  .top-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    .image-box {
      width: 226rpx;
      height: 200rpx;
      margin-bottom: 40rpx;
      margin-top: 430rpx;
      image {
        width: 100%;
        height: 100%;
      }
    }
    .text {
      font-size: 34rpx;
      color: #58bf39;
    }
  }
  .bottom-box {
    width: 90%;
    height: 70rpx;
    margin-top: 200rpx;

    font-size: 28rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    .left-btn {
      width: 45%;
      height: 100%;
      background-color: #f8f7fa;
      color: #0d0919;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 48rpx;
    }
    .right-btn {
      width: 50%;
      height: 100%;
      background-color: #8041e6;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-left: 5%;
      border-radius: 48rpx;
    }
  }
}
</style>
