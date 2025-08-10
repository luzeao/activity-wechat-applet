<template>
  <navigationBar background="#fff">
    <template>
      <view class="back">
        <image class="left_icon_back" :src="localImageUrl('images/back-icon-black.png')" @click="goBack"> </image>
        <view class="title"> 订单记录 </view>
      </view>
    </template>
  </navigationBar>
  <view class="voting-details">
    <view class="tab-content">
      <view :class="['tab-item', currentTab == '全部' ? 'active' : '']" @tap="switchTab('全部')">全部</view>
      <scroll-view
        scroll-x
        style="width: calc(100vw - 160rpx); background-color: #fff"
        :scroll-into-view="scrollViewId"
      >
        <view class="tab-container">
          <view
            v-for="(tab, index) in tabs"
            :key="index"
            :class="['tab-item', currentTab == index ? 'active' : '']"
            @click="switchTab(index)"
            :id="`tab-${index}`"
          >
            {{ tab }}
          </view>
        </view>
      </scroll-view>
    </view>
    <scroll-view
      scroll-y
      class="order-list"
      @scrolltolower="loadMore"
      :refresher-enabled="true"
      :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh"
    >
      <view class="record-list">
        <template v-if="!loading && orderList.length === 0">
          <view class="empty-state">
            <image class="empty-image" :src="localImageUrl('my/order-empty.png')" />
            <text class="empty-text">还没有订单</text>
          </view>
        </template>
        <template v-else>
          <view v-for="(item, index) in orderList" :key="index" class="record-item" @click="toDetail(item)">
            <view class="time-status">
              <view class="time"
                ><span class="label">{{ getTimeLabel(item.orderStateCode).label }}：</span
                >{{ item[getTimeLabel(item.orderStateCode).key as keyof ActivityCustomerOrderRecordVo] }}</view
              >
              <view :class="`status_${item.orderStateCode} status`">{{ item.orderStateDesc }}</view>
            </view>
            <view class="title">
              {{ item.activityTitle }}
            </view>
            <view class="goods-info">
              <view class="good-image">
                <Limage :src="item.productCoverPicture" mode="scaleToFill" v-if="item.productCoverPicture" />
                <image v-else src="@/assets/activity/empty/shangpin-empty.png" />
              </view>
              <view class="good-title">{{ item.productName }}</view>
              <view class="good-num-price">
                <view class="good-price">￥{{ item.orderAmount }}</view>
                <view class="good-num">x1</view>
              </view>
            </view>
            <view class="expire-time" v-if="item.orderStateCode === OrderStateEnums.WaitingPayment">{{
              getCountdownTime(item.paymentExpireTime)
            }}</view>

            <view class="button-info">
              <view
                class="delete-order"
                @click.stop="deleteOrder(item)"
                v-if="item.orderStateCode != OrderStateEnums.Paid"
                >删除</view
              >
              <view class="right-button">
                <view
                  class="cancel-pay"
                  v-if="item.orderStateCode === OrderStateEnums.WaitingPayment"
                  @click.stop="cancelOrder(item)"
                >
                  取消支付
                </view>
                <view
                  class="pay-now"
                  v-if="item.orderStateCode === OrderStateEnums.WaitingPayment"
                  @click.stop="payOrder(item)"
                >
                  立即支付
                </view>
                <view class="verify" v-if="item.orderStateCode === OrderStateEnums.Paid" @click.stop="goWrite(item)">
                  核销
                </view>
              </view>
            </view>
          </view>
        </template>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, onUnmounted, watch } from 'vue'
import { payment, localImageUrl, navigateToPage } from '@/utils/common'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { OrderStateEnums } from '@/types/enums.d'
import { closeOrderAPI, deleteOrderAPI, getOrderPrePayInfoAPI, getOrderRecordAPI } from '@/https/order'
import { ActivityCustomerOrderRecordVo } from '@/https/order/index.d'

