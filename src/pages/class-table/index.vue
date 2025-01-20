<template>
  <view class="class-table">
    <Tasb :tabs="tabs" :activeTab="activeTab" @tab-change="handleTabChange">
      <view class="tab-info">
        <Calendar @selectDay="selectDay" />
        <view class="course-list">
          <LoadingView ref="loadingRef">
            <view class="course-li flex" v-for="(item, key) in courseList" :key="key">
              <image class="li-image" />
              <view class="info flex-1">
                <view class="time-rang">09:00-10:00</view>
                <view class="class">少儿篮球初级一班</view>
                <view class="address">江汉篮球训练营-恒大名都店-东区A教室</view>
              </view>

              <view class="state">已上课</view>
            </view>
          </LoadingView>
        </view>
      </view>
    </Tasb>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import dayjs from 'dayjs'
import { getScheduleStudentRecords, getScheduleRecords } from '@/api/my'

import Tasb from '@/components/tabs/index.vue'
import Calendar from '@/components/calendar/index.vue'
import LoadingView from '@/components/loadingView/index.vue'

const loadingRef = ref()
const tabs = ref<any>([])
const activeTab = ref(0)

const courseList = ref<any>([])
const handleTabChange = (val: number, tab: any) => {
  console.log('handleTabChange', val, tab)
  activeTab.value = val
  getRecords()
}
onLoad(() => {
  init()
})

// 初始化
const init = async () => {
  // /api/edu/schedule/calendar/records 获取那几天有课程
  // /api/edu/schedule/records 当天的课程记录
  const { data } = (await getScheduleStudentRecords()) as any
  tabs.value =
    data?.items.map((item: any) => {
      return {
        ...item,
        title: item.studentName,
      }
    }) || []

  getRecords()
}

const getRecords = async (date: Date | string = dayjs().format('YYYY-MM-DD')) => {
  loadingRef.value?.showLoading()
  const studentId = tabs?.value[activeTab.value]?.studentId || null
  if (!studentId) {
    courseList.value = []
    loadingRef.value?.setEmpty(true)
    return
  }
  const res = (await getScheduleRecords({
    endDate: date,
    startDate: date,
    studentId,
  })) as any
  courseList.value = res.data.items || []
  loadingRef.value?.setEmpty(true)
}

const selectDay = (day: any) => {
  getRecords(dayjs(day).format('YYYY-MM-DD'))
}

// 上课记录详情
const goDetails = (record: any) => {
  // uni.navigateTo({
  //   url: `/pages/class-table/class-record?studentId=${userList.value[activeUserIndex.value]?.studentId}&scheduleId=${
  //     record.scheduleId
  //   }`,
  // })
}
</script>

<style scoped lang="scss">
.empty-text {
  color: #c0bcc9;
  font-size: 24rpx;
}
.class-table {
  position: relative;
  overflow: hidden auto;
  height: 100vh;
  width: 100%;

  .tab-info {
    padding: 20rpx 22rpx 80rpx;

    .course-list {
      display: flex;
      flex-direction: column;
      gap: 20rpx;
      padding-top: 28rpx;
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
      top: 28rpx;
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
}
</style>
