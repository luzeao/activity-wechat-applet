<template>
  <view class="voting-details">
    <view
      class="refund-box"
      v-if="
        refundInfo.refundStateCode === OrderRefundStateEnums.Processing ||
        refundInfo.refundStateCode === OrderRefundStateEnums.Refused
      "
    >
      <view class="refund-title">
        {{ refundInfo.refundStateCode == OrderRefundStateEnums.Processing ? '商家处理中' : '商家已拒绝' }}
      </view>
      <view class="refund-item" v-if="refundInfo.refundStateCode == OrderRefundStateEnums.Processing">
        <view class="refund-content">请耐心等待商家处理，若商家超时处理，系统将自动退款给您</view>
      </view>
      <view class="refund-item" v-if="refundInfo.refundStateCode == OrderRefundStateEnums.Refused">
        <view class="refund-time">申请时间：{{ refundInfo.refundTime }}</view>
        <view class="refund-content">拒绝原因：{{ refundInfo.rejectReason }}</view>
      </view>
    </view>
    <view class="record-item">
      <view class="time-status">
        <view class="time"><span class="label">下单时间：</span>{{ orderData.orderTime }}</view>
        <view :class="`status_${orderData?.orderStateCode} status`">{{ orderData?.orderStateDesc }}</view>
      </view>
      <view class="title">
        {{ orderData?.activityTitle }}
      </view>
      <view class="goods-info">
        <view class="good-image">
          <image :src="orderData.productCoverPicture" mode="scaleToFill" />
        </view>
        <view class="good-title">{{ orderData.productName }}</view>
        <view class="good-num-price">
          <view class="good-price">￥{{ orderData.orderAmount }}</view>
          <view class="good-num">x1</view>
        </view>
      </view>
      <view
        ><span style="color: #999" v-if="orderData.orderStateCode === OrderStateEnums.Verified">核销时间: </span
        >{{ orderData.verificationTime }}</view
      >
      <view
        ><span style="color: #999" v-if="orderData.orderStateCode === OrderStateEnums.Verified">核销人: </span
        >{{ orderData.verifierName }}</view
      >
      <view class="expire-time" v-if="orderData.orderStateCode === OrderStateEnums.WaitingPayment"
        >剩余支付时间：{{ getCountdownTime(orderData.paymentExpireTime) }}</view
      >
      <view class="button-info">
        <view class="delete-order" @click="deleteOrder" v-if="orderData.orderStateCode != OrderStateEnums.Paid"
          >删除</view
        >
        <view class="right-button">
          <view
            class="cancel-pay"
            v-if="orderData.orderStateCode === OrderStateEnums.WaitingPayment"
            @click="cancelOrder"
          >
            取消支付
          </view>
          <view class="pay-now" v-if="orderData.orderStateCode === OrderStateEnums.WaitingPayment" @click="payOrder">
            立即支付
          </view>
          <view
            class="cancel-pay"
            v-if="
              orderData.orderStateCode === OrderStateEnums.Paid || orderData.orderStateCode === OrderStateEnums.Verified
            "
            @click="afterSale"
          >
            申请售后
          </view>
          <view
            class="cancel-pay"
            v-if="refundInfo.refundStateCode == OrderRefundStateEnums.Processing"
            @click="cancelAfterSale"
          >
            撤销申请
          </view>

          <view class="verify" v-if="orderData.orderStateCode === OrderStateEnums.Paid" @click="goWrite"> 核销 </view>
        </view>
      </view>
    </view>

    <view class="title" v-if="isNotEmpty(storeList)">已选商家列表</view>
    <view class="store-list" v-if="isNotEmpty(storeList)">
      <EtalyaMerchantCard :filterList="storeList" :gap="20" @merchantDetail="merchantDetail" :isOrder="1" />
    </view>

    <uni-popup ref="popupRef" type="bottom" :safe-area="false" :mask-click="false">
      <view class="popup-content">
        <view class="popup-title">
          <text>申请退款</text>
          <view class="close-icon" @click="closePopup">
            <image src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon.png" />
          </view>
        </view>
        <view class="popup-content-item">
          <view><text style="color: #ff5858">*</text>退款原因</view>

          <view class="radio-item" v-for="(item, index) in radioList" :key="index" @click="radioClick(index)">
            <view class="radio-item-text">{{ item.name }}</view>

            <view class="radio-item-icon" :class="{ checked: item.checked }">
              <uni-icons type="checkmarkempty" size="12" color="#fff" v-if="item.checked" />
            </view>
          </view>
        </view>
        <view
          class="button"
          @click="confirmRadio"
          :style="{ backgroundColor: radioList.find((item) => item.checked)?.checked ? '#8041E6' : '#F8F7FA' }"
          >确定</view
        >
      </view>
    </uni-popup>

    <uni-popup ref="confirmPopupRef" type="bottom" :safe-area="false" :mask-click="false">
      <view class="popup-content">
        <view class="popup-title">
          <text>确认退款信息</text>
          <view class="close-icon" @click="closeConfirmPopup">
            <image src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon.png" />
          </view>
        </view>

        <view class="product-info">
          <view class="goods-info">
            <view class="good-image">
              <image :src="orderData.productCoverPicture" mode="scaleToFill" />
            </view>
            <view class="good-title">{{ orderData.productName }}</view>
            <view class="good-num-price">
              <view class="good-price">￥{{ orderData.orderAmount }}</view>
              <view class="good-num">x1</view>
            </view>
          </view>
          <view class="refund-info">
            <view class="refund-reason">
              <view class="refund-reason-title">退款原因</view>
              <view class="refund-reason-content">{{ radioList.find((item) => item.checked)?.name }}</view>
            </view>
            <view class="refund-reason">
              <view class="refund-reason-title">退款金额</view>
              <view class="refund-reason-content" style="color: #8041e6">￥{{ orderData.orderAmount }}</view>
            </view>
          </view>
        </view>

        <view
          class="button"
          @click="confirmRefund"
          :style="{ backgroundColor: radioList.find((item) => item.checked)?.checked ? '#8041E6' : '#F8F7FA' }"
          >确定</view
        >
      </view>
    </uni-popup>

    <uni-popup ref="dialogPopupRef" type="center" :safe-area="false" :mask-click="false">
      <view class="confirm-popup-content">
        <view class="confirm-popup-title">您的售后申请提交成功</view>
        <view class="confirm-popup-info">商家会在3个工作日联系您</view>
        <view class="confirm-popup-button" @click="confirmDialog">确定{{ countDownTime }}</view>
      </view>
    </uni-popup>

    <uni-popup ref="afterSalePopupRef" type="bottom" :safe-area="false" :mask-click="false">
      <view class="popup-content">
        <view class="popup-title">
          <text>联系商家</text>
          <view class="close-icon" @click="afterSalePopupRef?.close()">
            <image src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon.png" />
          </view>
        </view>
        <view class="business-info">
          <view>订单已超出售后有效期 如有其它诉求，您可联系商家处理</view>
          <view class="call-button" @click="makePhoneCall">致电商家</view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { isEmpty, isNotEmpty, payment, navigateToPage, localImageUrl } from '@/utils/common'
