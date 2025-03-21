<template>
  <view class="weekly-calendar">
    <!-- <picker class="current-date" mode="date" fields="month" @change="bindDateChange"> -->
    <view class="current-date" @click="$emit('changeWeek')">
      <view class="flex items-center" style="gap: 8rpx">
        <text>{{ currentDate.format('YYYY.MM') }}</text>
        <image
          src="https://oss.qieziyk.com/project/customer-wechat-applet/images/select.svg"
          mode="aspectFit"
          style="width: 24rpx; height: 10rpx"
        ></image>
      </view>
    </view>
    <!-- </picker> -->
    <view class="weekly-group flex">
      <view
        class="week-display"
        @touchstart="handleTouchStart"
        @touchend="handleTouchEnd"
        @touchmove="handleTouchMove"
        :animation="animationData"
      >
        <view class="week-display week-absolute left">
          <view
            v-for="(day, index) in prevWeekData"
            :key="index"
            :class="`week-li flex flex-col items-center justify-center ${day.isSame(activeDay, 'day') && 'active'}`"
            @click="onClick(day)"
          >
            <view class="month"> 周 {{ day.format('ddd') }}</view>
            <view :class="['day flex items-center justify-center']">{{ day.format('DD') }}</view>
            <view class="seat today" v-if="props.schedule[day.format('YYYY-MM-DD')]"></view>
            <view class="seat" v-else></view>
          </view>
        </view>
        <view
          v-for="(day, index) in currentWeek"
          :key="index"
          :class="`week-li flex flex-col items-center justify-center ${day.isSame(activeDay, 'day') && 'active'}`"
          @click="onClick(day)"
        >
          <view class="month"> 周{{ day.format('ddd') }}</view>
          <view :class="['day flex items-center justify-center']">{{ day.format('DD') }}</view>
          <view class="seat today" v-if="props.schedule[day.format('YYYY-MM-DD')]"></view>
          <view class="seat" v-else></view>
        </view>

        <view class="week-display week-absolute right">
          <view
            v-for="(day, index) in nextWeekData"
            :key="index"
            :class="`week-li flex flex-col items-center justify-center ${day.isSame(activeDay, 'day') && 'active'}`"
            @click="onClick(day)"
          >
            <view class="month"> 周{{ day.format('ddd') }}</view>
            <view :class="['day flex items-center justify-center']">{{ day.format('DD') }}</view>
            <view class="seat today" v-if="props.schedule[day.format('YYYY-MM-DD')]"></view>
            <view class="seat" v-else></view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import dayjs from 'dayjs'
import updateLocale from 'dayjs/plugin/updateLocale'
import { watch } from 'vue'

dayjs.extend(updateLocale)
dayjs.updateLocale('en', {
  weekdaysShort: ['日', '一', '二', '三', '四', '五', '六'],
  weekStart: 7,
})

const props = defineProps({
  schedule: {
    type: Object,
    default: () => {},
  },
  activeDay: null,
})

const emits = defineEmits(['selectDay', 'dateChange', 'changeWeek'])

// 初始化当前周的第一天（周一）
const currentWeek = ref<any>([])
const currentDate = ref<any>(dayjs()) // 添加当前日期变量

const nextWeekData = ref<any>([])
const prevWeekData = ref<any>([])

// const activeDay = ref(dayjs())
let startX = 0
const animationData = ref()

// 滚动的距离
const sildeDistance = ref<number>(300)

const animation = uni.createAnimation({
  duration: 300,
  timingFunction: 'ease',
})

const animationRestore = uni.createAnimation({
  duration: 0,
})

const bindDateChange = (event: any) => {
  const startOfDay: any = dayjs(event.detail.value).startOf('week')
  updateWeek(startOfDay)
  currentDate.value = dayjs(event.detail.value)
  triggerDateChange(event.detail.value)
}

// 触发datechange
const triggerDateChange = (days: Date | string) => {
  // const { startDate, endDate } = getStartAndEndDate(days)
  emits('dateChange', days)
}
const onClick = (day: any) => {
  // activeDay.value = day
  // emits('selectDay', day.format('YYYY-MM-DD'))
  emits('selectDay', day)
}

const generateWeek = (startDay: Date | string) => {
  return Array.from({ length: 7 }, (_, i) => dayjs(startDay).add(i, 'day'))
}

