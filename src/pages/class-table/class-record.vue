<template>
  <view class="class-record">
    <view style="margin: 20rpx">
      <view class="course-li flex">
        <image class="li-image" />
        <view class="info flex-1">
          <view class="time-rang">{{ state.details.startClassTime }}-{{ state.details.endClassTime }}</view>
          <view class="class">{{ state.details.className }}</view>
          <view class="address"
            >{{ state.details.agencyName }}-{{ state.details.storeName }}-{{ state.details.classRoomName }}</view
          >
        </view>

        <view :class="['state', `color${getState(state.details)}`]">{{ state.details.scheduleStateDesc }}</view>
      </view>
    </view>

    <view class="record-content">
      <image class="record-image" v-for="(item, index) in imagesList" mode="widthFix" :key="index"></image>
    </view>
    <!-- <view class="record-share">
      <button open-type="share">分享上课记录</button>
    </view> -->
  </view>
</template>

<script setup lang="ts">
import { onLoad, onShareAppMessage } from '@dcloudio/uni-app'
import { ref, reactive, onMounted, getCurrentInstance } from 'vue'
import { getClassScheduleRecords } from '@/api/my'

import dayjs from 'dayjs'

const imagesList = ref()

const state = reactive({
  queryData: {},
  details: {},
}) as any

onLoad((query) => {
  state.queryData = query
  init()
})

const init = async () => {
  if (!state.queryData.scheduleId) return
  const { data }: any = await getClassScheduleRecords(state.queryData.scheduleId)
  imagesList.value = data?.items || []
}

onMounted(() => {
  const instance: any = getCurrentInstance()?.proxy
  const eventChannel = instance?.getOpenerEventChannel()
  if (!eventChannel) return
  eventChannel.on('acceptDataOpenerPage', function (data: any) {
    Object.assign(state.details, data)
  })
})

onShareAppMessage(() => {
  return {
    title: `${state.details.agencyName}-${state.details.storeName}-${state.details.classRoomName}`,
    path: `/pages/class-table/class-record`,
  }
})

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
</script>

<style lang="scss" scoped>
.class-record {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow-y: auto;

  .record-content {
    width: 710rpx;
    box-sizing: border-box;
    margin: auto;
    padding: 28rpx;
    flex: 1;
    overflow: auto;
    background-color: white;
    border-radius: 20rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;

    .record-image {
      width: 100%;
      background: #e7e7e7;
    }
  }

  .record-share {
    height: 166rpx;
    width: 100%;
    background-color: white;

    > button {
      margin: 0 40rpx;
      background: $uni-color-primary;
      border-radius: 36rpx 36rpx 36rpx 36rpx;
      color: white;
    }
  }
}

.course-li {
  position: relative;
  gap: 16rpx;
  padding: 30rpx 28rpx;
  background: white;
  border-radius: 12rpx 12rpx 12rpx 12rpx;
  font-size: 24rpx;

  .state {
    position: absolute;
    right: 20rpx;
    width: 112rpx;
    height: 52rpx;
    border: 0 0 16rpx 16rpx;
    top: 0;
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
    width: 212rpx;
    height: 160rpx;
    background: #f1eff6;
  }

  .info {
    display: flex;
    flex-direction: column;
    gap: 18rpx;

    .time-rang {
      padding-right: 100rpx;
      font-size: 36rpx;
      font-weight: bold;
      color: #8041e6;
    }

    .class {
      font-size: 28rpx;
      color: #4d4b53;
    }

    .address {
      font-size: 28rpx;
      color: #4d4b53;
    }
  }
}
</style>