import EtalyaMerchantCard from '@/components/Etalya/merchantCard.vue'
import { onLoad } from '@dcloudio/uni-app'
import {
  cancelOrderRefundAPI,
  closeOrderAPI,
  deleteOrderAPI,
  getOrderContactMerchantPhoneAPI,
  getOrderDetailAPI,
  getOrderPrePayInfoAPI,
  getOrderRefundInfoAPI,
  getOrderSelectedMerchantRecordAPI,
  submitOrderRefundAPI,
} from '@/https/order'
import {
  ActivityCustomerOrderInfoVo,
  ActivityCustomerOrderSelectedMerchantRecordVo,
  RefundOrderInfoVo,
} from '@/https/order/index.d'
import { OrderRefundStateEnums, OrderStateEnums } from '@/types/enums.d'
const popupRef = ref(null)
const confirmPopupRef = ref(null)
const dialogPopupRef = ref(null)
const afterSalePopupRef = ref(null)
const orderId = ref<string>('')
const countDownTime = ref<number>(5)
const confirmRefundTimer = ref<number | null>(null)
const orderData = ref<ActivityCustomerOrderInfoVo>({} as ActivityCustomerOrderInfoVo)
const storeList = ref<ActivityCustomerOrderSelectedMerchantRecordVo[]>([])
const refundInfo = ref<RefundOrderInfoVo>({} as RefundOrderInfoVo)
const phoneNumber = ref<string>('')
const radioList = ref([
  {
    name: '不想要了',
    checked: false,
  },
  {
    name: '商户未履约',
    checked: false,
  },
  {
    name: '协商退款',
    checked: false,
  },
])

