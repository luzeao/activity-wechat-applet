<template>
  <view class="title-module">
    <image class="title-module-bg" :src="titleModule.titleBarStylePicture" />
    <view class="left">
      <view class="title">价格栏标题</view>
      <view class="price">
        <view class="price-text">￥{{ titleModule.activityPrice }} <span style="font-size: 32rpx">起</span></view>
      </view>
    </view>
    <view
      class="right"
      :style="{ color: titleModule.countdownBackgroundColor }"
      v-if="titleModule.activityEndCountdownEnabled || titleModule.activityStartCountdownEnabled"
    >
      {{ titleModule.activityEndCountdownEnabled ? '距离活动结束' : '距离活动开始' }}
      <view class="title-module-count" :style="{ color: titleModule.countdownBackgroundColor }">
        <span
          class="num-card"
          :style="{ backgroundColor: titleModule.countdownBackgroundColor, color: titleModule.countdownFontColor }"
          >{{ time.day }}</span
        >

        天
        <span
          class="num-card"
          :style="{ backgroundColor: titleModule.countdownBackgroundColor, color: titleModule.countdownFontColor }"
          >{{ padZero(time.hour) }}</span
        >
        :
        <span
          class="num-card"
          :style="{ backgroundColor: titleModule.countdownBackgroundColor, color: titleModule.countdownFontColor }"
          >{{ padZero(time.minute) }}</span
        >
        :
        <span
          class="num-card"
          :style="{ backgroundColor: titleModule.countdownBackgroundColor, color: titleModule.countdownFontColor }"
          >{{ padZero(time.second) }}</span
        >
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { ref, watch } from 'vue'

const props = defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})

// 补零函数，小于10的数字前面补0
const padZero = (num: number): string => {
  return num < 10 ? `0${num}` : `${num}`
}

// 活动标题模板数据
const titleModule = ref<any>({})
const timeTimer = ref<any>(null) // 倒计时计时器

// 计算剩余时间
const calculateTimeRemaining = (targetDateStr: string) => {
  if (!targetDateStr) return { day: 0, hour: 0, minute: 0, second: 0 }

  // 处理日期格式，确保兼容iOS
  // iOS支持的格式: "yyyy/MM/dd"、"yyyy/MM/dd HH:mm:ss"、"yyyy-MM-dd"、"yyyy-MM-ddTHH:mm:ss"
  let formattedDateStr = targetDateStr
  // 检测格式为 "yyyy-MM-dd HH:mm:ss" 格式，转换为 "yyyy-MM-ddTHH:mm:ss"
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(targetDateStr)) {
    formattedDateStr = targetDateStr.replace(' ', 'T')
  }

  const targetDate = new Date(formattedDateStr).getTime()
  // 如果日期解析失败，尝试手动解析
  if (isNaN(targetDate)) {
    // 尝试手动解析日期时间
    const parts = targetDateStr.split(/[- :]/g)
    if (parts.length >= 6) {
      // parts[0]=年, parts[1]=月, parts[2]=日, parts[3]=时, parts[4]=分, parts[5]=秒
      const year = parseInt(parts[0])
      const month = parseInt(parts[1]) - 1 // 月份从0开始
      const day = parseInt(parts[2])
      const hour = parseInt(parts[3])
      const minute = parseInt(parts[4])
      const second = parseInt(parts[5])
      const manualDate = new Date(year, month, day, hour, minute, second).getTime()

      if (!isNaN(manualDate)) {
        const now = new Date().getTime()
        const diff = manualDate - now

        if (diff <= 0) {
          return { day: 0, hour: 0, minute: 0, second: 0 }
        }

        // 计算剩余的天、时、分、秒
        const day = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hour = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minute = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        const second = Math.floor((diff % (1000 * 60)) / 1000)

        return { day, hour, minute, second }
      }
    }
    return { day: 0, hour: 0, minute: 0, second: 0 }
  }

  const now = new Date().getTime()
  const diff = targetDate - now

  if (diff <= 0) {
    return { day: 0, hour: 0, minute: 0, second: 0 }
  }

  // 计算剩余的天、时、分、秒
  const day = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hour = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minute = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const second = Math.floor((diff % (1000 * 60)) / 1000)

  return { day, hour, minute, second }
}

const time = computed(() => {
  if (titleModule.value.activityEndCountdownEnabled) {
    return calculateTimeRemaining(titleModule.value.endActivityDate)
  } else if (titleModule.value.activityStartCountdownEnabled) {
    return calculateTimeRemaining(titleModule.value.startActivityDate)
  } else {
    return { day: 0, hour: 0, minute: 0, second: 0 }
  }
})

// 启动倒计时
const startCountDown = () => {
  // 清除之前的计时器
  if (timeTimer.value) {
    clearInterval(timeTimer.value)
  }

  // 每1秒更新一次时间
  timeTimer.value = setInterval(() => {
    // 强制触发计算属性的重新计算
    titleModule.value = { ...titleModule.value }
  }, 1000)
}

onMounted(() => {
  startCountDown()
})

onUnmounted(() => {
  if (timeTimer.value) {
    clearInterval(timeTimer.value)
    timeTimer.value = null
  }
})

watch(
  () => props.activityModule,
  (newVal) => {
    if (newVal) {
      titleModule.value = { ...newVal }
      console.log(titleModule.value)

      startCountDown() // 当活动模块数据更新时，重新启动倒计时
    }
  },
  { deep: true, immediate: true },
)
</script>

<style lang="scss" scoped>
.title-module {
  width: 100vw;
  height: 128rpx;
  display: flex;
  align-items: flex-start;
  padding: 20rpx 20rpx;
  position: relative;
  .title-module-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
  }
  .left {
    height: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    .title {
      font-weight: 400;
      font-size: 24rpx;
      color: #ffffff;
    }
    .price {
      display: flex;
      align-items: center;
      .price-text {
        font-weight: bold;
        font-size: 40rpx;
        color: #ffffff;
      }
      .origin-price {
        font-weight: 400;
        font-size: 28rpx;
        color: #ffffff;
        text-decoration: line-through;
        margin-left: 5rpx;
      }
    }
  }
  .right {
    height: 100%;
    color: #fff;
    font-weight: 400;
    font-size: 24rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    .title-module-count {
      display: flex;
      align-items: center;
      color: #fff;
      .num-card {
        width: 50rpx;
        height: 50rpx;
        background-color: #66cbff;
        border-radius: 10rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 10rpx;
        &:first-child {
          margin-left: 0;
        }
      }
    }
  }
}
</style>
