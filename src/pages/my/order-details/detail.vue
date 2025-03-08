<template>
  <view class="voting-details">
    <!-- 订单卡片 -->
    <template v-if="orderData">
      <view :class="['record-item', orderData.orderStateCode]">
        <text :class="['status', `type_${orderData.orderStateCode}`]">
          {{ orderData.orderStateDesc }}
        </text>

        <view class="venue-tag">
          <image :src="orderData.agencyLogo" mode="aspectFit" class="logo" v-if="orderData.agencyLogo" />
          <view class="empty" v-else-if="orderData.agencyName">
            {{ orderData.agencyName[0] }}
          </view>
          <text class="text">{{ orderData.agencyName }}</text>
        </view>
        <view class="body">
          <view class="storeImg">
            <image
              class="img"
              :src="orderData.coverPictureUrl ? orderData.coverPictureUrl : hotquesheng"
              mode="aspectFill"
            />
          </view>
          <view class="goods-info">
            <view class="goods-title">{{ orderData.orderSubjectName }}</view>
            <view class="price"> ¥ {{ orderData.orderAmount }} </view>
            <!-- <view class="location" v-if="[1, 4].includes(orderData.orderStateCode)">
                <image src="@/assets/images/address_icon.svg" mode="widthFix" class="icon" />
                <view class="text"> {{ orderData.activityAddress }}</view>
              </view> -->
            <view class="time"> 订单时间：{{ orderData.orderTime }} </view>
          </view>
        </view>
        <view class="other" v-if="orderData.orderStateCode === 1">
          <view class="time">剩余支付时间：{{ getCountdownTime(orderData.paymentExpireTime) }}</view>
          <view class="actions">
            <view class="cancel" @click="cancelOrder()"> 取消支付 </view>
            <view class="pay" @click="payOrder()"> 立即支付 </view>
          </view>
        </view>
        <view class="payed" v-if="orderData.orderStateCode === 4"> 支付时间{{ orderData.transactionTime }} </view>
      </view>
    </template>
    <view class="title">已选商家列表</view>
    <view class="store-list">
      <EtalyaMerchantCard :filterList="storeList" :gap="20" @merchantDetail="merchantDetail" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import hotquesheng from '@/assets/images/hotquesheng.svg'
import { cancelOrderpending, payOrderpending } from '@/api/group'
import { getTransactionOrder, getSelectedMerchantRecords } from '@/api/order'
import { payment } from '@/utils/common'
import EtalyaMerchantCard, { MerchantItem } from '@/components/Etalya/merchantCard.vue'
import { onLoad } from '@dcloudio/uni-app'
interface orderData {
  orderId: string
  orderStateCode: number
  orderStateDesc: string
  orderSubjectName: string
  orderAmount: number
  orderTime: string
  transactionTime: string
  paymentExpireTime: string
  coverPictureUrl: string
  activityAddress: string
  agencyLogo: string
  agencyName: string
}
const orderId = ref<string>('')
const orderData = ref<orderData>()

const storeList = ref<MerchantItem[]>([])
const merchantDetail = (item: MerchantItem) => {
  if (item.existedDetails) {
    uni.navigateTo({
      url: `/pages/activity/enroll/organizationDetail?agencyId=${item.agencyId}`,
    })
  }
}
const payOrder = async () => {
  const res: any = await payOrderpending(orderData.value.orderId)
  console.log(res, 'res')
  payment(res.data, '支付成功', '支付已取消', (isPaid) => {
    if (isPaid) {
      // 支付成功，跳转到成功页面
      // uni.navigateTo({
      //   url: '/pages/activity/enroll/successful?text=查看更多活动',
      // })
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
        const res = await cancelOrderpending(orderData.value.orderId)
        if (res.code === 2000) {
          uni.showToast({ title: '取消成功' })
          getOrderDetail()
        } else {
          uni.showToast({ title: res.msg })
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
  const res: any = await getTransactionOrder(orderId.value)
  if (res.code === 2000) {
    orderData.value = res.data
  }
}
const getStoreList = async () => {
  const res: any = await getSelectedMerchantRecords(orderId.value)
  if (res.code === 2000) {
    storeList.value = res.data.items
  }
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
.payed {
  color: #5c5869;
  padding: 24rpx 20rpx;
  font-size: 20rpx;
  border-top: 2rpx solid #f7f4ff;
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
    display: flex;
    align-items: center;
    justify-content: space-between;

    .time {
      font-size: 20rpx;
      color: #f34129;
    }

    .actions {
      display: flex;
      gap: 28rpx;

      .cancel {
        font-size: 24rpx;
        color: rgb(153, 153, 153);
      }

      .pay {
        font-size: 24rpx;
        color: #8041e6;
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