// 状态定义
const currentTab = ref('全部')
// tabs
const tabs = ['待支付', '已支付', '已核销', '已超时', '已取消', '售后']
const scrollViewId = ref('')
// 订单列表
const orderList = ref<ActivityCustomerOrderRecordVo[]>([])
// 是否刷新
const isRefreshing = ref(false)
// 是否加载
const isLoading = ref(false)
// 是否还有更多
const hasMore = ref(false)
// 添加loading状态
const loading = ref(false)
// 定义状态映射
const STATE_MAP: any = {
  0: OrderStateEnums.WaitingPayment, // 待支付
  1: OrderStateEnums.Paid, // 已支付
  2: OrderStateEnums.Verified, // 已核销
  3: OrderStateEnums.TimeOut, // 已超时
  4: OrderStateEnums.Canceled, // 已取消
  5: OrderStateEnums.AfterSale, // 售后
}
// 修改表单模型
const formModel = reactive<any>({
  orderState: 0,
  pageIndex: 1,
  pageSize: 10,
})
// 是否重新加载
const reFetch = ref(false)
// 定时器
const timer = ref<number | null>(null)

/**
 * 获取时间标签
 * @param orderStateCode 订单状态码
 */
const getTimeLabel = (orderStateCode: number) => {
  switch (orderStateCode) {
    case OrderStateEnums.WaitingPayment:
      return { label: '下单时间', key: 'orderTime' }
    case OrderStateEnums.Verified:
      return { label: '核销时间', key: 'verificationTime' }
    case OrderStateEnums.Paid:
      return { label: '支付时间', key: 'transactionTime' }
    case OrderStateEnums.Refunded:
      return { label: '退款时间', key: 'refundTime' }
    default:
      return { label: '下单时间', key: 'orderTime' }
  }
}

/**
 * 跳转订单详情
 * @param item 订单
 */
const toDetail = (item: any) => {
  if (item.orderStateCode === OrderStateEnums.Refunded) {
    navigateToPage('/pages/my/order-details/refuned-order-detail', { orderId: item.orderId })
  } else {
    navigateToPage('/pages/my/order-details/detail', { orderId: item.orderId })
  }
}
/**
 * 跳转到核销页面
 */
const goWrite = (item: any) => {
  navigateToPage('/pages/my/write-off/index', { id: item.orderId, type: 'order' })
}
/**
 * 支付订单
 */
