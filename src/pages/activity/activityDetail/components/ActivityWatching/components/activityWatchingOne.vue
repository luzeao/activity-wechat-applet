<template>
  <view class="watching-component">
    <view class="watching-content">
      <!-- 数据统计部分 -->
      <view class="stats-container">
        <view class="stat-item">
          <view class="stat-value">{{ watchData.browseQuantity }}</view>
          <view class="stat-label">已浏览</view>
        </view>
        <view class="stat-item">
          <view class="stat-value">{{ watchData.registeredQuantity }}</view>
          <view class="stat-label">已报名</view>
        </view>
        <view class="stat-item">
          <view class="stat-value">{{ watchData.shareQuantity }}</view>
          <view class="stat-label">已分享</view>
        </view>
        <view class="stat-item">
          <view class="stat-value">{{ watchData.lotteryQuantity }}</view>
          <view class="stat-label">已抽奖</view>
        </view>
      </view>

      <!-- 已购买头像 -->
      <view class="purchased-avatar" v-if="isNotEmpty(watchData.processAvatarUrls)">
        <view
          class="avatar-item"
          v-for="(item, index) in watchData.processAvatarUrls.length > 6
            ? watchData.processAvatarUrls.slice(0, 6)
            : watchData.processAvatarUrls"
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
import { ActivityProcessInfoVo } from '@/https/activity/index.d'
import { getActivityProcessRecordAPI } from '@/https/activity'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { isNotEmpty } from '@/utils/common'

// 定义组件接收的属性
const props = defineProps({
  activityId: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    required: true,
  },
})

// 围观区域数据
const watchData = ref<ActivityProcessInfoVo>({} as ActivityProcessInfoVo)
const scrollAvatar = ref<any[]>([])
const moveFlag = ref(false)
const animateFlag = ref(false)
const displayAvatars = ref<any[]>([]) // 新增用于显示的数组
const timer = ref<any>(null)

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

const getWatchData = async () => {
  const res = await getActivityProcessRecordAPI(props.activityId)
  watchData.value = res
  scrollAvatar.value = res.processAvatarUrls.slice(6, -1).map((item: any, index: number) => {
    return {
      id: index + 1,
      src: item,
    }
  })
  // 初始化显示数组
  displayAvatars.value = [...scrollAvatar.value]
  if (timer.value) {
    clearInterval(timer.value)
    timer.value = null
  }
  timer.value = setInterval(() => {
    if (displayAvatars.value.length <= 6) return
    // 确保上一次动画完全结束
    if (!moveFlag.value && !animateFlag.value) {
      moveFlag.value = true
      animateFlag.value = true
    }
  }, 3000)
}

watch(
  () => props.activityId,
  () => {
    getWatchData()
  },
  {
    deep: true,
    immediate: true,
  },
)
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
  margin-top: 20rpx;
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
      color: v-bind(color);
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
    vertical-align: top;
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
