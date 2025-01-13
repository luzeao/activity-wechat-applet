<template>
  <view class="success-page">
    <view class="success-card">
      <!-- 成功图标 -->
      <text class="title">支付成功</text>

      <view class="success-icon">
        <image src="@/assets/images/success.png" mode="aspectFit"></image>
      </view>

      <button class="primary-btn" @tap="viewRecord">{{ text }}</button>
      <button v-if="SharedWorker === true" class="secondary-btn" @tap="stayOnPage">留在活动页</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
const text = ref('查看更多活动')
const SharedWorker = ref(false)
onLoad((options: any) => {
  console.log(options, 'options')
  text.value = options.text || '查看更多活动'
  SharedWorker.value = options?.SharedWorker === 'true' || options?.SharedWorker === true
  console.log(SharedWorker.value, 'SharedWorker.value')
})
const viewRecord = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}

const stayOnPage = () => {
  uni.navigateBack({
    delta: 1,
  })
}
</script>

<style lang="scss">
.success-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
}

.success-card {
  background: #fff;
  padding: 64rpx;
  border-radius: 32rpx;
  text-align: center;
  width: 85%;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.success-icon {
  width: 160rpx;
  height: 160rpx;
  margin: 0 auto 48rpx;

  image {
    width: 100%;
    height: 100%;
  }
}

.title {
  display: block;
  font-size: 48rpx;
  color: #333;
  margin-bottom: 64rpx;
  font-weight: 500;
}

.primary-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  border: none;
  border-radius: 44rpx;
  background: #7c4dff;
  color: #fff;
  font-size: 32rpx;
  margin-bottom: 32rpx;

  &::after {
    border: none;
  }
}

.secondary-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  border: none;
  background: none;
  color: #666;
  font-size: 32rpx;

  &::after {
    border: none;
  }
}
</style>
