<template>
  <view class="weekly-calendar">
    <view class="current-date"> {{ currentDate.format('YYYY.MM') }} </view>
    <view class="weekly-group flex">
      <view
        class="week-display"
        @touchstart="handleTouchStart"
        @touchend="handleTouchEnd"
        @touchmove="handleTouchMove"
        :animation="animationData"
      >
        <view
          v-for="(day, index) in currentWeek"
          :key="index"
          class="week-li flex flex-col items-center justify-center"
          @click="onClick(day)"
        >
          <view class="month">{{ day.format('ddd') }}</view>
          <view :class="['day flex items-center justify-center', day.isSame(activeDay, 'day') && 'active']">{{
            day.format('DD')
          }}</view>
          <view class="seat today" v-if="day.isSame(dayjs(), 'day')"></view>
          <view class="seat" v-else></view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import dayjs from 'dayjs'

import updateLocale from 'dayjs/plugin/updateLocale'

dayjs.extend(updateLocale)
dayjs.updateLocale('en', {
  weekdaysShort: ['日', '一', '二', '三', '四', '五', '六'],
  weekStart: 1,
})

// 初始化当前周的第一天（周一）
const currentWeek = ref<any>([])
const currentDate = ref<any>(dayjs()) // 添加当前日期变量

const activeDay = ref(dayjs())
console.log('activeDay', activeDay.value)

let startX = 0
const animationData = ref()

const animation = uni.createAnimation({
  duration: 300,
  timingFunction: 'ease',
})

const onClick = (day: any) => {
  console.log('点击了日期', day)
  activeDay.value = day
}

const generateWeek = (startDay: Date | string) => {
  return Array.from({ length: 7 }, (_, i) => dayjs(startDay).add(i, 'day'))
}

const updateWeek = (startDay: Date | string) => {
  currentWeek.value = generateWeek(startDay)
  currentDate.value = startDay // 更新当前日期为当前周的第一天
}

const prevWeek = () => {
  const newStartDay = currentWeek.value[0].subtract(7, 'day')
  updateWeek(newStartDay)
}

const nextWeek = () => {
  const newStartDay = currentWeek.value[0].add(7, 'day')
  updateWeek(newStartDay)
}

const handleTouchStart = (event: any) => {
  startX = event.touches[0].pageX
}

const handleTouchMove = (event: any) => {
  const endX = event.touches[0].clientX
  const deltaX = startX - endX
  sildeAnimation(deltaX)
}

const handleTouchEnd = (event: any) => {
  sildeAnimation(0)
  const endX = event.changedTouches[0].pageX
  const deltaX = startX - endX

  if (deltaX > 50) {
    // 向右滑动超过50px
    nextWeek()
  } else if (deltaX < -50) {
    // 向左滑动超过50px
    prevWeek()
  }
}

const sildeAnimation = (x: number) => {
  animation.translateX(-x).step()

  animationData.value = animation.export()
}

onMounted(() => {
  const startOfDay: any = dayjs().startOf('week') // 获取当前周的周一
  updateWeek(startOfDay)
})
</script>

<style scoped lang="scss">
.weekly-calendar {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx 48rpx 8rpx;

  width: 100%;
  border-radius: 24rpx 24rpx 24rpx 24rpx;
  overflow: auto;
  color: #13111a;
  background: white;
}

.weekly-group {
  align-items: center;
  justify-content: space-between;
  width: 100%;
  overflow: hidden;
}

.week-display {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  margin: 10px 0;
  width: 100%;
}

.week-li {
  font-size: 28rpx;
  .month {
    margin-bottom: 28rpx;
    width: 24rpx;
    height: 34rpx;
    font-size: 24rpx;
    color: #5c5869;
  }
  .day {
    flex: 0 0 auto;
    border-radius: 5px;
    width: 56rpx;
    height: 56rpx;
    background: white;
    border-radius: 50%;
    text-align: center;
    scroll-snap-align: center;

    &.active {
      color: white;
      background: $uni-color-primary;
    }
  }

  .seat {
    margin-top: 8rpx;
    width: 8rpx;
    height: 8rpx;
    border-radius: 50%;
  }

  .today {
    background: $uni-color-primary;
  }
}

.current-date {
  margin-top: 10px;
  font-size: 36rpx;
  font-weight: bold;
}
</style>
