<template>
  <navigationBar :background="'#ffffff'" :title="'订单详情'"></navigationBar>
  <view class="order-detail">
    <view class="order-detail-top" @click="openClick()">
      <view class="order-detail-top-text">{{ state.details.agencyName }}</view>
      <image
        class="order-detail-top-icon"
        mode="widthFix"
        src="https://oss.qieziyk.com/customer-applet/static/my/icon_more_black.png"
      ></image>
    </view>
    <view class="order-detail-content">
      <view @click="goActiveDetails" class="order-detail-item-info">
        <image class="order-detail-item-img" :src="state.details.waresCoverPicture"></image>
        <view class="order-detail-item-right">
          <view class="order-detail-item-title">{{ state.details.waresName }}</view>
          <view class="order-detail-item-tip">
            <view
              style="margin-right: 8rpx"
              class="order-detail-item-tips"
              v-for="(items, index) in state.details.activityTags"
              :key="index"
              :class="{ red: false, blue: true }"
              >{{ items }}</view
            >
          </view>
        </view>
      </view>
      <view class="order-detail-item">
        <view class="order-detail-item-label">金额：</view>
        <view class="order-detail-item-value">
          <view class="order-detail-item-num">
            <view class="order-detail-item-price"
              ><text class="unit">￥</text>{{ state.details.amount.integer
              }}<text class="float">{{ state.details.amount.fraction }}</text></view
            >
          </view>
        </view>
      </view>
      <view class="order-detail-item">
        <view class="order-detail-item-label">订单编号：</view>
        <view class="order-detail-item-value">{{ state.details.orderId }}</view>
      </view>
      <view class="order-detail-item">
        <view class="order-detail-item-label">订单时间：</view>
        <view class="order-detail-item-value">{{ state.details.orderTime }}</view>
      </view>
      <view v-if="state.details.orderStateCode === 3" class="order-detail-item">
        <view class="order-detail-item-label">支付时间：</view>
        <view class="order-detail-item-value">{{ state.details.transactionTime }}</view>
      </view>
    </view>
    <view class="order-detail-bottom">
      <view v-if="state.details.orderStateCode === 3" class="order-detail-bottom-btn" @click="btnClick('afterSales')"
        >售后</view
      >
      <view
        v-if="[2, 5].includes(state.details.orderStateCode)"
        class="order-detail-bottom-btn"
        @click="btnClick('buyAgain')"
        >重新购买</view
      >
      <template v-if="state.details.orderStateCode === 1">
        <view class="order-detail-bottom-num">
          需支付：
          <view class="order-detail-bottom-price"
            ><text class="unit">￥</text>{{ state.details.amount.integer
            }}<text class="float">{{ state.details.amount.fraction }}</text></view
          >
        </view>
        <view @click="paymentOrder" class="order-detail-bottom-btn primary-btn">
          立即支付
          <view class="order-detail-bottom-btn-time"
            >剩余{{ state.details.pendingTime.minutes }}：{{ state.details.pendingTime.seconds }}</view
          >
        </view>
      </template>
    </view>
  </view>
  <dialogAfterSales v-model:visible="dialogVisible" />
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import dialogAfterSales from '@/components/dialog/dialog-after-sales.vue'
import { onLoad } from '@dcloudio/uni-app'
import { getOrderDetail, getOrderPayment } from '@/api/my'
import { removeTrailingZeros, callbackTime } from '@/utils/common'
import { payment } from '@/utils/common'

const dialogVisible = ref(false)
const state = reactive({
  queryInfo: {},
  details: {
    amount: {
      integer: 0,
      fraction: 0,
    },
  },
}) as any

onLoad((options: any) => {
  if (options) {
    state.queryInfo = options as Record<string, any>
    init()
  }
})

// 初始化
const init = async () => {
  const detailRes: any = await getOrderDetail(state.queryInfo.orderId)
  if (detailRes.code === 2000) {
    state.details =
      {
        ...detailRes.data,
        pendingTime: callbackTime(detailRes.data.paymentExpireTime),
        amount: removeTrailingZeros(detailRes.data?.orderAmount),
      } || {}
  } else {
    state.details = {}
    uni.showToast({
      title: detailRes.msg,
    })
  }
}

// 跳转活动详情
const goActiveDetails = () => {
  if (state.details.orderTypeCode === 1) {
    const { waresId, activityTypeCode } = state.details
    const activeType = {
      1: `/pages/index/detail?id=${waresId}&activeType=${activityTypeCode}`,
      2: `/pages/index/detail?id=${waresId}&activeType=${activityTypeCode}`,
      3: `/pages/price/price-detail?id=${waresId}&activeType=${activityTypeCode}`,
      4: `/pages/vote/vote-details?id=${waresId}&activeType=${activityTypeCode}`,
    } as any
    uni.navigateTo({
      url: activeType[state.details.activityTypeCode],
    })
  }
}

