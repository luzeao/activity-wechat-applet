<template>
  <view :class="['calendar', { active }]">
    <view class="header">
      <view class="prev icon" @click="prevMonth">
        <image
          class="img"
          src="https://oss.qieziyk.com/project/customer-wechat-applet/images/prev.svg"
          mode="widthFix"
        />
      </view>
      <text class="text">{{ currentYear }}年{{ currentMonth + 1 }}月</text>
      <view class="next icon" @click="nextMonth">
        <image
          class="img"
          src="https://oss.qieziyk.com/project/customer-wechat-applet/images/next.svg"
          mode="widthFix"
        />
      </view>
    </view>
    <view class="weekdays">
      <text v-for="(day, index) in weekdays" :key="index" class="text">{{ day }}</text>
    </view>
    <view class="dates">
      <view
        v-for="(date, index) in dates"
        :key="index"
        :class="[{ selected: date.isSelected }, 'item']"
        @click="selectDate(date)"
      >
        <text :class="[{ 'other-month': !date.isCurrentMonth }, 'text']">{{ date.day }}</text>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { watch } from 'vue'
import { ref, computed, defineProps } from 'vue'

const emit = defineEmits(['selectDate'])

const props = defineProps({
  active: {
    type: Boolean,
    default: false,
  },
  selectedDate: {
    type: Date || null,
    default: null,
  },
})

interface DateItem {
  day: number
  isCurrentMonth: boolean
  isSelected: boolean
  year: number
  month: number
}

const currentDate = new Date()
const currentYear = ref(currentDate.getFullYear())
const currentMonth = ref(currentDate.getMonth())

const weekdays = ['日', '一', '二', '三', '四', '五', '六']

const getDates = (year: number, month: number): DateItem[] => {
  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const lastDateOfMonth = new Date(year, month + 1, 0).getDate()
  const lastDateOfPrevMonth = new Date(year, month, 0).getDate()

  // 计算上个月和下个月的年份月份
  const prevMonthInfo = month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 }

  const nextMonthInfo = month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 }

  const dates: DateItem[] = []
  const startDate = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1

  // 添加上个月日期
  for (let i = startDate; i > 0; i--) {
    dates.push({
      day: lastDateOfPrevMonth - i + 1,
      isCurrentMonth: false,
      isSelected: false,
      year: prevMonthInfo.year,
      month: prevMonthInfo.month,
    })
  }

  // 添加当月日期
  for (let i = 1; i <= lastDateOfMonth; i++) {
    dates.push({
      day: i,
      isCurrentMonth: true,
      isSelected: props.selectedDate ? isSameDay(new Date(year, month, i), props.selectedDate) : false,
      year,
      month,
    })
  }

  // 添加下个月日期
  let nextDay = 1
  while (dates.length < 42) {
    dates.push({
      day: nextDay,
      isCurrentMonth: false,
      isSelected: false,
      year: nextMonthInfo.year,
      month: nextMonthInfo.month,
    })
    nextDay++
  }

  return dates
}

const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  )
}

const dates = computed(() => getDates(currentYear.value, currentMonth.value))

const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

watch(
  () => props.selectedDate,
  (newDate) => {
    if (newDate) {
      currentYear.value = newDate.getFullYear()
      currentMonth.value = newDate.getMonth()
    }
  },
  { immediate: true }, // 立即执行一次
)

const selectDate = (date: DateItem) => {
  // 直接使用日期项中的年月信息
  currentYear.value = date.year
  currentMonth.value = date.month

  const selected = new Date(date.year, date.month, date.day)
  emit('selectDate', selected)
}
</script>

<style scoped lang="scss">
.calendar {
  text-align: center;
  background-color: #fff;
  height: fit-content;
  max-height: 0;
  transition: all 0.3s;
  overflow: hidden;

  &.active {
    max-height: 100vh;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20rpx 0;
    gap: 10rpx;

    .icon {
      width: 13rpx;

      .img {
        width: 100%;
      }
    }

    .text {
      color: rgb(77, 75, 83);
      font-size: 30rpx;
    }
  }

  .weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);

    .text {
      color: #c7c2ca;
    }

    .dates {
      font-size: 28rpx;
      color: #4d4b53;
    }
  }

  .dates {
    gap: 40rpx 0;
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    padding: 38rpx 0 42rpx;

    .item {
      display: flex;
      align-items: center;
      justify-content: center;

      .text {
        border-radius: 50%;
        width: 34rpx;
        height: 34rpx;
        display: block;
        transition: all 0.3s;

        &.other-month {
          color: #c7c2ca;
        }
      }

      &.selected {
        .text {
          background-color: #8041e6;
          color: #fff;
        }
      }
    }
  }
}
</style>