const getStartAndEndDate = (date: Date | string) => {
  let startDate = date ? dayjs(date).startOf('month') : currentDate.value.startOf('month')
  let endDate = date ? dayjs(date).endOf('month') : currentDate.value.endOf('month')

  while (startDate.format('ddd') !== '一') {
    startDate = startDate.subtract(1, 'day')
  }

  while (endDate.format('ddd') !== '日') {
    endDate = endDate.add(1, 'day')
  }
  return { startDate: startDate.format('YYYY-MM-DD'), endDate: endDate.format('YYYY-MM-DD') }
}

const updateWeek = (startDay: Date | string) => {
  sildeAnimationRestore(0) // 重置位置，避免偏移
  currentWeek.value = generateWeek(startDay)
  nextWeekData.value = generateWeek(currentWeek.value[0].add(7, 'day'))
  prevWeekData.value = generateWeek(currentWeek.value[0].subtract(7, 'day'))

  // 可选：仅在需要时触发数据加载
  if (props.schedule[currentWeek.value[0].format('YYYY-MM-DD')] === undefined) {
    triggerDateChange(currentWeek.value[0].format('YYYY-MM-DD'))
  }
}

const prevWeek = () => {
  const newStartDay = currentWeek.value[0].subtract(7, 'day')
  updateWeek(newStartDay)
  currentDate.value = currentWeek.value[0]
}

const nextWeek = () => {
  const newStartDay = currentWeek.value[0].add(7, 'day')
  updateWeek(newStartDay)
  currentDate.value = currentWeek.value[currentWeek.value.length - 1]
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
  // sildeAnimation(0)
  const endX = event.changedTouches[0].pageX
  const deltaX = startX - endX

  // 向右滑动超过50px
  if (deltaX > 50) {
    sildeAnimation(sildeDistance.value)
    setTimeout(() => {
      nextWeek()
      sildeAnimationRestore(0)
    }, 350)
  } else if (deltaX < -50) {
    // 向左滑动超过50px
    sildeAnimation(-sildeDistance.value)
    prevWeek()
    setTimeout(() => sildeAnimationRestore(0), 350)
  } else {
    sildeAnimation(0)
  }
}

const sildeAnimation = (x: number) => {
  animation.translateX(-x).step()
  animationData.value = animation.export()
}

const sildeAnimationRestore = (x: number) => {
  animationRestore.translateX(-x).step()
  animationData.value = animationRestore.export()
}

const init = () => {
  const startOfDay: any = dayjs().startOf('week') // 获取当前周的周一
  currentDate.value = dayjs() // 更新当前日期为当前周的第一天
  updateWeek(startOfDay)
}
watch(
  () => props.activeDay,
  (newVal) => {
    if (newVal) {
      const startOfWeek: any = dayjs(newVal).startOf('week')
      updateWeek(startOfWeek)
      currentDate.value = startOfWeek
    }
  },
  { immediate: true },
)
onMounted(() => {
  init()
})

defineExpose({
  getStartAndEndDate,
  init,
})
</script>

<style scoped lang="scss">
.weekly-calendar {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 46rpx 20rpx 24rpx;
  border-bottom: 2rpx solid #e5e5e5;

  width: 100%;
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
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  // overflow-x: auto;
  // scroll-snap-type: x mandatory;
  // margin: 10px 0;
  width: 100%;
}

.week-absolute {
  position: absolute;
  display: flex;
  justify-content: space-between;
  top: 0;
  margin: 0;

  &.left {
    left: -710rpx;
  }

  &.right {
    right: -710rpx;
  }
}

.week-li {
  .month {
    margin-bottom: 12rpx;
    width: fit-content;
    height: 34rpx;
    font-size: 20rpx;
    color: #c7c2ca;
  }

  .day {
    flex: 0 0 auto;
    border-radius: 5px;
    // background: white;
    // border-radius: 50%;
    text-align: center;
    scroll-snap-align: center;
    color: #c7c2ca;
    font-size: 28rpx;
  }

  &.active {
    .month {
      color: #4d4b53;
      font-weight: bold;
    }

    .day {
      color: #4d4b53;
      font-weight: bold;
    }

    // background: $uni-color-primary;
  }

  .seat {
    // margin-top: 8rpx;
    // width: 8rpx;
    // height: 8rpx;
    border-radius: 50%;
  }

  .today {
    background: $uni-color-primary;
  }
}

.current-date {
  font-size: 30rpx;
  margin-bottom: 28rpx;
  // font-weight: bold;
  color: #4d4b53;
}
</style>
