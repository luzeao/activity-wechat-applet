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
    <view class="tab-container">
      <view
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-item', currentTab === index ? 'active' : '']"
        @tap="switchTab(index)"
      >
        {{ tab }}
      </view>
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
              <view class="time"><span class="label">下单时间：</span>2024-12-15 10:12:28</view>
              <view :class="`status_${item.orderState} status`">已支付</view>
            </view>
            <view class="title">
              <span class="tag" :style="{ background: item.platformed ? '#8041E6' : '#008EFF' }">{{
                item.platformed ? '平台活动' : '商家活动'
              }}</span>
              活动名称活动名称活动名称活动名称活动活动名称活动名称活动名称活动名称活动
            </view>
            <view class="goods-info">
              <view class="good-image"></view>
              <view class="good-title">商品名称商品名称商品名称商品名称</view>
              <view class="good-num-price">
                <view class="good-price">￥99.99</view>
                <view class="good-num">x1</view>
              </view>
            </view>
            <view class="expire-time">剩余支付时间：{{ getCountdownTime('2025-06-12 10:58:00') }}</view>
            <view class="button-info">
              <view class="delete-order" @click="deleteOrder(item)">删除</view>
              <view class="right-button">
                <view class="cancel-pay" @click="cancelOrder(item)">取消支付</view>
                <view class="pay-now" @click="payOrder(item)">立即支付</view>
                <view class="verify" @click="goWrite(item)">核销</view>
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

// 状态定义
const currentTab = ref(0)
// tabs
const tabs = ['全部', '待支付', '已支付', '已核销', '已超时', '已取消', '售后']
// 订单列表
const orderList = ref<any[]>([1])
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
  0: null, // 全部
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
 * 跳转订单详情
 * @param item 订单
 */
const toDetail = (item: any) => {
  // if (!item.existedDetails) return
  navigateToPage('/pages/my/order-details/detail', { orderId: item.orderId })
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
  // const result = await getCustomerPrePayOrderAPI(item.orderId)
  // payment(result, '支付成功', '支付已取消', (isPaid) => {
  //   if (isPaid) {
  //     // 订单记录页支付成功不需要跳转页面
  //     loadGroupList()
  //   } else {
  //     // 支付失败只提示，不刷新页面
  //     uni.showToast({
  //       title: '支付未完成',
  //       icon: 'none',
  //     })
  //   }
  // })
}

/**
 * 删除订单
 * @param item 列表项
 */
const deleteOrder = async (item: any) => {
  // uni.showModal({
  //   title: '提示',
  //   content: '确定要删除订单吗？',
  //   success: async (res) => {
  //     if (res.confirm) {
  //       uni.showLoading({ title: '删除中...' })
  //       const {
  //         data: { state },
  //         msg,
  //       } = await deleteOrderAPI(item.orderId)
  //       uni.hideLoading()
  //       if (state) {
  //         uni.showToast({ title: '删除成功', icon: 'none' })
  //         loadGroupList()
  //       } else {
  //         uni.showToast({ title: msg, icon: 'none' })
  //       }
  //     } else if (res.cancel) {
  //       uni.showToast({ title: '取消删除', icon: 'none' })
  //     }
  //   },
  // })
}

/**
 * 取消订单回调
 */
const cancelOrder = (item: any) => {
  // uni.showModal({
  //   title: '提示',
  //   content: '确定要取消订单吗？',
  //   success: async (res) => {
  //     if (res.confirm) {
  //       uni.showLoading({ title: '取消中...' })
  //       const {
  //         data: { state },
  //         msg,
  //       } = await cancelCustomerPendingOrderAPI(item.orderId)
  //       if (state) {
  //         uni.showToast({ title: '取消成功' })
  //         loadGroupList()
  //       } else {
  //         uni.showToast({ title: msg })
  //       }
  //     }
  //   },
  // })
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
  currentTab.value = index
  const orderState = STATE_MAP[index]
  if (orderState === null) {
    delete formModel.orderState
  } else {
    formModel.orderState = orderState
  }
  loadGroupList()
}

// 修改加载列表方法
const loadGroupList = async (isLoadMore = false) => {
  // try {
  //   loading.value = true
  //   const { items, finished } = await getCustomerTransactionOrderRecordAPI(formModel)
  //   if (!isLoadMore) {
  //     orderList.value = items || []
  //   } else {
  //     orderList.value = [...orderList.value, ...(items || [])]
  //   }
  //   hasMore.value = !finished
  // } catch (error) {
  //   reFetch.value = true
  // } finally {
  //   loading.value = false
  // }
}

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

onLoad((options) => {
  console.log(options)

  currentTab.value = Number(options?.currentTab) || 0
})

watch(currentTab, (newVal) => {
  loadGroupList()
  // 每秒更新倒计时
  if (currentTab.value == 0 || currentTab.value == 2) {
    timer.value = setInterval(() => {
      // 强制更新组件
      orderList.value = [...orderList.value]
    }, 1000)
  }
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
  overflow: auto;
}
.tab-container {
  display: flex;
  height: 88rpx;
  background: #fff;
  padding: 20rpx 0;
  overflow-x: auto;

  .tab-item {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: #333;
    position: relative;
    flex-shrink: 0;

    &.active {
      color: #8b6ef9;

      &::after {
        content: '';
        position: absolute;
        bottom: -20rpx;
        left: 50%;
        transform: translateX(-50%);
        width: 40rpx;
        height: 4rpx;
        background: #8b6ef9;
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
        height: 40rpx;
        padding: 5rpx 15rpx;
        border-radius: 8rpx;
        font-weight: 400;
        font-size: 24rpx;
        background-color: red;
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
        background: #eaeaea;
        margin-right: 20rpx;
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
