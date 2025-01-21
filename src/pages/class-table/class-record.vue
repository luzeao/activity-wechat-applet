<template>
  <view class="class-record">
    <view style="margin: 20rpx">
      <view class="course-li flex">
        <image class="li-image" />
        <view class="info flex-1">
          <view class="time-rang">09:00-10:00</view>
          <view class="class">少儿篮球初级一班</view>
          <view class="address">江汉篮球训练营-恒大名都店-东区A教室</view>
        </view>

        <view class="state">已上课</view>
      </view>
    </view>

    <view class="record-content">
      <image class="record-image"></image>
      <image class="record-image"></image>
    </view>
    <view class="record-share">
      <button open-type="share">分享</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad, onShareAppMessage } from '@dcloudio/uni-app'
import { reactive } from 'vue'
import { getClassScheduleRecords } from '@/api/my'

const state = reactive({
  queryData: {},
  details: {},
}) as any
onLoad((query) => {
  state.queryData = query
  // init()
})

const init = async () => {
  const res = await getClassScheduleRecords({
    scheduleId: state.queryData.scheduleId,
    studentId: state.queryData.studentId,
  })
  state.details = res.data || {}
}

onShareAppMessage(() => {
  return {
    title: state.details.coursePackageName,
    path: `/pages/class-table/class-record`,
  }
})
</script>

<style lang="scss" scoped>
.class-record {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow-y: auto;

  .record-content {
    padding: 20rpx 20rpx 0;
    flex: 1;
    overflow: auto;
    width: 100%;
    background-color: white;
    border-radius: 20rpx;

    .record-image {
      width: 100%;
      margin-bottom: 20rpx;
      height: 412rpx;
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
</style>
