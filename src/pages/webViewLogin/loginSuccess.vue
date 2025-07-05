<template>
  <view class="continaer">
    <navigationBar :background="'transparent'" title="授权成功" fixed="fixed" />
    <image
      src="https://oss-test.qieziyk.com/project/customer-wechat-applet/login-success/login-success-bg.png"
      class="login-bg"
    />
    <view class="content">
      <image
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/login-success/login-success-icon.png"
        class="login-icon"
      />
      <view class="success-title">您已授权成功</view>
      <view class="success-text">找培训机构，上茄子有课</view>
      <view class="success-button" @click="backPage">{{ count }}秒后自动返回</view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { onLoad } from '@dcloudio/uni-app'
import { onUnmounted, ref } from 'vue'

const count = ref(3)
const timer = ref<any>(null)
const pagesUrl = ref('')

const backPage = () => {
  clearInterval(timer.value)
  timer.value = null
  if (pagesUrl.value.includes('/index/my')) {
    uni.switchTab({
      url: pagesUrl.value,
      success: () => {
        uni.removeStorageSync('pageInfo')
      },
    })
  } else {
    uni.redirectTo({
      url: pagesUrl.value,
      success: () => {
        uni.removeStorageSync('pageInfo')
      },
    })
  }
}

onLoad((option: any) => {
  if (option.state) {
    pagesUrl.value = uni.getStorageSync(option.state)
  }
  timer.value = setInterval(() => {
    if (count.value > 0) {
      count.value--
    } else {
      clearInterval(timer.value)
      timer.value = null
      if (pagesUrl.value.includes('/index/my')) {
        uni.switchTab({
          url: pagesUrl.value,
          success: () => {
            uni.removeStorageSync('pageInfo')
          },
        })
      } else {
        uni.navigateTo({
          url: pagesUrl.value,
          success: () => {
            uni.removeStorageSync('pageInfo')
          },
        })
      }
    }
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer.value)
  timer.value = null
})
</script>

<style lang="scss" scoped>
.continaer {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
  .login-bg {
    width: 100%;
    height: 708rpx;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
  }
  .content {
    margin-top: 361rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    .login-icon {
      width: 400rpx;
      height: 400rpx;
    }
    .success-title {
      margin-top: 40rpx;
      font-weight: normal;
      font-size: 36rpx;
      color: #13111a;
      line-height: 50rpx;
    }
    .success-text {
      margin-top: 8rpx;
      font-weight: 400;
      font-size: 24rpx;
      color: #999999;
      line-height: 34rpx;
    }
    .success-button {
      width: 459rpx;
      height: 88rpx;
      margin-top: 176rpx;
      background: #8041e6;
      border-radius: 44rpx 44rpx 44rpx 44rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 400;
      font-size: 32rpx;
      color: #ffffff;
    }
  }
}
</style>
