<template>
  <view class="class-table">
    <!-- <button @click="gopath">去登录</button> -->
    <view class="mask" v-if="eCalendarActive"></view>
    <view class="tab-info">
      <view class="z_2">
        <Calendar
          ref="calendarRef"
          @selectDay="selectDay"
          @dateChange="dateChange"
          :schedule="schedule"
          :activeDay="selectedDate"
          @changeWeek="eCalendarActive = !eCalendarActive"
        />
        <e-calendar @selectDate="selectDay" :active="eCalendarActive" :selectedDate="selectedDate" />
        <Tasb :tabs="tabs" :activeTab="activeTab" @tab-change="handleTabChange" v-if="!eCalendarActive" />
      </view>
      <view class="course-list">
        <LoadingView ref="loadingRef" emptyText="你还没报名任何课程">
          <view class="course-li flex" v-for="(item, key) in courseList" :key="key" @click="goDetails(item)">
            <image class="li-image" />
            <view class="info flex-1">
              <view class="time-rang">{{ item.startClassTime }}-{{ item.endClassTime }}</view>
              <view class="class">{{ item.className }}</view>
              <view class="address">{{ item.agencyName }}-{{ item.storeName }}-{{ item.classRoomName }}</view>
            </view>

            <view :class="['state', `color${getState(item)}`]">{{ item.scheduleStateDesc }}</view>
          </view>
        </LoadingView>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import dayjs from 'dayjs'
import { getScheduleStudentRecords, getScheduleRecords, getScheduleCalendarRecords } from '@/api/my'

import Tasb from '@/components/tabs/index.vue'
import Calendar from '@/components/calendar/index.vue'
import LoadingView from '@/components/loadingView/index.vue'
import eCalendar from '@/components/Etalya/calendar.vue'
const loadingRef = ref()
const calendarRef = ref()
const tabs = ref<any>([])
const activeTab = ref(0)
const studentId = computed(() => {
  return tabs?.value[activeTab.value]?.studentId || null
})

const selectedDate = ref<any>(new Date()) //日历值
const eCalendarActive = ref(false)

const courseList = ref<any[]>([])

// 课程记录
const schedule = ref<any>({})

// 测试使用
const gopath = () => {
  uni.switchTab({ url: '/pages/index/my' })
}
const handleTabChange = (val: number) => {
  activeTab.value = val
  schedule.value = []
  getCalendarRecords()
  getRecords(dayjs(selectedDate.value).format('YYYY-MM-DD'))
}
onLoad(() => {
  init()
})

// 初始化
const init = async () => {
  // /api/edu/schedule/calendar/records 获取哪几天有课程
  // /api/edu/schedule/records 当天的课程记录
  const { data }: any = await getScheduleStudentRecords()
  tabs.value =
    data?.items.map((item: any) => {
      return {
        ...item,
        title: item.studentName,
      }
    }) || []
  getCalendarRecords()
  getRecords()
}

const getCalendarRecords = async (days?: Date | string) => {
  if (!calendarRef.value || !calendarRef.value.getStartAndEndDate) return
  const startEndDates = calendarRef.value.getStartAndEndDate(days)
  if (!startEndDates) return

  const { startDate, endDate } = startEndDates
  if (!studentId.value) return
  const { data }: any = await getScheduleCalendarRecords({
    startDate,
    endDate,
    studentId: studentId.value,
  })

  data?.items.map((item: any) => (schedule.value[item.scheduleDate] = item.existedSchedule))
}

const getRecords = async (date: Date | string = dayjs().format('YYYY-MM-DD')) => {
  loadingRef.value?.showLoading()
  courseList.value = []
  if (!studentId.value) {
    loadingRef.value?.setEmpty(true)
    return
  }

  const res = (await getScheduleRecords({
    endDate: date,
    startDate: date,
    studentId: studentId.value,
  })) as any
  courseList.value = res.data.items || []
  loadingRef.value?.setEmpty(!res.data.items)
}

const selectDay = (day: any) => {
  selectedDate.value = day.$d || day
  getRecords(dayjs(day).format('YYYY-MM-DD'))
}

const dateChange = (days: Date | string) => {
  console.log(days)

  if (!studentId.value) return
  getCalendarRecords(days)
}

// 根据时间判断是否上课
const getState = (schedule: any) => {
  const now = dayjs()
  const start = dayjs(`${schedule.scheduleDate} ${schedule.startClassTime}`)
  const end = dayjs(`${schedule.scheduleDate} ${schedule.endClassTime}`)
  // 待上课 上课中 上课后
  if (now.isBefore(start)) {
    return '1'
  } else if (now.isAfter(start) && now.isBefore(end)) {
    return '2'
  } else if (now.isAfter(end)) {
    return '3'
  }

  return ''
}

// 上课记录详情
const goDetails = (record: any) => {
  uni.navigateTo({
    url: `/pages/class-table/class-record?scheduleId=${record.scheduleId}`,
    success: function (res) {
      res.eventChannel.emit('acceptDataOpenerPage', record)
    },
  })
}
</script>

<style scoped lang="scss">
.mask {
  width: 100vw;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1;
  background-color: rgba(0, 0, 0, 0.5);
}

.empty-text {
  color: #c0bcc9;
  font-size: 24rpx;
}

.class-table {
  position: relative;
  overflow: hidden auto;
  height: 100vh;
  width: 100%;

  :deep(.tabs) {
    justify-content: center;
  }

  .tab-info {
    .z_2 {
      position: relative;
      z-index: 2;
    }

    .course-list {
      display: flex;
      flex-direction: column;
      gap: 20rpx;
      padding-top: 28rpx;
    }
  }
}

.course-li {
  position: relative;
  gap: 20rpx;
  padding: 30rpx 28rpx;
  background: white;
  border-radius: 12rpx 12rpx 12rpx 12rpx;
  font-size: 24rpx;

  .state {
    position: absolute;
    right: 30rpx;
    top: 0;
    color: #5c5869;
    width: 112rpx;
    height: 52rpx;
    border: 0 0 16rpx 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;

    &.color1 {
      color: #8041e6;
      background-color: #f2ecfd;
    }

    &.color2 {
      color: #58bf39;
      background-color: #eef8eb;
    }

    &.color3 {
      color: #fea347;
      background-color: #fff6ec;
    }
  }

  .li-image {
    display: block;
    width: 179rpx;
    height: 144rpx;
    background: #f1eff6;
  }

  .time-rang {
    padding-right: 100rpx;
    height: 50rpx;
    line-height: 50rpx;
    font-size: 36rpx;
    font-weight: bold;
  }

  .class,
  .address {
    line-height: 34rpx;
  }

  .class {
    margin: 10rpx 0 12rpx;
  }
}
</style>
