<template>
  <view class="registration">
    <!-- 已选成员列表 -->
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

    <!-- 成员选择区域 -->
    <view class="member-select" @click="handleSelect">
      <view class="select-box"> 请选择参团成员 </view>
    </view>

    <!-- 底部支付栏 -->
    <view class="footer">
      <view class="total">
        <text>总计：</text>
        <text class="price">{{ totalAmounts }}元</text>
      </view>
      <view class="pay-btn" @click="paymentOrder"> 立即支付 </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { useActivityStore } from '@/stores/activity'
import { storeToRefs } from 'pinia'
import { payment } from '@/utils/common'
import {
  getGroupBuyActivityRegistration,
  getGroupBuyActivityRegistrationinvolved,
  getGroupBuyActivityRegistrationoriginal,
} from '@/api/group'
const activityStore = useActivityStore()
const { selectedMembers } = storeToRefs(activityStore)
const totalAmounts = ref(0)
onShow(() => {
  totalAmounts.value = selectedMembers.value.length * Number(activityStore.activityInfo.registrationFee)
})

const shareRecordId = ref(null)

const paymentOrder = async () => {
  if (selectedMembers.value.length === 0) {
    uni.showToast({
      title: '请选择拼团成员',
      icon: 'none',
    })
    return
  }
  console.log(activityStore.activityInfo, 'activityStore.activityInfo')
  const params: any = {
    activityId: activityStore.activityInfo.activityId,
    studentIds: selectedMembers.value.map((item: any) => item.studentId),
    activityType: activityStore.activityInfo.activityType,
    groupRecordId: activityStore.activityInfo.activityType === '2' ? activityStore.activityInfo.groupRecordId : '',
  }
  if (shareRecordId.value) {
    params.shareRecordId = shareRecordId.value
  }
  console.log(params, 'params')

  // return
  //1 参与拼团报名
  //2 发起拼团报名
  //3 原价报名
  let res: any
  //发起拼团报名
  if (activityStore.activityInfo.activityType === '1') {
    res = await getGroupBuyActivityRegistration(params)
  }
  //参与拼团报名
  if (activityStore.activityInfo.activityType === '2') {
    res = await getGroupBuyActivityRegistrationinvolved(params)
  }
  //原价报名
  if (activityStore.activityInfo.activityType === '3') {
    res = await getGroupBuyActivityRegistrationoriginal(params)
  }

  if (res?.code === 2000) {
    payment(res.data, '支付成功', '支付已取消', (isPaid) => {
      if (isPaid) {
        // 支付成功后的业务逻辑
        uni.navigateTo({
          url: '/pages/activity/enroll/successful?text=查看更多活动',
        })
        console.log('用户完成支付')
      } else {
        // 支付失败后的业务逻辑
        uni.showToast({
          icon: 'error',
          title: res?.data.message || '支付未完成',
          duration: 2000, // 显示2秒
          complete: () => {
            // Toast完成后再跳转
            uni.reLaunch({
              url: '/pages/my/order-details/index',
            })
          },
        })
      }
    })
  } else {
    uni.showToast({
      title: res?.msg || '操作失败',
    })
  }
}
const handleSelect = () => {
  uni.navigateTo({
    url: '/pages/activity/enroll/addregistration',
  })
}

// 添加滑动操作配置
const swipeOptions = ref([
  {
    text: '删除',
    style: {
      backgroundColor: '#dd524d',
    },
  },
])

// 添加滑动删除处理方法
const handleSwipeClick = (e: any, member: any) => {
  if (e.index === 0) {
    // 删除操作
    const index = selectedMembers.value.findIndex((item: any) => item.studentId === member.studentId)
    if (index > -1) {
      selectedMembers.value.splice(index, 1)
      // 重新计算总金额
      totalAmounts.value = selectedMembers.value.length * Number(activityStore.activityInfo.registrationFee)
    }
  }
}

onLoad((options: any) => {
  if (options.shareRecordId) {
    shareRecordId.value = options.shareRecordId
  }
})
</script>

<style lang="scss" scoped>
.registration {
  min-height: 100vh;
  background-color: #faf8fe;

  .member-list {
    padding: 20rpx 30rpx;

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

  .member-select {
    padding: 30rpx;

    .select-box {
      font-size: 32rpx;
      height: 104rpx;
      line-height: 104rpx;
      text-align: center;
      background-color: #fff;
      border-radius: 12rpx;
      border: 2rpx dashed #ccc;
      color: #8b6ef9;
    }
  }

  .footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px;
    background-color: #fff;
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
    height: 164rpx;

    .total {
      .price {
        font-weight: 500;
      }
    }

    .pay-btn {
      background-color: #7161ef;
      color: #fff;
      padding: 20rpx 60rpx;
      border-radius: 50rpx;
    }
  }
}
</style>