/**
 * 点击选中
 */
const radioClick = (index: number) => {
  radioList.value = radioList.value.map((item, i) => {
    return {
      ...item,
      checked: i == index,
    }
  })
}

/**
 * 关闭原因
 */
const closePopup = () => {
  popupRef.value?.close()
  radioList.value = radioList.value.map((item, i) => {
    return {
      ...item,
      checked: false,
    }
  })
}

/**
 * 关闭确认信息弹窗
 */
const closeConfirmPopup = () => {
  confirmPopupRef.value?.close()
  radioList.value = radioList.value.map((item, i) => {
    return {
      ...item,
      checked: false,
    }
  })
}

/**
 * 原因弹窗确定
 */
const confirmRadio = () => {
  if (radioList.value.find((item) => item.checked)) {
    popupRef.value?.close()
    confirmPopupRef.value?.open()
  } else {
    uni.showToast({
      title: '请选择退款原因',
      icon: 'none',
    })
  }
}

/**
 * 确认退款
 */
const confirmRefund = async () => {
  confirmPopupRef.value?.close()
  const reason = radioList.value.find((item) => item.checked)?.name
  const res = await submitOrderRefundAPI({ orderId: orderId.value, refundReason: reason })
  if (res.successful) {
    uni.showToast({
      title: '退款申请已提交',
      icon: 'none',
    })
    dialogPopupRef.value?.open()
    confirmRefundTimer.value = setInterval(() => {
      countDownTime.value--
      if (countDownTime.value <= 0) {
        clearInterval(confirmRefundTimer.value as unknown as number)
        dialogPopupRef.value?.close()
        countDownTime.value = 5
        getOrderDetail()
        getOrderRefundInfo()
      }
    }, 1000)
  } else {
    uni.showToast({
      title: res.message,
      icon: 'none',
    })
  }
}

/**
 * 确认信息弹窗确定
 */
const confirmDialog = () => {
  dialogPopupRef.value?.close()
  countDownTime.value = 5
  clearInterval(confirmRefundTimer.value as unknown as number)
  getOrderDetail()
  getOrderRefundInfo()
}

/**
 * 致电商家
 */
const makePhoneCall = () => {
  uni.makePhoneCall({
    phoneNumber: phoneNumber.value,
  })
}

/**
 * 跳转商家详情
 * @param item 商家
 */
const merchantDetail = (item: any) => {
  const { merchantId, allowContact } = item
  navigateToPage('/pages/activity/activityDetail/components/selectStore/organizationDetail', {
    merchantId,
    allowContact,
  })
}

/**
 * 跳转到核销页面
 */
const goWrite = () => {
  navigateToPage('/pages/my/write-off/index', { id: orderData.value.orderId, type: 'order' })
}

/**
 * 支付订单
 */