const payOrder = async (item: any) => {
  const result = await getOrderPrePayInfoAPI(item.orderId)
  payment(result, '支付成功', '支付已取消', (isPaid) => {
    if (isPaid) {
      // 订单记录页支付成功不需要跳转页面
      loadGroupList()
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
 * 删除订单
 * @param item 列表项
 */
const deleteOrder = async (item: any) => {
  uni.showModal({
    title: '提示',
    content: '确定要删除订单吗？',
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '删除中...' })
        const { successful, message } = await deleteOrderAPI(item.orderId)
        uni.hideLoading()
        if (successful) {
          uni.showToast({ title: '删除成功', icon: 'none' })
          loadGroupList()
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
 * 取消订单回调
 */
const cancelOrder = (item: any) => {
  uni.showModal({
    title: '提示',
    content: '确定要取消订单吗？',
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '取消中...' })
        const { successful, message } = await closeOrderAPI(item.orderId)
        if (successful) {
          uni.showToast({ title: '取消成功', icon: 'none' })
          loadGroupList()
        } else {
          uni.showToast({ title: message, icon: 'none' })
        }
      }
    },
  })
}

// 刷新方法
const onRefresh = async () => {
  isRefreshing.value = true
  formModel.pageIndex = 1
  await loadGroupList()
  isRefreshing.value = false
}

// 加载更多
const loadMore = async () => {
  if (isLoading.value || !hasMore.value) return
  isLoading.value = true
  formModel.pageIndex++
  await loadGroupList(true)
  isLoading.value = false
}

/**
 * tab切换回调
 * @param index
 */
const switchTab = (index: any) => {
  formModel.pageIndex = 1
  if (index == '全部') {
    currentTab.value = index
    formModel.orderState = null
    loadGroupList()
    return
  }

  currentTab.value = index
  const orderState = STATE_MAP[index]
  formModel.orderState = orderState
  console.log(formModel.orderState, 'formModel.orderState')
  console.log(currentTab.value, 'currentTab.value')

  loadGroupList()
}

// 修改加载列表方法
const loadGroupList = async (isLoadMore = false) => {
  try {
    loading.value = true
    const { items, finished } = await getOrderRecordAPI(formModel)
    if (!isLoadMore) {
      orderList.value = items || []
    } else {
      orderList.value = [...orderList.value, ...(items || [])]
    }
    hasMore.value = !finished
  } catch (error) {
    reFetch.value = true
  } finally {
    loading.value = false
  }
}

const getCountdownTime = (expireTime: string) => {
  // 将日期字符串转换为 ISO 8601 格式
  const formattedExpireTime = expireTime.replace(' ', 'T')
  const end = new Date(formattedExpireTime).getTime()
  const now = new Date().getTime()
  const diff = end - now
  if (diff <= 0) {
    return ''
  }
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  return `剩余支付时间：${minutes}分${seconds}秒`
}

onLoad((options) => {
  if (options.currentTab) {
    switchTab(options.currentTab)
    if (options.currentTab != '全部') {
      scrollViewId.value = `tab-${currentTab.value}`
    } else {
      currentTab.value = '全部'
      formModel.orderState = null
    }
  } else {
    currentTab.value = '全部'
    formModel.orderState = null
    loadGroupList()
  }
})

// 生命周期
onShow(() => {
  formModel.pageIndex = 1
  loadGroupList()
  // 每秒更新倒计时
  timer.value = setInterval(() => {
    // 强制更新组件
    orderList.value = [...orderList.value]
  }, 1000)
})

const goBack = () => {
  uni.switchTab({
    url: '/pages/index/my',
  })
}

// 在 onUnmounted 中清除定时器
onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
})
</script>

<style lang="scss" scoped>
.voting-details {
  background: #f5f5f5;
  overflow: hidden;
}

.tab-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  padding: 0 30rpx;

  .tab-item {
    text-align: center;
    font-size: 28rpx;
    color: #333;
    position: relative;
    flex-shrink: 0;
    width: 160rpx;
    line-height: 45rpx;
    padding: 20rpx 0;

    &.active {
      color: #8041e6;

      &::after {
        content: '';
        position: absolute;
        bottom: -5rpx;
        left: 50%;
        transform: translateX(-50%);
        width: 60rpx;
        height: 8rpx;
        background: #8041e6;
        border-radius: 10rpx;
      }
    }
  }
}
.tab-container {
  display: flex;
  align-items: center;
  .tab-item {
    &.active {
      color: #8041e6;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 60rpx;
        height: 8rpx;
        background: #8041e6;
        border-radius: 10rpx;
      }
    }
  }
}
.order-list {
  height: 83vh;
}

.record-list {
  padding: 20rpx;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20rpx;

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
        background-color: red;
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
      -webkit-line-clamp: 2;
      /* 限制在一个块元素显示的文本的行数 */
      overflow: hidden;
      /* 隐藏溢出的内容 */
      text-overflow: ellipsis;
      /* 显示省略符号来代表被修剪的文本 */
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
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200rpx 0;

  .empty-image {
    width: 230rpx;
    height: 186rpx;
    margin-bottom: 32rpx;
  }

  .empty-text {
    font-size: 28rpx;
    color: #0d0919;
  }
}

.back {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative; // 确保 back 元素在 backGround 上方
  z-index: 2; // 确保 back 元素在 backGround 上方
  padding: 0 30rpx;
  box-sizing: border-box;

  .left_icon_back {
    width: 36rpx;
    height: 36rpx;
    display: block;
  }

  .title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    height: 100%;
    font-size: 34rpx;
    color: #0d0919;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
