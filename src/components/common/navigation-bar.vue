<template>
  <view class="headWrapper" :class="{ fixed }" :style="{ height: statusBarHeight + navHeight + 'px', background }">
    <view :class="['fixed', { isFiexdShadow: isFiexdShadow }]">
      <!-- 状态栏 -->
      <view class="status_bar" :style="{ height: statusBarHeight + 'px' }"></view>
      <!-- 导航栏 -->
      <view class="nav_bar" :style="{ height: navHeight + 'px' }">
        <slot v-if="$slots.default"></slot>
        <!-- 带标题的自定义头 -->
        <view v-else class="detail_head" :style="{ width: publicWidthInfo.width }">
          <view class="left_icon" v-if="isShowBack">
            <image
              class="left_icon_back"
              mode="widthFix"
              src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_more_black.png"
              @click="onBackClick"
            ></image>
            <view class="left_icon_line"></view>
            <image
              class="left_icon_home"
              mode="widthFix"
              src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_home.png"
              @click="onHomeClick"
            ></image>
          </view>
          <view class="title" :style="{ width: publicWidthInfo.titleWidth }">{{ title }}</view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  props: {
    background: {
      type: String,
      default: 'transparent',
    },
    fixed: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      statusBarHeight: '', //状态栏高度
      navHeight: '', //文本内容高度
      publicWidthInfo: {},
      isFiexdShadow: false,
      isShowBack: false,
    }
  },
  created() {
    this.getSysInfo()
    this.setShowBtn()
  },
  mounted() {
    uni.$on('onPageScroll', (data) => {
      //监听页面滚动后给自定义头部背景设置为白色
      if (data <= 10) {
        this.isFiexdShadow = false
      } else {
        this.isFiexdShadow = true
      }
    })
  },
  onUnload() {
    uni.$off('onPageScroll')
  },
  methods: {
    setShowBtn() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        this.isShowBack = false
      } else {
        this.isShowBack = true
      }
    },
    onBackClick() {
      uni.navigateBack()
    },
    onHomeClick() {
      uni.switchTab({
        url: '/pages/index/index',
      })
    },
    getSysInfo() {
      let that = this
      if (uni.getMenuButtonBoundingClientRect) {
        // 获取胶囊信息
        let menuButtonInfo = uni.getMenuButtonBoundingClientRect()
        uni.getSystemInfo({
          success(res) {
            const { windowWidth, windowHeight } = uni.getSystemInfoSync() // 获取屏幕信息
            // 状态栏高度
            let statusBarHeight = res.statusBarHeight
            that.statusBarHeight = statusBarHeight

            // 导航栏高度
            let navHeight = menuButtonInfo.height + (menuButtonInfo.top - statusBarHeight) * 2
            that.navHeight = navHeight

            // 计算导航栏右边距(胶囊宽度+胶囊距离屏幕右边距离)
            // 胶囊宽度
            let capsuleWidth = menuButtonInfo.width
            // 胶囊离屏幕右边距离
            let capsuleRight = windowWidth - menuButtonInfo.right
            let capsuleAll = capsuleWidth + capsuleRight
            that.publicWidthInfo = {
              width: windowWidth - capsuleWidth - capsuleRight - capsuleRight + 'px',
              titleWidth: windowWidth - capsuleAll - capsuleAll + 'px',
              iconWidth: capsuleWidth - 30 + 'px',
            }
          },
        })
      }
    },
  },
}
</script>

<style scoped lang="scss">
.nav_bar {
  display: flex;
  align-items: center;
}

.fixed {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  z-index: 999;
}

.isFiexdShadow {
  background: #fff;
  box-shadow: 0 8rpx 20rpx 0rpx rgba(0, 0, 0, 0.08);
}

.detail_head {
  display: flex;
  .left_icon {
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    left: 14rpx;
    bottom: 12rpx;
    width: 174rpx;
    height: 64rpx;
    background: rgba(255, 255, 255, 0.6);
    border-radius: 50rpx;
    border: 2rpx solid rgba(151, 151, 151, 0.2);
    &_back {
      width: 36rpx;
      height: 36rpx;
      transform: rotate(180deg);
    }
    &_home {
      width: 41rpx;
      height: 40rpx;
    }
    &_line {
      width: 2rpx;
      height: 37rpx;
      margin: 0 24rpx;
      background: rgba(0, 0, 0, 0.2);
    }
  }

  .title {
    position: absolute;
    left: 50%;
    bottom: 24rpx;
    margin: 0 auto;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 600;
    font-size: 32rpx;
    color: #333333;
    line-height: 44rpx;
    text-align: center;
    transform: translate(-50%, 0);
  }
}
</style>