const payOrder = async () => {
  const result = await getOrderPrePayInfoAPI(orderData.value.orderId)
  payment(result, '支付成功', '支付已取消', (isPaid) => {
    if (isPaid) {
      // 订单记录页支付成功不需要跳转页面
      getOrderDetail()
    } else {
      // 支付失败只提示，不刷新页面
      uni.showToast({
        title: '支付未完成',
        icon: 'none',
      })
    }
  })
}

/**
 * 取消订单回调
 */
const cancelOrder = () => {
  uni.showModal({
    title: '提示',
    content: '确定要取消订单吗？',
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '取消中...' })
        const { successful, message } = await closeOrderAPI(orderData.value.orderId)
        if (successful) {
          uni.showToast({ title: '取消成功' })
          getOrderDetail()
        } else {
          uni.showToast({ title: message })
        }
      }
    },
  })
}

const timer = ref(null)
const getCountdownTime = (expireTime: string) => {
  // 将日期字符串转换为 ISO 8601 格式
  const formattedExpireTime = expireTime.replace(' ', 'T')
  const end = new Date(formattedExpireTime).getTime()
  const now = new Date().getTime()
  const diff = end - now

  if (diff <= 0) {
    return '已过期'
  }
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  return `${minutes}分${seconds}秒`
}

/**
 * 获取订单详情
 */
const getOrderDetail = async () => {
  const data = await getOrderDetailAPI(orderId.value)
  orderData.value = data
  if (
    orderData.value.orderStateCode == OrderStateEnums.Paid ||
    orderData.value.orderStateCode == OrderStateEnums.Verified ||
    orderData.value.orderStateCode == OrderStateEnums.AfterSale
  ) {
    getMerchantPhone()
    getOrderRefundInfo()
  }
}

/**
 * 获取订单退款信息
 */
const getOrderRefundInfo = async () => {
  const data = await getOrderRefundInfoAPI(orderId.value)
  refundInfo.value = data
}

/**
 * 获取商家联系方式
 */
const getMerchantPhone = async () => {
  const data = await getOrderContactMerchantPhoneAPI(orderId.value)
  phoneNumber.value = data
}

/**
 * 获取商家
 */
const getStoreList = async () => {
  const { items } = await getOrderSelectedMerchantRecordAPI(orderId.value)
  storeList.value = items
}

/**
 * 删除订单
 * @param item 列表项
 */
const deleteOrder = async () => {
  uni.showModal({
    title: '提示',
    content: '确定要删除订单吗？',
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '删除中...' })
        const { successful, message } = await deleteOrderAPI(orderData.value.orderId)
        uni.hideLoading()
        if (successful) {
          uni.showToast({ title: '删除成功', icon: 'none' })
          getOrderDetail()
        } else {
          uni.showToast({ title: message, icon: 'none' })
        }
      } else if (res.cancel) {
        uni.showToast({ title: '取消删除', icon: 'none' })
      }
    },
  })
}

/**
 * 申请售后
 */
const afterSale = () => {
  if (orderData.value.orderStateCode == OrderStateEnums.Paid && !orderData.value.isFree) {
    popupRef.value?.open()
  } else {
    afterSalePopupRef.value?.open()
  }
}

/**
 * 撤销申请
 */
const cancelAfterSale = () => {
  uni.showModal({
    title: '提示',
    content: '确定要撤销申请吗？',
    success: async (res) => {
      if (res.confirm) {
        const { successful, message } = await cancelOrderRefundAPI(orderData.value.orderId)
        if (successful) {
          uni.showToast({ title: '撤销成功', icon: 'none' })
          getOrderDetail()
        } else {
          uni.showToast({ title: message, icon: 'none' })
        }
      }
    },
  })
}

onLoad((options: any) => {
  orderId.value = options.orderId
  getOrderDetail()
  getStoreList()
})
// 在 onUnmounted 中清除定时器
onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
})
</script>

