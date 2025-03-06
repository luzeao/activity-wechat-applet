<template>
  <navigationBar :background="'#ffffff'" :title="'填报学员信息'"></navigationBar>
  <view class="add-student">
    <view class="add-content">
      <view>学员信息</view>
      <view class="student-list">
        <view v-for="(items, index) in state.studentList" :key="index" class="merch-items">
          <image :src="items.avatarUrl"></image>
          <view>
            <view>
              {{ items.studentName }}
              <image
                :src="
                  items.gender === 1
                    ? 'https://oss.qieziyk.com/customer-applet/static/class/icon_boy.png'
                    : 'https://oss.qieziyk.com/customer-applet/static/class/icon_gril.png'
                "
              ></image>
            </view>
            <view>出生日期：{{ items.birthday }}</view>
          </view>
          <view @click="items.checked = true" v-if="!items.checked" class="merch-add"
            ><image src="/static/class/icon_add.png"></image
          ></view>
          <view @click="items.checked = false" v-else class="merch-ru">已选择</view>
        </view>
      </view>
    </view>
    <view class="course-package">
      <view class="package-content">
        <view v-for="(items, index) in state.classList" :key="index" class="package-item">
          <image style="width: 200rpx; height: 220rpx" :src="items.classCoverPicture"></image>
          <view>
            <view>{{ items.className }}</view>
            <view>
              <view class="center">
                <image
                  style="width: 28rpx; height: 28rpx; margin-right: 10rpx"
                  src="/static/scan/scan_name.png"
                ></image>
                {{ items.spaceName }}
              </view>
              <view class="center" style="margin-left: 44rpx">
                <image
                  style="width: 28rpx; height: 28rpx; margin-right: 10rpx"
                  src="/static/scan/scan_name.png"
                ></image>
                {{ items.currentStudentQuantity }} / {{ items.studentLimitQuantity }}
              </view>
            </view>
            <view class="center">
              <image style="width: 28rpx; height: 28rpx; margin-right: 10rpx" src="/static/scan/scan_name.png"></image>
              2024-10-01 至 2024-10-05
            </view>
            <view> 每周二、四、六 08：30 至 10：00 </view>
          </view>
          <view class="package-checkbox">
            <checkbox-group @change="changeChecked($event, items)">
              <label>
                <checkbox :value="true" :checked="items.checked" />
              </label>
            </checkbox-group>
          </view>
        </view>
      </view>
    </view>
    <view @click="submit" class="add-btn">提交</view>
  </view>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { getPackageClassRecords, saveScanPurchase, getAccountStudents } from '@/api/scan'
import { onLoad } from '@dcloudio/uni-app'
import { payment } from '@/utils/common'
import Validator from '@/utils/validator'

const state = reactive({
  queryData: {},
  classList: [],
  studentList: [],
  studentName: '',
  birthday: '',
  gender: '',
  phoneNumber: '',
}) as any

onLoad((query) => {
  state.queryData = query
  getInfoData()
})

// 获取数据
const getInfoData = async () => {
  const accountRes = (await getAccountStudents()) as any
  state.studentList =
    accountRes.data?.items?.map((items: any) => {
      return { ...items, checked: false }
    }) || []
  const classRes = (await getPackageClassRecords(state.queryData?.id)) as any
  state.classList = classRes.data?.items || []
}

const changeChecked = (ev: any, record: any) => {
  state.classList = state.classList?.map((items: any) => {
    return { ...items, checked: record.classId === items.classId }
  })
}

// 保存
const submit = async () => {
  const validator = new Validator()
  const classId = state.classList?.find((items: any) => items.checked)?.classId
  const studentIds = state.studentList?.filter((items: any) => items.checked)?.map((items: any) => items.studentId)
  validator.add(classId, [{ rule: 'isEmpty', errorMsg: '请选择班级' }])
  validator.add(studentIds, [{ rule: 'isLength', errorMsg: `请选择学生` }])

  if (validator.validate()) return
  const params = {
    classId,
    studentIds,
    coursePackageId: state.queryData?.id,
  }
  const addRes = await saveScanPurchase(params)
  if (addRes.code === 2000) {
    payment(addRes.data)
  } else {
    uni.showToast({
      title: addRes.msg,
      icon: 'error',
    })
  }
}
</script>

<style lang="scss">
.student-list {
  width: 100%;
  .merch-items {
    width: calc(100% - 60rpx);
    margin-left: 30rpx;
    display: flex;
    align-items: center;
    margin-bottom: 32rpx;
    position: relative;
    image {
      width: 104rpx;
      height: 104rpx;
      border-radius: 50%;
      margin-right: 30rpx;
    }
    > view:nth-child(2) {
      > view:nth-child(1) {
        color: #222222;
        font-weight: bold;
        font-size: 28rpx;
        > image {
          width: 16rpx;
          height: 16rpx;
          margin-left: 14rpx;
        }
      }
      > view:nth-child(2) {
        color: #999999;
        font-size: 24rpx;
        margin-top: 10rpx;
      }
    }
    .merch-add {
      position: absolute;
      right: 0;
      image {
        width: 40rpx;
        height: 40rpx;
      }
    }
    .merch-ru {
      font-size: 26rpx;
      color: #1ca2ff;
      position: absolute;
      right: 0;
      margin-right: 20rpx;
      padding: 0 10rpx;
      background-color: rgba(28, 162, 255, 0.15);
      border-radius: 8rpx;
    }
  }
}
.add-student {
  width: 100%;
  background-color: rgba(247, 247, 247, 1);
  .add-content > view {
    font-size: 32rpx;
    color: #333333;
    font-weight: bold;
    padding-left: 30rpx;
  }
  .add-btn {
    width: calc(100% - 60rpx);
    margin-left: 30rpx;
    background: linear-gradient(to right, rgba(106, 199, 254, 1), rgba(28, 162, 255, 1));
    border-radius: 50rpx;
    display: flex;
    align-items: center;
    height: 100rpx;
    justify-content: center;
    color: white;
    font-size: 32rpx;
    font-weight: bold;
    margin-top: 60rpx;
  }
}
.course-package {
  width: 100%;
  border-radius: 32rpx 32rpx 0 0;
  background-color: white;
  margin-top: 20rpx;
  .package-content {
    width: calc(100% - 60rpx);
    margin-left: 30rpx;
    overflow: hidden;
    .package-item {
      position: relative;
      margin-top: 30rpx;
      height: 220rpx;
      display: flex;
      padding-bottom: 30rpx;
      width: 100%;
      > view:nth-child(2) {
        margin-left: 30rpx;
        > view:nth-child(1) {
          font-weight: bold;
          color: #222222;
          font-size: 32rpx;
        }
        > view:nth-child(2) {
          display: flex;
        }
        > view:nth-child(2),
        > view:nth-child(3),
        > view:nth-child(4) {
          margin-top: 16rpx;
          font-size: 24rpx;
          color: #999999;
        }
      }
      .package-checkbox {
        position: absolute;
        right: 0;
        top: 86rpx;
        checkbox {
          border-radius: 50%;
        }
      }
    }
  }
}
.center {
  display: flex;
  align-items: center;
}
</style>