// 支付
const paymentOrder = async () => {
  const { data, msg, code } = (await getOrderPayment(state.queryInfo.orderId)) as any
  if (code === 2000) {
    payment(data, '支付成功，已投票给当前选手', '用户取消支付')
  } else {
    uni.showToast({
      title: msg,
    })
  }
}

const btnClick = (btnName: string) => {
  switch (btnName) {
    case 'afterSales':
      dialogVisible.value = true
      break
    case 'salesDetail':
      uni.navigateTo({ url: `/pages/my/order/sales?id=${1}` })
      break
    case 'buyAgain': // 重新购买
      break
  }
}
const openClick = () => {}
</script>

<style lang="scss">
.order-detail {
  position: relative;
  width: 750rpx;
  height: calc(100vh - 124rpx);
  background: #f7f7f7;
  &-top {
    display: flex;
    align-items: center;
    width: 750rpx;
    height: 130rpx;
    padding: 0 30rpx;
    margin-bottom: 20rpx;
    border-radius: 32rpx;
    background: #ffffff;
    &-text {
      margin-right: 20rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 36rpx;
      color: #222222;
      line-height: 50rpx;
    }
    &-icon {
      width: 24rpx;
      height: 24rpx;
    }
  }
  &-content {
    padding: 30rpx;
    width: 750rpx;
    background: #ffffff;
    border-radius: 32rpx;
    box-sizing: border-box;
  }
  &-item {
    margin-top: 40rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    &-info {
      display: flex;
    }
    &-label {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #333333;
      line-height: 36rpx;
    }
    &-value {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #999999;
      line-height: 36rpx;
    }
    &-img {
      width: 120rpx;
      height: 132rpx;
      border-radius: 32rpx;
    }
    &-bottom {
      display: flex;
      justify-content: center;
      padding: 20rpx 0 30rpx;
      box-sizing: border-box;
    }
    &-right {
      position: relative;
      flex: 1;
      min-height: 132rpx;
      padding-top: 10rpx;
      margin-left: 30rpx;
    }
    &-title {
      margin-bottom: 16rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 32rpx;
      color: #222222;
      line-height: 44rpx;
    }
    &-tip {
      display: flex;
      align-items: center;
      &s {
        display: flex;
        align-items: center;
        justify-content: center;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        line-height: 36rpx;
        height: 36rpx;
        border-radius: 8rpx;
        padding: 0 10rpx;
        &.blue {
          color: #1ca2ff;
          background: rgba(28, 162, 255, 0.15);
        }
        &.red {
          color: #fd8db5;
          background: rgba(254, 160, 194, 0.25);
        }
        + .order-item-tips {
          margin-left: 10rpx;
        }
      }
    }
    &-price {
      display: flex;
      align-items: flex-end;
      font-family: DINAlternate, DINAlternate;
      font-weight: bold;
      font-size: 36rpx;
      color: #333333;
      line-height: 40rpx;
      .unit {
        margin-right: 2rpx;
        font-family: DINAlternate, DINAlternate;
        font-weight: bold;
        font-size: 24rpx;
        color: #333333;
        line-height: 32rpx;
      }
      .float {
        line-height: 30rpx;
        font-size: 24rpx;
      }
    }
  }
  &-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 750rpx;
    height: 170rpx;
    background: #feffff;
    box-shadow: 0rpx -4rpx 8rpx 0rpx rgba(238, 238, 238, 0.5);
    border-radius: 24rpx 24rpx 0rpx 0rpx;
    padding: 20rpx 30rpx;
    box-sizing: border-box;
    &-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 690rpx;
      height: 100rpx;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 50rpx;
      border: 2rpx solid #999999;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 36rpx;
      color: #666666;
      line-height: 36rpx;
      &-time {
        margin-top: 2rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        color: #ffffff;
        line-height: 36rpx;
      }
      &.primary-btn {
        width: 360rpx;
        height: 100rpx;
        background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
        border: none;
        border-radius: 50rpx;
        margin: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 32rpx;
        color: #ffffff;
        line-height: 36rpx;
      }
    }
    &-num {
      display: flex;
      align-items: flex-end;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #333333;
      line-height: 42rpx;
    }
    &-price {
      display: flex;
      align-items: flex-end;
      font-family: DINAlternate, DINAlternate;
      font-weight: bold;
      font-size: 48rpx;
      color: #f8464f;
      line-height: 56rpx;
      .unit {
        margin-right: 2rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 28rpx;
        color: #f8464f;
        line-height: 40rpx;
      }
      .float {
        line-height: 38rpx;
        font-size: 28rpx;
      }
      .num {
        margin-left: 16rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 22rpx;
        color: #f8464f;
        line-height: 38rpx;
        &.gray {
          color: rgba(153, 153, 153, 1);
        }
      }
    }
  }
}
</style>
