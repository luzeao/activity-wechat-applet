<template>
  <view class="course-detail">
    <!-- 课程卡信息 -->
    <view
      class="card"
      :style="
        storeInfoData.coursePackageCoverPictureUrl
          ? { backgroundImage: `url(${storeInfoData.coursePackageCoverPictureUrl})` }
          : ''
      "
    >
      <view class="card-header">
        <view class="title">{{ storeInfoData.coursePackageName }}</view>
        <view class="status">{{ storeInfoData.coursePackageTypeDesc }}</view>
      </view>
      <view class="card-content">
        <view class="info">
          <view v-if="storeInfoData.coursePackageTypeDesc === '课时卡'"
            >总课时：{{ storeInfoData.coursePackageClassTimes }}课时
          </view>
          <view>支持类目：{{ storeInfoData?.industryCategoryNames?.join(',') || '-' }}</view>
          <view>支持门店：{{ storeInfoData?.storeNames?.join(',') || '-' }}</view>
        </view>
        <view class="price">
          <text class="symbol">¥</text>
          <text class="amount">{{
            storeInfoData.coursePackageClassifyDesc === '活动卡'
              ? storeInfoData.coursePackageActivityPrice
              : storeInfoData.coursePackagePrice
          }}</text>
          <view v-if="storeInfoData.coursePackageTypeDesc != '储值卡'" class="validity"
            >有效期：{{ storeInfoData.validDuration }}天</view
          >
        </view>
      </view>
    </view>
    <view class="member-select" @click="handleSelect">
      <view class="select-box"> 请选择报名成员 </view>
    </view>
    <!-- 会员选择 -->
    <view class="member-list">
      <uni-swipe-action>
        <uni-swipe-action-item
          v-for="(member, index) in selectedMembers"
          :key="index"
          :right-options="swipeOptions"
          @click="handleSwipeClick($event, member)"
        >
          <view class="member-item">
            <view class="member-info">
              <image class="avatar" v-if="member.avatarUrl" :src="member.avatarUrl" mode="aspectFill" />

              <view class="avatar" v-else>
                {{ member.studentName.slice(0, 1) }}
              </view>
              <view class="info">
                <view class="name-phone">
                  <text class="name">{{ member.studentName }}</text>
                  <text class="phone">{{ member.phoneNumber }}</text>
                </view>
                <view class="details">
                  <text>{{ member.gender ? '男' : '女' }}</text>
                  <text>{{ member.age }}岁</text>
                  <text>{{ member.height }}cm</text>
                  <text>{{ member.weight }}kg</text>
                </view>
              </view>
            </view>
          </view>
        </uni-swipe-action-item>
      </uni-swipe-action>
    </view>

    <!-- 底部结算栏 -->
    <view class="footer">
      <view class="total"
        >总计：<text class="price">¥{{ totalAmounts }}</text></view
      >
      <button class="pay-btn" @click="handlePay">去支付 ({{ selectedMembers.length }})</button>
    </view>
  </view>
</template>

<script setup lang="ts">
// 添加滑动操作配置
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { useActivityStore } from '@/stores/activity'
import { payment } from '@/utils/common'
import { CoursePackage } from '@/api/group'
const storeInfoData = ref<any>({})
const storeInfo = ref<any>({})
onLoad(() => {
  storeInfo.value = uni.getStorageSync('selectedCoursePackage')
  storeInfoData.value = uni.getStorageSync('selectedCoursePackageId')
  console.log('storeInfo', storeInfo)
  console.log('storeInfoData', storeInfoData)
})
const activityStore = useActivityStore()
const { selectedMembers } = storeToRefs(activityStore)
const totalAmounts = ref(0)
onShow(() => {
  activityStore.activityInfo.remainingQuantity = 100
  totalAmounts.value =
    selectedMembers.value.length *
    Number(
      storeInfoData.value.coursePackageClassifyDesc === '活动卡'
        ? storeInfoData.value.coursePackageActivityPrice
        : storeInfoData.value.coursePackagePrice,
    )
})
const swipeOptions = ref([
  {
    text: '删除',
    style: {
      backgroundColor: '#dd524d',
    },
  },
])
const handleSelect = () => {
  uni.navigateTo({
    url: '/pages/activity/enroll/addregistration',
  })
}

