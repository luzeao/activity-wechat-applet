<template>
  <div class="page">
    <view class="bg"></view>
    <view class="content">
      <view class="storeCard" v-if="!options.platformed">
        <view class="logo">
          <image class="img" mode="aspectFit" :src="options.agencyLogo" v-if="options.agencyLogo" />
          <view class="empty" v-else-if="options.agencyName">{{ options.agencyName[0] }}</view>
        </view>
        <view class="describe">
          <view class="name">{{ options.agencyName + '-' + options.storeName }}</view>
          <view class="address">
            <view class="icon">
              <image class="icon" mode="widthFix" src="@/assets/images/address_icon.svg" />
            </view>
            <view class="text"> {{ options.activityAddress }} </view>
          </view>
        </view>
      </view>

      <view class="activityCard">
        <view class="body">
          <view class="title"> {{ options.activityTitle }} </view>
          <view class="enableJoin">
            <view class="text type_1" v-if="options.onlyNew">老学员不可参加</view>
            <view class="text type_2" v-else>本活动老学员可参加</view>
          </view>
        </view>
        <view class="footer">
          <view class="price"> ￥{{ price }} </view>
        </view>
      </view>

      <view class="submitBar">
        <view class="sum"> <text class="small">合计：</text>{{ price }} </view>
        <view class="payNow" @click="toPay"> 立即支付 </view>
      </view>
    </view>
    <CustomAuth
      ref="customAuthorizeRef"
      @on-authorized="handleOnAuthorized"
      @on-cancel-login="hanldeOnClosed"
      @on-cancel-authorize="hanldeOnClosed"
      @on-login-failed="hanldeOnClosed"
      @on-authorize-failed="hanldeOnClosed"
      @onClosed="hanldeOnClosed"
    />
  </div>
</template>

<script setup lang="ts">
import {
  initiateGroupBuyingRecordAPI,
  involvedGroupBuyingRecordAPI,
  originalPriceGroupBuyingRecordAPI,
} from '@/https/activity/group.buying'
import { involvedActivityRegistrationAPI } from '@/https/activity/registration'
import { useAccountStore } from '@/stores'
import { payment } from '@/utils/common'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { computed } from 'vue'
import { reactive } from 'vue'
const { checkLoginState } = useAccountStore()
const customAuthorizeRef = ref()
const options = reactive<any>({})
const price = computed(() => {
  if (options.originalPrice) {
    if (options.payMent === '3') {
      return options.originalPrice
    } else {
      return options.activityPrice
    }
  } else {
    return ''
  }
})

/**
 * 处理拼团活动支付
 */
const handleGroupBuyingActivityPay = async () => {
  uni.showLoading()
  const params: any = {
    activityId: options.activityId,
    recordId: options.recordId,
  }
  if (options.shareRecordId) {
    params.shareRecordId = options.shareRecordId
  }

  let res: any
  switch (options.payMent) {
    case '1': //发起拼团报名
      res = await initiateGroupBuyingRecordAPI(params)
      break //参与拼团报名
    case '2':
      res = await involvedGroupBuyingRecordAPI({ ...params, groupRecordId: params.recordId })
      break
    case '3': //原价报名
      res = await originalPriceGroupBuyingRecordAPI(params)
      break
    default:
      break
  }
  uni.hideLoading()

  payment(res, '支付成功', '支付已取消', (isPaid) => {
    if (!res.successful) {
      uni.showToast({
        title: res.message,
        icon: 'none',
      })
    }
    if (isPaid) {
      // 支付成功后的业务逻辑
      let url
      if (res.followingActivityId) {
        url =
          '/pages/activity/activityPaySuccess/index?activityType=1&status=1&followingActivityId=' +
          res.followingActivityId
      } else {
        url = '/pages/activity/activityPaySuccess/index?activityType=1&status=1'
      }
      uni.navigateTo({
        url,
      })
    } else {
      // 支付失败后的业务逻辑
      uni.showToast({
        icon: 'error',
        title: res.message,
        duration: 2000, // 显示2秒
      })
      setTimeout(() => {
        uni.navigateTo({
          url: '/pages/activity/activityPaySuccess/index?activityType=1&status=2',
        })
      }, 2000)
    }
  })
}

/**
 * 处理报名活动支付
 */
const handleRegistrationActivityPay = async () => {
  uni.showLoading()
  const params: any = {
    activityId: options.activityId,
  }
  if (options.shareRecordId) {
    params.shareRecordId = options.shareRecordId
  }
  const result = await involvedActivityRegistrationAPI(params)
  uni.hideLoading()
  const { followingActivityId, message } = result
  payment(result, '支付成功', '支付已取消', (isPaid) => {
    if (isPaid) {
      // 支付成功后的业务逻辑
      let url
      if (followingActivityId) {
        url =
          '/pages/activity/activityPaySuccess/index?activityType=2&status=1&followingActivityId=' + followingActivityId
      } else {
        url = '/pages/activity/activityPaySuccess/index?activityType=2&status=1'
      }
      uni.navigateTo({
        url,
      })
    } else {
      uni.showToast({
        icon: 'error',
        title: message,
        duration: 2000, // 显示2秒
      })
      setTimeout(() => {
        uni.navigateTo({
          url: '/pages/activity/activityPaySuccess/index?activityType=2&status=2',
        })
      }, 2000)
    }
  })
}

