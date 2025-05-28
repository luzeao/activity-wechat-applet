<template>
  <view class="watching-component">
    <view class="watching-content">
      <!-- 数据统计部分 -->
      <view class="stats-container">
        <view class="stat-item">
          <view class="stat-value">{{ watchData.watchNum }}</view>
          <view class="stat-label">已浏览</view>
        </view>
        <view class="stat-item">
          <view class="stat-value">{{ watchData.purchasedNum }}</view>
          <view class="stat-label">已报名</view>
        </view>
        <view class="stat-item">
          <view class="stat-value">{{ watchData.shareNum }}</view>
          <view class="stat-label">已分享</view>
        </view>
        <view class="stat-item">
          <view class="stat-value">{{ watchData.prizeDrawNum }}</view>
          <view class="stat-label">已抽奖</view>
        </view>
      </view>

      <!-- 已购买头像 -->
      <view class="purchased-avatar">
        <view
          class="avatar-item"
          v-for="(item, index) in watchData.purchased.length > 6
            ? watchData.purchased.slice(0, 6)
            : watchData.purchased"
          :key="index"
        >
          <Limage :src="item" type="user" />
        </view>
      </view>
      <!-- 围观头像 -->
      <view class="watching-avatar" v-if="scrollAvatar.length <= 6">
        <view class="avatar-item" v-for="(item, index) in scrollAvatar" :key="index">
          <Limage :src="item.src" type="user" />
        </view>
      </view>
      <!-- 围观头像滚动 -->
      <view class="scroll-avatar" v-if="displayAvatars.length > 6">
        <view class="avatar-item-scroll"> ··· </view>
        <view class="avatar-item-scroll-container" :class="{ 'move-flag': moveFlag }">
          <view class="avatar-list" :class="{ 'move-flag': moveFlag }">
            <view
              v-for="(item, index) in visibleAvatars"
              :key="index"
              :class="['avatar-wrapper', { 'fade-out': index === 0 && moveFlag }]"
            >
              <Limage :src="item.src" type="user" />
            </view>
          </view>
          <view
            class="next-avatar"
            :class="{ 'fade-in': moveFlag }"
            :data-type="'next-avatar'"
            @animationend="handleAnimationEnd"
          >
            <view class="image">
              <Limage :src="nextAvatar.src" type="user" />
            </view>
            <view class="border"></view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'

// 定义组件接收的属性
defineProps({
  activityId: {
    type: String,
    required: true,
  },
})

// 围观区域数据
const watchData = ref({
  purchased: [
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  ],
  watching: [
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/cy.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/gr.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/kcb.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/xt.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/scan.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/dd.svg',
  ],

  watchNum: 2589,
  purchasedNum: 1589,
  shareNum: 989,
  prizeDrawNum: 1222,
})

const scrollAvatar = ref<any[]>([])
const moveFlag = ref(false)
const animateFlag = ref(false)
const displayAvatars = ref<any[]>([]) // 新增用于显示的数组

watch(
  watchData,
  (newVal) => {
    scrollAvatar.value = newVal.watching.map((item: any, index: number) => {
      return {
        id: index + 1,
        src: item,
      }
    })
    // 初始化显示数组
    displayAvatars.value = [...scrollAvatar.value]
  },
  {
    immediate: true,
    deep: true,
  },
)

const visibleAvatars: any = computed(() => {
  return displayAvatars.value.slice(0, 5)
})

const nextAvatar: any = computed(() => {
  return displayAvatars.value[5]
})

const handleAnimationEnd = (e: any) => {
  // 使用 dataset 来判断元素类型
  if (!animateFlag.value || e.target.dataset.type !== 'next-avatar') return

  nextTick(() => {
    moveFlag.value = false
    animateFlag.value = false

    // 更新数组
    const firstItem = displayAvatars.value[0]
    displayAvatars.value = [...displayAvatars.value.slice(1), firstItem]
  })
}

onMounted(() => {
  setInterval(() => {
    if (displayAvatars.value.length <= 6) return
    // 确保上一次动画完全结束
    if (!moveFlag.value && !animateFlag.value) {
      moveFlag.value = true
      animateFlag.value = true
    }
  }, 3000)
})
</script>

<style lang="scss" scoped>
.watching-component {
  width: 710rpx;
  height: 387rpx;
  box-sizing: border-box;
  overflow: hidden;
  position: relative;
  margin: 0 auto;
  border-radius: 16rpx;
  background: #fff;
  margin-bottom: 20rpx;
  .watching-bg {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    background-color: #fff;
  }
}
.watching-content {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
}

// 数据统计样式
.stats-container {
  display: flex;
  justify-content: space-around;
  padding: 20rpx 0;

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;

    .stat-value {
      font-weight: bold;
      font-size: 40rpx;
      color: #8041e6;
    }

    .stat-label {
      font-weight: 400;
      font-size: 28rpx;
      color: #666666;
      margin-top: 8rpx;
    }
  }
}

// 已购买头像
.purchased-avatar {
  width: 90%;
  margin: 20rpx auto;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 20rpx;
  .avatar-item {
    width: 90rpx;
    height: 90rpx;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
  }
}
// 围观头像
.watching-avatar {
  width: 90%;
  margin: 20rpx auto;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 20rpx;
  .avatar-item {
    width: 90rpx;
    height: 90rpx;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
  }
}
.scroll-avatar {
  width: 90%;
  height: 90rpx;
  margin: 20rpx auto;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 20rpx;

  .avatar-item-scroll {
    width: 90rpx;
    height: 90rpx;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
    background: #f2ebfd;
    font-size: 50rpx;
    color: #8041e6;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .avatar-item-scroll-container {
    flex: 1;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    position: relative;
    height: 90rpx;
    overflow: visible;
    padding-right: 90rpx;

    .avatar-list {
      width: 100%;
      display: flex;
      gap: 20rpx;
      position: relative;

      &.move-flag {
        .avatar-wrapper {
          transition: transform 1s linear;
          transform: translateX(-110rpx);

          &.fade-out {
            opacity: 0;
            transition:
              opacity 1s linear,
              transform 1s linear;
          }
        }
      }
    }
    .avatar-wrapper {
      width: 90rpx;
      height: 90rpx;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
      transform: translateX(0);
      opacity: 1;
    }

    .next-avatar {
      position: absolute;
      right: 90rpx;
      top: 0;
      width: 90rpx;
      height: 90rpx;
      border-radius: 50%;
      opacity: 0;
      transform: scale(0);
      .image {
        width: 90rpx;
        height: 90rpx;
        border-radius: 50%;
        overflow: hidden;
      }
      .border {
        position: absolute;
        top: 0;
        left: 0;
        width: 91rpx;
        height: 91rpx;
        border: 1px dashed red;
        border-radius: 50%;
        animation: rotate 4s linear forwards infinite;
      }

      &.fade-in {
        animation: slideIn 1s linear forwards;
      }
    }
  }
}

@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: scale(0);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes slideIn {
  0% {
    opacity: 0;
    transform: scale(0);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes rotate {
  0% {
    transform: rotate3d(0, 0, 1, 0deg);
  }
  100% {
    transform: rotate3d(0, 0, 1, 360deg);
  }
}
</style>
