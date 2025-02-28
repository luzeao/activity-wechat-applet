<template>
  <div>
    <view class="content">
      <view class="storeCard">
        <view class="logo">
          <image class="img" mode="aspectFit" src="" />
        </view>
        <view class="describe">
          <view class="name">江瀚篮球训练营-恒大名都店</view>
          <view class="address">
            <view class="icon">
              <image class="icon" mode="widthFix" src="@/assets/images/address_icon.svg" />
            </view>
            <view class="text"> 安徽省淮北市濉溪县恒大名都西门 </view>
          </view>
        </view>
      </view>

      <view class="activityCard">
        <view class="body">
          <view class="title"> 活动标题活动标题活动标题活动标题活动标题活动标题活动标题活动标题活动标题活动标题 </view>
          <view class="enableJoin">
            <view class="text type_1" v-if="true">老学员不可参加</view>
            <view class="text type_2" v-else>本活动老学员可参加</view>
          </view>
        </view>
        <view class="footer">
          <view class="price"> ￥{{ price }} </view>
        </view>
      </view>

      <view class="submitBar">
        <view class="sum"> 总计：￥{{ price }} </view>
        <view class="payNow" @click="toPay"> 立即支付 </view>
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import {
  getGroupBuyActivityRegistration,
  getGroupBuyActivityRegistrationinvolved,
  getGroupBuyActivityRegistrationoriginal,
  getOrderPayment,
} from '@/api/group'
import { payment } from '@/utils/common'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'

const activityId = ref('')
const shareRecordId = ref('')
const type = ref('')
const price = ref('')
const recordId = ref('')
const activityType = ref('') //1是拼团2是报名

const activityPay = async () => {
  uni.showLoading()
  const params: any = {
    activityId: activityId.value,
  }
  if (shareRecordId.value) {
    params.shareRecordId = shareRecordId.value
  }

  let res
  switch (type.value) {
    case '1': //发起拼团报名
      res = await getGroupBuyActivityRegistration(params)
      break //参与拼团报名
    case '2':
      res = await getGroupBuyActivityRegistrationinvolved({ ...params, groupRecordId: recordId })
      break
    case '3': //原价报名
      res = await getGroupBuyActivityRegistrationoriginal(params)
      break
    default:
      break
  }
  uni.hideLoading()
  if (res?.code === 2000) {
    payment(res.data, '支付成功', '支付已取消', (isPaid) => {
      if (isPaid) {
        // 支付成功后的业务逻辑
        uni.navigateTo({
          url: '/pages/activity/activityPaySuccess/index?type=1',
        })
      } else {
        // 支付失败后的业务逻辑
        uni.showToast({
          icon: 'error',
          title: res?.data.message || '支付未完成',
          duration: 2000, // 显示2秒
        })
        setTimeout(() => {
          uni.reLaunch({
            url: '/pages/my/order-details/index',
          })
        }, 2000)
      }
    })
  } else {
    uni.showToast({
      title: res?.msg || '操作失败',
    })
  }
}

const enrollPay = async () => {
  const params: any = {
    activityId: activityId.value,
  }
  if (shareRecordId.value) {
    params.shareRecordId = shareRecordId.value
  }
  const res: any = await getOrderPayment(params)
  if (res.code === 2000) {
    payment(res.data, '支付成功', '支付已取消', (isPaid) => {
      if (isPaid) {
        // 支付成功后的业务逻辑
        uni.navigateTo({
          url: '/pages/activity/activityPaySuccess/index?type=2',
        })
      } else {
        uni.showToast({
          icon: 'error',
          title: res?.data.message || '支付未完成',
          duration: 2000, // 显示2秒
        })
        setTimeout(() => {
          uni.reLaunch({
            url: '/pages/my/order-details/index',
          })
        }, 2000)
      }
    })
  } else {
    uni.showToast({
      title: res.msg,
    })
  }
}

const toPay = () => {
  if (activityType.value === '1') {
    activityPay()
  } else {
    enrollPay()
  }
}

onLoad((options: any) => {
  activityId.value = options.activityId
  shareRecordId.value = options.shareRecordId
  type.value = options.type
  price.value = options.price
  activityType.value = options.activityType
})
</script>

<style scoped lang="scss">
.content {
  padding: 20rpx;
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
}

.storeCard {
  display: flex;
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #fff;
  gap: 20rpx;
  box-shadow: 0 1px 10rpx rgba(0, 0, 0, 0.1);

  .logo {
    width: 80rpx;
    height: 80rpx;
    background-color: #474747;

    .img {
      width: 100%;
      height: 100%;
    }
  }

  .describe {
    display: flex;
    flex-direction: column;
    gap: 15rpx;

    .name {
      color: #000;
      font-size: 28rpx;
    }

    .address {
      display: flex;
      gap: 10rpx;

      .icon {
        width: 20rpx;
      }

      .text {
        font-size: 20rpx;
        color: #000;
      }
    }
  }
}

.activityCard {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #fff;
  margin-top: 20rpx;
  box-shadow: 0 1px 10rpx rgba(0, 0, 0, 0.1);

  .body {
    .title {
      font-size: 28rpx;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
      color: #000;
    }

    .enableJoin {
      padding-top: 20rpx;
      display: flex;
      gap: 20rpx;
      color: #333;
    }
  }

  .footer {
    display: flex;
    justify-content: flex-end;

    .price {
      padding-top: 20rpx;
      color: #8749f5;
      font-size: 32rpx;
    }
  }
}

.submitBar {
  position: fixed;
  left: 0;
  bottom: 0;
  padding: 30rpx;
  padding-bottom: calc(30rpx + env(safe-area-inset-bottom));
  display: flex;
  justify-content: space-between;
  background-color: #fff;
  box-shadow: 0 -1px 10rpx rgba(0, 0, 0, 0.1);
  gap: 30rpx;
  width: 100%;

  .sum {
    display: flex;
    align-items: center;
    white-space: nowrap;
    font-size: 28rpx;
    color: #000;
  }

  .payNow {
    border-radius: 16rpx;
    width: 508rpx;
    height: 80rpx;
    background-color: #8749f5;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 28rpx;

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