const activityPay = async () => {
  uni.showLoading()
  const params: any = {
    activityId: options.activityId,
    recordId: options.recordId,
  }
  if (options.shareRecordId) {
    params.shareRecordId = options.shareRecordId
  }

  let res: any
  switch (options.payMent) {
    case '1': //发起拼团报名
      res = await initiateGroupBuyingRecordAPI(params)
      break //参与拼团报名
    case '2':
      res = await involvedGroupBuyingRecordAPI({ ...params, groupRecordId: params.recordId })
      break
    case '3': //原价报名
      res = await originalPriceGroupBuyingRecordAPI(params)
      break
    default:
      break
  }
  uni.hideLoading()

  payment(res, '支付成功', '支付已取消', (isPaid) => {
    if (!res.successful) {
      uni.showToast({
        title: res.message,
        icon: 'none',
      })
    }
    if (isPaid) {
      // 支付成功后的业务逻辑
      let url
      if (res.followingActivityId) {
        url =
          '/pages/activity/activityPaySuccess/index?activityType=1&status=1&followingActivityId=' +
          res.followingActivityId
      } else {
        url = '/pages/activity/activityPaySuccess/index?activityType=1&status=1'
      }
      uni.navigateTo({
        url,
      })
    } else {
      // 支付失败后的业务逻辑
      uni.showToast({
        icon: 'error',
        title: res.message,
        duration: 2000, // 显示2秒
      })
      setTimeout(() => {
        // uni.reLaunch({
        //   url: '/pages/my/order-details/index',
        // })
        uni.navigateTo({
          url: '/pages/activity/activityPaySuccess/index?activityType=1&status=2',
        })
      }, 2000)
    }
  })
}

/**
 * 处理授权弹窗关闭
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}

/**
 * 授权成功回调
 */
const handleOnAuthorized = async () => {
  hanldeOnClosed()
  if (options.activityType === 1) {
    handleGroupBuyingActivityPay()
  } else {
    handleRegistrationActivityPay()
  }
}

const toPay = async () => {
  const { isLogin, isMobile } = await checkLoginState()
  if (!isLogin) {
    customAuthorizeRef.value.showLoginPopup(true)
    return Promise.resolve()
  }
  if (!isMobile) {
    customAuthorizeRef.value.showAuthorizePopup()
    return Promise.resolve()
  }
  handleOnAuthorized()
}

onLoad(() => {
  Object.assign(options, JSON.parse(uni.getStorageSync('activityOrderConfirmInfo')))
  uni.removeStorageSync('activityOrderConfirmInfo')
})
</script>

<style scoped lang="scss">
.page {
  background-color: #f8f7fa;
  position: relative;

  .bg {
    position: absolute;
    left: 0;
    top: 0;
    background-image: linear-gradient(to bottom, #8041e6, #f8f7fa);
    width: 100%;
    height: 554rpx;
  }
}

.content {
  padding: 30rpx;
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  gap: 40rpx;
  position: relative;
  z-index: 2;
}

.storeCard {
  display: flex;
  padding: 30rpx;
  border-radius: 16rpx;
  background-color: #fff;
  gap: 30rpx;
  box-shadow: 0 1px 10rpx rgba(0, 0, 0, 0.1);

  .logo {
    width: 72rpx;
    height: 72rpx;
    border-radius: 8rpx;
    background-color: #eaeaea;

    .img {
      width: 100%;
      height: 100%;
    }

    .empty {
      width: 100%;
      height: 100%;
      background-color: #8749f5;
      color: #fff;
      font-size: 28rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .describe {
    display: flex;
    flex-direction: column;
    gap: 18rpx;

    .name {
      color: #13111a;
      font-size: 28rpx;
    }

    .address {
      display: flex;
      gap: 10rpx;

      .icon {
        width: 20rpx;
      }

      .text {
        font-size: 24rpx;
        color: #999999;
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
  box-shadow: 0 1px 10rpx rgba(0, 0, 0, 0.1);

  .body {
    .title {
      font-size: 32rpx;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
      color: #0d0919;
    }

    .enableJoin {
      padding-top: 16rpx;
      display: flex;
      gap: 20rpx;

      .text {
        font-size: 24rpx;
      }

      .type_1 {
        color: #e48304;
      }

      .type_2 {
        color: #13b108;
      }
    }
  }

  .footer {
    display: flex;
    justify-content: flex-end;

    .price {
      padding-top: 84rpx;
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
    align-items: flex-end;
    white-space: nowrap;
    font-size: 36rpx;
    color: #13111a;

    .small {
      color: #13111a;
      font-size: 24rpx;
    }
  }

  .payNow {
    border-radius: 36rpx;
    width: 368rpx;
    height: 72rpx;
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
