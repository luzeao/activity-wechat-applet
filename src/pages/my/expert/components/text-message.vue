<template>
  <view class="message-view h-full">
    <view class="top">
      <view class="des des-color" style="margin-bottom: 8rpx">为了保障您的账户安全</view>
      <view class="title">操作前需要验证身份</view>
    </view>

    <view class="send-code flex items-center justify-between">
      <view class="flex items-center">
        <image src="@/assets/icons/phone.svg" style="width: 64rpx; height: 64rpx" />
        <view style="margin-left: 28rpx">
          <view class="phone-number title">138******48</view>
          <view class="phone-des des-color">点击发送验证码</view>
        </view>
      </view>
      <image src="@/assets/icons/arrow.svg" style="width: 32rpx; height: 32rpx" />
    </view>

    <view class="input-code"></view>

    <view class="footer">
      <view class="btn" @click="onClick">确认并继续</view>
    </view>
  </view>
</template>

<script setup lang="ts">
const emits = defineEmits(['next'])
const onClick = () => {
  console.log('onClick')
  emits('next')
}
</script>

<style scoped lang="scss">
.message-view {
  margin-top: 122rpx;
  padding: 0 56rpx;
}

.des-color {
  color: #5c5869;
}

.title {
  font-size: 40rpx;
  font-weight: 500;
}

.send-code {
  margin-top: 52rpx;
  padding: 0 44rpx;
  width: 638rpx;
  height: 188rpx;
  border-radius: 24rpx;
  background: white;
}

.phone-number {
  margin-bottom: 10rpx;
  height: 56rpx;
  font-weight: 600;
}

.footer {
  margin-top: 52rpx;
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
    font-size: 28rpx;
  }
}
</style>