<style lang="scss" scoped>
.voting-details {
  min-height: 100vh;
  background: #f8f7fa;
  padding: 20rpx;
}
.refund-box {
  width: 100%;
  padding: 20rpx;
  margin-bottom: 20rpx;
  background-color: #fff;
  border-radius: 16rpx;
  .refund-title {
    font-weight: bold;
    font-size: 36rpx;
    color: #8041e6;
    margin-bottom: 10rpx;
  }
  .refund-item {
    display: flex;
    flex-direction: column;
    gap: 10rpx;
    .refund-time {
      font-size: 32rpx;
      color: #0d0919;
    }
  }
  .refund-content {
    font-size: 28rpx;
    color: #999999;
  }
}

.title {
  font-weight: bold;
  font-size: 32rpx;
  color: #0d0919;
  line-height: 45rpx;
  margin-top: 30rpx;
}
.record-item {
  background: #fff;
  border-radius: 24rpx;
  flex-shrink: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 20rpx;
  gap: 20rpx;
  .time-status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .time {
      font-size: 32rpx;
      color: #0d0919;
      .label {
        font-size: 32rpx;
        color: #999999;
      }
    }
    .status {
      padding: 5rpx 15rpx;
      border-radius: 8rpx;
      font-weight: 400;
      font-size: 24rpx;
    }
    .status_1 {
      background-color: #ff585810;
      color: #ff5858;
    }

    .status_2 {
      background-color: #4d4b5310;
      color: #666666;
    }

    .status_3 {
      background-color: #4d4b5310;
      color: #666666;
    }

    .status_4 {
      background-color: #13b10810;
      color: #13b108;
    }

    .status_5 {
      background-color: #f2ebfd;
      color: #8041e6;
    }

    .status_6 {
      background-color: #ebb50010;
      color: #ebb500;
    }

    .status_7 {
      background-color: #ebb50010;
      color: #ebb500;
    }
  }
  .title {
    font-weight: 800;
    font-size: 32rpx;
    color: #0d0919;
    line-height: 45rpx;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2; /* 限制在一个块元素显示的文本的行数 */
    overflow: hidden; /* 隐藏溢出的内容 */
    text-overflow: ellipsis; /* 显示省略符号来代表被修剪的文本 */
    vertical-align: top;

    .tag {
      width: 112rpx;
      height: 36rpx;
      padding: 1rpx 4rpx;
      border-radius: 5rpx;
      vertical-align: top;
      font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
      margin-right: 10rpx;
      font-weight: 800;
      font-size: 26rpx;
      color: #ffffff;
      display: inline-block;
      text-align: center;
      line-height: 36rpx;
      margin-top: 5rpx;
    }
  }
  .goods-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .good-image {
      width: 200rpx;
      height: 150rpx;
      margin-right: 20rpx;
      image {
        width: 100%;
        height: 100%;
      }
    }
    .good-title {
      flex: 1;
      font-weight: 800;
      font-size: 32rpx;
      color: #0d0919;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .good-num-price {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      .good-price {
        font-weight: 800;
        font-size: 32rpx;
        color: #8041e6;
        line-height: 45rpx;
      }
      .good-num {
        font-weight: normal;
        font-size: 32rpx;
        color: #0d0919;
        line-height: 45rpx;
      }
    }
  }
  .expire-time {
    font-size: 32rpx;
    color: #ff5858;
    line-height: 45rpx;
    display: flex;
    justify-content: flex-end;
  }
  .button-info {
    display: flex;
    align-items: center;
    flex: 1;
    .delete-order {
      width: 136rpx;
      height: 72rpx;
      background: #f8f7fa;
      border-radius: 36rpx 36rpx 36rpx 36rpx;
      font-weight: normal;
      font-size: 32rpx;
      color: #ff5858;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .right-button {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-shrink: 0;
      flex: 1;
      gap: 10rpx;
      .cancel-pay {
        width: 200rpx;
        height: 72rpx;
        background: #f2ebfd;
        font-size: 32rpx;
        color: #8041e6;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 36rpx;
      }
      .pay-now {
        width: 200rpx;
        height: 72rpx;
        background: #f2ebfd;
        border-radius: 36rpx;
        font-size: 32rpx;
        color: #8041e6;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .verify {
        width: 200rpx;
        height: 72rpx;
        background: #f2ebfd;
        border-radius: 36rpx;
        font-size: 32rpx;
        color: #8041e6;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}

.popup-content {
  width: 100%;

  background: #ffffff;
  border-radius: 32rpx 32rpx 0rpx 0rpx;
  padding-top: 32rpx;
  padding-bottom: 80rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;

  .popup-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24rpx;
    font-weight: bold;
    font-size: 32rpx;
    color: #0d0919;
    .close-icon {
      width: 40rpx;
      height: 40rpx;
      image {
        width: 100%;
        height: 100%;
      }
    }
  }
  .button {
    width: 710rpx;
    height: 80rpx;
    border-radius: 44rpx 44rpx 44rpx 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    color: #fff;
    font-weight: bold;
    margin: auto;
    background-color: #8041e6;
  }
}
.popup-content-item {
  display: flex;
  flex-direction: column;
  gap: 40rpx;
  padding: 42rpx 30rpx 49rpx 30rpx;
  .radio-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .radio-item-text {
      font-size: 28rpx;
      color: #0d0919;
    }
    .radio-item-icon {
      width: 36rpx;
      height: 36rpx;
      border-radius: 50%;
      border: 2rpx solid #999999;
      display: flex;
      align-items: center;
      justify-content: center;
      &.checked {
        background-color: #8041e6;
        border: none;
      }
    }
  }
}
.product-info {
  padding: 42rpx 20rpx 129rpx 20rpx;
  display: flex;
  flex-direction: column;
  gap: 40rpx;
  .goods-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .good-image {
      width: 200rpx;
      height: 150rpx;
      margin-right: 20rpx;
      image {
        width: 100%;
        height: 100%;
      }
    }
    .good-title {
      flex: 1;
      font-weight: 800;
      font-size: 32rpx;
      color: #0d0919;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .good-num-price {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      .good-price {
        font-weight: 800;
        font-size: 32rpx;
        color: #8041e6;
        line-height: 45rpx;
      }
      .good-num {
        font-weight: normal;
        font-size: 32rpx;
        color: #0d0919;
        line-height: 45rpx;
      }
    }
  }
  .refund-info {
    display: flex;
    flex-direction: column;
    gap: 40rpx;
    .refund-reason {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .refund-reason-title {
        font-weight: bold;
        font-size: 32rpx;
        color: #121212;
      }
      .refund-reason-content {
        font-size: 32rpx;
        color: #121212;
      }
    }
  }
}

