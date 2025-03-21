<template>
  <view class="personal-info">
    <!-- 设置列表 -->
    <view class="settings-list">
      <view class="setting-item" @tap="handleClearCache">
        <view class="label">
          <image
            class="icon"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/clear.svg"
            mode="widthFix"
          />
          <text class="text">清除缓存</text>
        </view>
        <uni-icons type="right" size="28rpx" color="rgb(199, 194, 202)"></uni-icons>
      </view>

      <view class="setting-item" @tap="handleLogout">
        <view class="label">
          <image
            class="icon"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/loginOut.svg"
            mode="widthFix"
          />
          <text class="text">退出登录</text>
        </view>
        <uni-icons type="right" size="28rpx" color="rgb(199, 194, 202)"></uni-icons>
      </view>
    </view>

    <!-- 底部协议 -->
    <view class="agreement-info">
      <text
        class="agreement-text"
        @click="navigateToPath('隐私协议', 'https://customer-applet-api.qieziyk.com/protocol/privacy_agreement.htm')"
        >《隐私协议》</text
      >
      <text
        class="agreement-text"
        @click="navigateToPath('用户协议', 'https://customer-applet-api.qieziyk.com/protocol/user_agreement.htm')"
        >《用户协议》</text
      >
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAccountStore } from '@/stores'

/**
 * 跳转页面
 * @param title 页面标题
 * @param src 页面地址
 */
const navigateToPath = (title: string, src: string) => {
  uni.navigateTo({
    url: `/pages/my/systemsetting/outLine?title=${title}&src=${src}`,
  })
}

// 清除缓存
const handleClearCache = () => {
  uni.showModal({
    title: '提示',
    content: '确定要清除缓存吗？',
    success: (res) => {
      if (res.confirm) {
        // uni.clearStorageSync()
        const storageInfo = uni.getStorageInfoSync()
        const keys = storageInfo.keys
        const keysToKeep = ['token']
        // 过滤掉需要保留的键
        const keysToRemove = keys.filter((key) => !keysToKeep.includes(key))

        // 清除剩余的键
        keysToRemove.forEach((key) => {
          uni.removeStorageSync(key)
        })
        uni.showLoading({ title: '清除中...' })
        setTimeout(() => {
          uni.hideLoading()
          uni.showToast({ title: '清除成功' })
        }, 1000)
      }
    },
  })
}

/**
 * 退出登录
 */
const handleLogout = async () => {
  const { signOut } = useAccountStore()
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: async (res: UniApp.ShowModalRes) => {
      if (res.confirm) {
        signOut()
        // 跳转到登录页
        uni.reLaunch({ url: '/pages/index/index' })
      }
    },
  })
}
</script>

<style lang="scss">
.personal-info {
  min-height: 100vh;
  background-color: #fff;
}

.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 88rpx;
  background-color: #fff;
  display: flex;
  align-items: center;
  padding: 0 30rpx;
  z-index: 100;

  .back-icon {
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
  }

  .title {
    flex: 1;
    text-align: center;
    font-size: 32rpx;
    font-weight: 500;
  }

  .more-icon {
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
}

.settings-list {
  //   margin-top: 108rpx;
  background-color: #fff;

  .setting-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 40rpx 0;
    margin: 0 30rpx;

    .label {
      display: flex;
      align-items: center;
      gap: 16rpx;

      .icon {
        width: 36rpx;
      }

      .text {
        font-size: 28rpx;
        color: #0d0919;
      }
    }

    &:not(:last-child) {
      border-bottom: 2rpx solid #f8f7fa;
    }

    &:active {
      background-color: #f5f5f5;
    }
  }
}

.agreement-info {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 160rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .agreement-text {
    font-size: 24rpx;
    color: #0d0919;
    line-height: 2;
  }
}

// 需要在项目中引入字体图标
.iconfont {
  font-family: 'iconfont';

  &.icon-back:before {
    content: '\e600';
  }

  &.icon-right:before {
    content: '\e601';
  }

  &.icon-more:before {
    content: '\e602';
  }
}
</style>
