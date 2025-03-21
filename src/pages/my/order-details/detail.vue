<template>
  <view class="voting-details">
    <!-- 订单卡片 -->
    <template v-if="isNotEmpty(orderData)">
      <view :class="['record-item', orderData.orderStateCode]">
        <text :class="['status', `type_${orderData.orderStateCode}`]">
          {{ orderData.orderStateDesc }}
        </text>

        <view class="venue-tag">
          <text class="text">{{ orderData.agencyName }}</text>
        </view>
        <view class="body">
          <view class="storeImg">
            <image
              class="img"
              :src="
                orderData.coverPictureUrl
                  ? orderData.coverPictureUrl
                  : 'https://oss.qieziyk.com/project/customer-wechat-applet//images/hotquesheng.svg'
              "
              mode="aspectFill"
            />
          </view>
          <view class="goods-info">
            <view class="goods-title">{{ orderData.orderSubjectName }}</view>
            <view class="price"> ¥ {{ orderData.orderAmount }} </view>
            <view class="time"> 订单时间：{{ orderData.orderTime }} </view>
          </view>
        </view>
        <view class="other" v-if="orderData.orderStateCode === 1">
          <view class="time">剩余支付时间：{{ getCountdownTime(orderData.paymentExpireTime) }}</view>
          <view class="actions">
            <view class="delete" @click.stop="deleteOrder()">
              <image src="https://oss.qieziyk.com/project/customer-wechat-applet//icons/del-icon.png" />
              删除
            </view>
            <view class="cancel" @click.stop="cancelOrder()"> 取消支付 </view>
            <view class="pay" @click.stop="payOrder()"> 立即支付 </view>
          </view>
        </view>
        <view
          class="bottom-action"
          :style="{ justifyContent: orderData.orderStateCode === 4 ? 'space-between' : 'flex-end' }"
          v-if="orderData.orderStateCode !== 1"
        >
          <view class="payed" v-if="orderData.orderStateCode === 4"> 支付时间{{ orderData.transactionTime }} </view>
          <view class="cancel" @click.stop="deleteOrder(item)">
            <image src="https://oss.qieziyk.com/project/customer-wechat-applet//icons/del-icon.png" class="icon" />
            删除
          </view>
        </view>
      </view>
    </template>
    <view class="title">已选商家列表</view>
    <view class="store-list">
      <EtalyaMerchantCard :filterList="storeList" :gap="20" @merchantDetail="merchantDetail" :isOrder="1" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { isEmpty, isNotEmpty, payment, navigateToPage } from '@/utils/common'
import EtalyaMerchantCard, { MerchantItem } from '@/components/Etalya/merchantCard.vue'
import { onLoad } from '@dcloudio/uni-app'
import {
  cancelCustomerPendingOrderAPI,
  deleteOrderAPI,
  getCustomerPrePayOrderAPI,
  getCustomerTransactionOrderActivityMerchantRecordAPI,
  getCustomerTransactionOrderInfoAPI,
} from '@/https/customer'
import { CustomerTransactionOrderRecordResponse } from '@/https/customer/index.d'

const orderId = ref<string>('')
const orderData = ref<CustomerTransactionOrderRecordResponse>()