.confirm-popup-content {
  width: 640rpx;
  height: 400rpx;
  background: #ffffff;
  border-radius: 24rpx 24rpx 24rpx 24rpx;
  border: 1rpx solid #707070;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60rpx 80rpx;
  .confirm-popup-title {
    font-weight: 800;
    font-size: 48rpx;
    color: #0d0919;
  }
  .confirm-popup-info {
    font-size: 32rpx;
    color: #0d0919;
    margin: 10rpx 0 70rpx 0;
  }
  .confirm-popup-button {
    width: 459rpx;
    height: 88rpx;
    border-radius: 44rpx 44rpx 44rpx 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    color: #fff;
    font-weight: bold;
    margin: auto;
    background-color: #8041e6;
  }
}
.business-info {
  width: 547rpx;
  display: flex;
  flex-direction: column;
  gap: 30rpx;
  align-items: center;
  justify-content: center;
  margin: 57rpx auto 387rpx auto;
  .view {
    width: 547rpx;
    font-size: 28rpx;
    color: #0d0919;
    text-align: center;
  }
  .call-button {
    width: 260rpx;
    height: 80rpx;
    background: #8041e6;
    border-radius: 44rpx 44rpx 44rpx 44rpx;
    font-size: 32rpx;
    color: #fff;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
