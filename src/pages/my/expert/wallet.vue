<template>
  <view class="wallet-view h-full">
    <view class="top flex items-center justify-between">
      <image class="img" src="@/assets/images/expert-bg.svg" />
      <view>
        <view class="text-label">可用提现余额(元)</view>
        <view class="text-value">132,500.687</view>
      </view>
      <view class="line"></view>
      <view>
        <view class="text-label">昨日回报(元)</view>
        <view class="text-value"> +25.6 </view>
      </view>
    </view>

    <view class="bottom">图表</view>

    <view class="footer">
      <view class="btn" @click="onClick">立即提现</view>
    </view>
  </view>
</template>

<script setup lang="ts">
const onClick = () => {
  uni.navigateTo({
    url: '/pages/my/expert/bankCard',
  })
}
</script>

<style scoped lang="scss">
.wallet-view {
  padding: 0 20rpx;

  .top {
    position: relative;
    height: 192rpx;
    padding: 52rpx 72rpx 52rpx 52rpx;
    .img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
    }

    view {
      color: white;
    }

    .text-value {
      margin-top: 8rpx;
      font-size: 40rpx;
      font-weight: bold;
    }

    .line {
      margin-right: 50rpx;
      height: 100%;
      width: 2px;
      background: #8a7dff;
    }
  }

  .bottom {
    padding: 28rpx 20rpx;
    margin-top: 20rpx;
    height: 656rpx;
    border-radius: 24rpx;
    background: white;
  }

  .footer {
    margin-top: 28rpx;
    width: 100%;
    .btn {
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 520rpx;
      height: 96rpx;
      border-radius: 52rpx;
      background: $uni-color-primary;
      color: white;
      font-family: 28rpx;
    }
  }
}
</style>
