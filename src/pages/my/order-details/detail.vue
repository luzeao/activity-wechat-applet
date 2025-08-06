<template>
  <view class="voting-details">
    <view class="record-item">
      <view class="time-status">
        <view class="time"><span class="label">下单时间：</span>2024-12-15 10:12:28</view>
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
        <view class="delete-order" @click="deleteOrder">删除</view>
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
          <view class="verify" v-if="orderData.orderStateCode === OrderStateEnums.Paid" @click="goWrite"> 核销 </view>
        </view>
      </view>
    </view>

    <view class="title" v-if="isNotEmpty(storeList)">已选商家列表</view>
    <view class="store-list" v-if="isNotEmpty(storeList)">
      <EtalyaMerchantCard :filterList="storeList" :gap="20" @merchantDetail="merchantDetail" :isOrder="1" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { isEmpty, isNotEmpty, payment, navigateToPage, localImageUrl } from '@/utils/common'
import EtalyaMerchantCard from '@/components/Etalya/merchantCard.vue'
import { onLoad } from '@dcloudio/uni-app'
import {
  closeOrderAPI,
  deleteOrderAPI,
  getOrderDetailAPI,
  getOrderPrePayInfoAPI,
  getOrderSelectedMerchantRecordAPI,
} from '@/https/order'
import { ActivityCustomerOrderInfoVo, ActivityCustomerOrderSelectedMerchantRecordVo } from '@/https/order/index.d'
import { OrderStateEnums } from '@/types/enums.d'

const orderId = ref<string>('')
const orderData = ref<ActivityCustomerOrderInfoVo>({} as ActivityCustomerOrderInfoVo)
const storeList = ref<ActivityCustomerOrderSelectedMerchantRecordVo[]>([])
/**
 * 跳转商家详情
 * @param item 商家
 */
const merchantDetail = (item: any) => {
  const { agencyId, allowContact } = item
  navigateToPage('/pages/activity/activityDetail/components/selectStore/organizationDetail', {
    agencyId,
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
const afterSale = () => {}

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
      height: 40rpx;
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
        background: #f8f7fa;
        font-size: 32rpx;
        color: #0d0919;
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
</style>
