<template>
  <view class="watching-component">
    <image class="watching-bg" src="" />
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
      <!-- 分割线 -->
      <view class="divider"></view>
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
      <view class="watching-avatar" v-if="watchData.watching.length <= 6">
        <view class="avatar-item" v-for="(item, index) in watchData.watching" :key="index">
          <Limage :src="item.src" type="user" />
        </view>
      </view>
      <!-- 围观头像滚动 -->
      <view class="scroll-avatar" v-if="watchData.watching.length > 6">
        <view class="avatar-item-scroll">
          <image src="https://oss.qieziyk.com/project/customer-wechat-applet/images/timeLine.svg" />
        </view>
        <view
          class="avatar-item"
          v-for="(item, index) in watching"
          :key="index"
          :style="{
            left: item.left + 'rpx',
            opacity: item.opc,
            transition: 'all 1s ease-in-out',
            width: item.width + 'rpx',
            height: item.height + 'rpx',
          }"
        >
          <Limage :src="item.src" type="user" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { localImageUrl } from '@/utils/common'
import { ref, onMounted, watch } from 'vue'

// 定义组件接收的属性
const { watchData } = defineProps({
  watchData: {
    type: Object,
    default: () => ({}),
  },
})
const watching = ref<any[]>([])

watch(
  () => watchData,
  () => {
    if (watchData.watching && watchData.watching.length > 0) {
      watching.value = watchData.watching.map((item: any, index: number) => {
        if (watchData.watching.length > 6) {
          return {
            id: index,
            src: item,
            opc: index >= 5 ? 0 : 1,
            left: index === 0 ? 108 : (index + 1) * 108,
            height: index <= 4 ? 90 : 0,
            width: index <= 4 ? 90 : 0,
          }
        } else {
          return {
            src: item,
          }
        }
      })
    }
  },
  {
    immediate: true,
    deep: true,
  },
)

/**
 * 当动画结束时移除
 * @param index 动画结束的索引
 */
const onAnimationEnd = (index: number) => {
  watching.value.splice(index, 1)
}

let timer: number | null = null

/**
 * 开始动画
 */
const startAnimation = () => {
  if (timer) {
    clearTimeout(timer)
  }
  timer = setTimeout(() => {
    // 更新所有元素的位置
    watching.value.forEach((item, index) => {
      if (index === 0) {
        // 第一个元素
        item.left = 0
        item.opc = 0
        item.width = 0
        item.height = 0
      } else {
        // 其他元素向前移动108rpx
        item.left = item.left - 108
      }
      // 处理第6个元素的特殊效果
      if (index === 5) {
        item.opc = 1
        item.width = 90
        item.height = 90
      }
    })
  }, 1000)
}

onMounted(() => {
  startAnimation()
})
</script>

<style lang="scss" scoped>
.watching-component {
  width: 90%;
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
  position: relative;
  margin: 0 auto;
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
      font-size: 32rpx;
      font-weight: bold;
      color: #fa1d00;
    }

    .stat-label {
      font-size: 24rpx;
      color: #666666;
      margin-top: 5rpx;
    }
  }
}

// 分割线
.divider {
  width: 90%;
  height: 1rpx;
  background-color: #919191;
  margin: 0 auto;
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
  position: relative;
  .avatar-item {
    border-radius: 50%;
    overflow: hidden;
    position: absolute;
    top: 0;
  }
  .avatar-item-scroll {
    position: absolute;
    left: 0;
    top: 0;
    width: 90rpx;
    height: 90rpx;
  }
}
</style>
