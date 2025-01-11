<template>
  <view class="weekly-calendar">
    <button @click="prevWeek">Previous</button>
    <view class="week-display">
      <view v-for="(day, index) in currentWeek" :key="index" class="day">
        {{ day.format('ddd MM/DD') }}
      </view>
    </view>
    <button @click="nextWeek">Next</button>
    <view class="current-date"> Current Date: {{ currentDate.format('YYYY-MM') }} </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import dayjs from 'dayjs'

import updateLocale from 'dayjs/plugin/updateLocale'

dayjs.extend(updateLocale)
dayjs.updateLocale('en', {
  weekdaysShort: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
  weekStart: 1,
})

// 初始化当前周的第一天（周一）
const currentWeek = ref<any>([])
const currentDate = ref<any>(dayjs()) // 添加当前日期变量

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

onMounted(() => {
  const startOfDay: any = dayjs().startOf('week') // 获取当前周的周一
  updateWeek(startOfDay)
})
</script>

<style scoped>
.weekly-calendar {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  width: 100%;
  margin: 0 auto;
  overflow: auto;
}

.week-display {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  margin: 10px 0;
  width: 100%;
}

.day {
  flex: 0 0 auto;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  scroll-snap-align: center;
  min-width: 50px;
  text-align: center;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  background-color: #007bff;
  color: white;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}

.current-date {
  margin-top: 10px;
  font-size: 14px;
}
</style>