const storeList = ref<MerchantItem[]>([])
const merchantDetail = (item: MerchantItem) => {
  if (item.existedDetails) {
    const { agencyId, allowContact } = item
    navigateToPage('/pages/activity/enroll/organizationDetail', { agencyId, allowContact })
  }
}
const payOrder = async () => {
  const result = await getCustomerPrePayOrderAPI(orderData.value.orderId)
  payment(result, '支付成功', '支付已取消', (isPaid) => {
    if (isPaid) {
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
const cancelOrder = () => {
  uni.showModal({
    title: '提示',
    content: '确定要取消订单吗？',
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '取消中...' })
        const {
          data: { state },
          msg,
        } = await cancelCustomerPendingOrderAPI(orderData.value.orderId)
        if (state) {
          uni.showToast({ title: '取消成功' })
          getOrderDetail()
        } else {
          uni.showToast({ title: msg })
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

const getOrderDetail = async () => {
  const data = await getCustomerTransactionOrderInfoAPI(orderId.value)
  orderData.value = data
}
const getStoreList = async () => {
  const { items } = await getCustomerTransactionOrderActivityMerchantRecordAPI(orderId.value)
  storeList.value = items
}
const deleteOrder = async () => {
  if (isEmpty(orderData.value)) return
  uni.showModal({
    title: '提示',
    content: '确定要删除订单吗？',
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '删除中...' })
        const {
          data: { state },
          msg,
        } = await deleteOrderAPI(orderData.value.orderId)
        uni.hideLoading()
        if (state) {
          uni.showToast({ title: '删除成功', icon: 'none' })
          uni.navigateBack()
        } else {
          uni.showToast({ title: msg, icon: 'none' })
        }
      } else if (res.cancel) {
        uni.showToast({ title: '取消删除', icon: 'none' })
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
.bottom-action {
  width: 100%;
  border-top: 1px solid #f5f5f5;
  display: flex;
  align-items: center;
  height: 88rpx;
  padding-right: 20rpx;
  .payed {
    color: #5c5869;
    padding: 24rpx 20rpx;
    font-size: 20rpx;
  }
  .cancel {
    height: 64rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f8f7fa;
    border-radius: 40rpx;
    padding: 12rpx 32rpx;
    image {
      width: 30rpx;
      height: 30rpx;
      display: block;
    }
  }
}

.voting-details {
  min-height: 100vh;
  background: #f8f7fa;
  padding: 20rpx;
}
.record-item {
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;

  .other {
    padding: 30rpx 20rpx;

    .time {
      font-size: 25rpx;
      color: #f34129;
      margin-bottom: 12rpx;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 20rpx;
      .delete {
        height: 64rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #f8f7fa;
        border-radius: 40rpx;
        padding: 12rpx 32rpx;
        image {
          width: 30rpx;
          height: 30rpx;
          display: block;
        }
      }
      .cancel {
        font-size: 28rpx;
        color: #8041e6;
        background-color: #f2ecfc;
        border-radius: 40rpx;
        padding: 12rpx 32rpx;
      }

      .pay {
        font-size: 28rpx;
        color: #fff;
        background-color: #8041e6;
        border-radius: 40rpx;
        padding: 12rpx 32rpx;
      }
    }
  }

  .status {
    top: 0;
    right: 20rpx;
    font-size: 24rpx;
    position: absolute;
    height: 52rpx;
    min-width: 112rpx;
    padding: 0 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0 0 8rpx 8rpx;
    color: #c7c2ca;
    background-color: #efeff0;

    &.type_1 {
      color: #8041e6;
      background-color: #f2ecfd;
    }

    &.type_4 {
      color: #58bf39;
      background-color: rgb(238, 248, 235);
    }
  }

  .venue-tag {
    display: flex;
    align-items: center;
    padding: 20rpx 20rpx 16rpx;
    gap: 8rpx;

    .empty {
      width: 36rpx;
      height: 36rpx;
      border-radius: 50%;
      background-color: #8b6ef9;
      color: #fff;
      font-size: 24rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .logo {
      width: 36rpx;
      height: 36rpx;
      border-radius: 50%;
    }

    .text {
      font-size: 24rpx;
      color: #4d4b53;
    }
  }

  .body {
    display: flex;
    padding: 20rpx 20rpx 24rpx;
    gap: 16rpx;
    border-bottom: 2rpx solid #f5f5f5;

    .storeImg {
      width: 232rpx;
      height: 174rpx;
      background-color: #f4f3f4;

      .img {
        width: 100%;
        height: 100%;
      }
    }

    .goods-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 16rpx;

      .goods-title {
        font-size: 28rpx;
        color: #0d0919;
      }

      .price {
        color: #8041e6;
        font-size: 36rpx;
      }

      .location {
        display: flex;
        gap: 6rpx;
        align-items: center;

        .icon {
          width: 16rpx;
        }

        .text {
          color: #999999;
          font-size: 20rpx;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }

      .time {
        font-size: 20rpx;
        color: #999999;
      }
    }
  }
}
.title {
  font-size: 32rpx;
  color: #13111a;
  margin: 30rpx 0;
}
</style>