const handlePay = async () => {
  if (selectedMembers.value.length === 0) {
    uni.showToast({
      title: '请选择报名成员',
      icon: 'none',
    })
    return
  }
  console.log('storeInfo', storeInfo)
  console.log('storeInfoData', storeInfoData)

  const params = {
    coursePackageId: storeInfoData.value.coursePackageId,
    studentIds: selectedMembers.value.map((item: any) => item.studentId),
    storeId: storeInfo.value.storeId,
  }
  console.log(params, 'params')

  const res: any = await CoursePackage(params)
  if (res.code === 2000) {
    payment(res.data, '支付成功', '支付已取消', (isPaid) => {
      if (isPaid) {
        // 支付成功后的业务逻辑
        uni.navigateTo({
          url: `/pages/activity/enroll/successful?text=知道了&SharedWorker=${false}`,
        })
        console.log('用户完成支付')
      } else {
        // 支付失败后的业务逻辑
        uni.showToast({
          title: '支付未完成',
        })
        uni.reLaunch({
          url: '/pages/my/order-details/index',
        })
      }
    })
  } else {
    uni.showToast({
      title: res.msg,
    })
  }
}
// 添加滑动删除处理方法
const handleSwipeClick = (e: any, member: any) => {
  if (e.index === 0) {
    // 删除操作
    const index = selectedMembers.value.findIndex((item: any) => item.studentId === member.studentId)
    if (index > -1) {
      selectedMembers.value.splice(index, 1)
      // 重新计算总金额
      totalAmounts.value =
        selectedMembers.value.length *
        Number(
          storeInfoData.value.coursePackageClassifyDesc === '活动卡'
            ? storeInfoData.value.coursePackageActivityPrice
            : storeInfoData.value.coursePackagePrice,
        )
    }
  }
}
</script>
<style lang="scss">
.member-select {
  // padding: 30rpx;

  .select-box {
    font-size: 32rpx;
    height: 84rpx;
    line-height: 84rpx;
    text-align: center;
    background-color: #fff;
    border-radius: 12rpx;
    border: 1rpx dashed #ccc;
    color: #8b6ef9;
  }
}

.course-detail {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20rpx;
  padding-bottom: 120rpx;

  box-sizing: border-box;
  height: calc(100vh - 275rpx);
  padding: 20rpx;
  overflow: auto;
  border: 1rpx solid transparent;

  .card {
    height: 344rpx;
    background: #fff;
    border-radius: 12rpx;
    padding: 40rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
    position: relative;
    background-size: 100% 100%;
    // transition: all 0.3s ease;

    &.card-selected {
      border: 1rpx solid #7367f0;
      // background: rgba(115, 103, 240, 0.05);
    }

    .card-header {
      display: flex;
      // justify-content: space-between;
      // align-items: center;
      align-items: baseline;
      margin-bottom: 20rpx;
      padding-bottom: 20rpx;
      // border-bottom: 1rpx solid #f5f5f5;

      .title {
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
      }

      .status {
        font-size: 24rpx;
        align-items: flex-end;
        margin-left: 20rpx;
      }
    }

    .card-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;

      .info {
        flex: 1;
        height: 200rpx;
        font-size: 26rpx;
        color: #666;
        line-height: 1.8;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;

        view {
          margin-bottom: 8rpx;
        }
      }

      .price {
        text-align: right;
        margin-left: 20rpx;

        .symbol {
          font-size: 40rpx;
          color: #ffdf09;
        }

        .amount {
          font-size: 40rpx;
          font-weight: bold;
          color: #ffdf09;
        }

        .validity {
          font-size: 24rpx;
          color: #999;
          margin-top: 10rpx;
          white-space: nowrap;
        }
      }
    }
  }
}

.footer {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  background: #fff;
  padding: 20rpx 30rpx 72rpx 30rpx;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);

  .total {
    font-size: 28rpx;

    .price {
      color: #ffdf09;
      font-weight: bold;
    }
  }

  .pay-btn {
    background: #8b6ef9;
    color: #fff;
    font-size: 24rpx;
    width: 372rpx;
    height: 72rpx;
    border-radius: 72rpx;
    border: none;
    line-height: 72rpx;
    margin: 0;
  }
}

.member-list {
  padding: 20rpx 0rpx;

  .member-item {
    background-color: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;

    .member-info {
      display: flex;
      align-items: center;

      .avatar {
        width: 100rpx;
        height: 100rpx;
        border-radius: 50%;
        margin-right: 20rpx;
        border-radius: 50%;
        background-color: #7161ef;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #fff;
        font-size: 51rpx;
      }

      .info {
        flex: 1;

        .name-phone {
          margin-bottom: 10rpx;

          .name {
            font-size: 32rpx;
            font-weight: 500;
            margin-right: 20rpx;
          }

          .phone {
            color: #666;
          }
        }

        .details {
          color: #666;
          font-size: 28rpx;

          text {
            margin-right: 20rpx;
          }
        }
      }
    }
  }
}
</style>
