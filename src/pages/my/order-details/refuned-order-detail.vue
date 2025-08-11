<template>
  <view class="voting-details">
    <view class="refund-box">
      <view class="refund-title"> 售后完成 </view>
      <view class="refund-item">
        <view class="refund-time">退款时间：{{ refundInfo.successTime }}</view>
        <view class="refund-content">退款金额已原路返回</view>
      </view>
    </view>
    <view class="refund-btn">
      <view class="refund-info-title">退款信息</view>

      <view class="del-order-btn" @click="deleteOrder">删除订单</view>
    </view>
    <view class="record-item">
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
      <view class="refund-info">
        <view class="label">下单时间：</view>
        <view class="value">{{ orderData.orderTime }}</view>
      </view>
      <view class="refund-info">
        <view class="label">退款时间：</view>
        <view class="value">{{ refundInfo.successTime }}</view>
      </view>
      <view class="refund-info">
        <view class="label">退款原因：</view>
        <view class="value">{{ refundInfo.refundReason }}</view>
      </view>
      <view class="refund-info">
        <view class="label">退款金额：</view>
        <view class="value">{{ refundInfo.refundAmount }}</view>
      </view>
      <view class="refund-info">
        <view class="label">退款编号：</view>
        <view class="value">{{ refundInfo.orderId }}</view>
      </view>
      <view class="refund-info">
        <view class="label">入账账户：</view>
        <view class="value">{{ refundInfo.userReceivedAccount }}</view>
      </view>
    </view>

    <view class="title" v-if="isNotEmpty(storeList)">退款商家列表</view>
    <view class="store-list" v-if="isNotEmpty(storeList)">
      <EtalyaMerchantCard :filterList="storeList" :gap="20" @merchantDetail="merchantDetail" :isOrder="1" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { isNotEmpty, navigateToPage } from '@/utils/common'
import EtalyaMerchantCard from '@/components/Etalya/merchantCard.vue'
import { onLoad } from '@dcloudio/uni-app'
import {
  deleteOrderAPI,
  getOrderDetailAPI,
  getOrderRefundInfoAPI,
  getOrderSelectedMerchantRecordAPI,
} from '@/https/order'
import {
  ActivityCustomerOrderInfoVo,
  ActivityCustomerOrderSelectedMerchantRecordVo,
  RefundOrderInfoVo,
} from '@/https/order/index.d'

const orderId = ref<string>('')
const orderData = ref<ActivityCustomerOrderInfoVo>({} as ActivityCustomerOrderInfoVo)
const storeList = ref<ActivityCustomerOrderSelectedMerchantRecordVo[]>([])
const refundInfo = ref<RefundOrderInfoVo>({} as RefundOrderInfoVo)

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
 * 获取订单详情
 */
const getOrderDetail = async () => {
  const data = await getOrderDetailAPI(orderId.value)
  orderData.value = data
  getOrderRefundInfo()
}

/**
 * 获取订单退款信息
 */
const getOrderRefundInfo = async () => {
  const data = await getOrderRefundInfoAPI(orderId.value)
  refundInfo.value = data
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
          uni.navigateBack()
        } else {
          uni.showToast({ title: message, icon: 'none' })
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
</script>

<style lang="scss" scoped>
.voting-details {
  min-height: 100vh;
  background: #f8f7fa;
  padding: 20rpx;
}
.refund-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 32rpx;
  margin-bottom: 20rpx;
  .refund-info-title {
    font-weight: bold;
    font-size: 32rpx;
    color: #0d0919;
  }
  .del-order-btn {
    font-size: 32rpx;
    color: #ff5858;
  }
}
.refund-box {
  width: 100%;
  padding: 20rpx;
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
  .refund-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .label {
      font-size: 32rpx;
      color: #999999;
      flex-shrink: 0;
    }
    .value {
      font-size: 32rpx;
      color: #0d0919;
      text-align: right;
      flex: 1;
    }
  }
}
</style>
