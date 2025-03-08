<template>
  <view class="voting-details">
    <!-- 状态标签页 -->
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

    <!-- 报名记录列表 -->
    <scroll-view
      scroll-y
      class="order-list"
      @scrolltolower="loadMore"
      :refresher-enabled="true"
      :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh"
    >
      <view class="record-list">
        <template v-if="!loading && groupList.length === 0">
          <view class="empty-state">
            <image class="empty-image" :src="emptyImg" />
            <text class="empty-text">暂无订单记录~</text>
          </view>
        </template>
        <template v-else>
          <view
            v-for="(item, index) in groupList"
            :key="index"
            :class="['record-item', item.status]"
            @click="toDetail(item)"
          >
            <text :class="['status', `type_${item.orderStateCode}`]">
              {{ item.orderStateDesc }}
            </text>

            <view class="venue-tag">
              <image :src="item.agencyLogo" mode="aspectFit" class="logo" v-if="item.agencyLogo" />
              <view class="empty" v-else-if="item.agencyName">
                {{ item.agencyName[0] }}
              </view>
              <text class="text">{{ item.agencyName }}</text>
            </view>
            <view class="body">
              <view class="storeImg">
                <image class="img" :src="item.coverPictureUrl ? item.coverPictureUrl : hotquesheng" mode="aspectFill" />
              </view>
              <view class="goods-info">
                <view class="goods-title">{{ item.orderSubjectName }}</view>
                <view class="price"> ¥ {{ item.orderAmount }} </view>
                <!-- <view class="location" v-if="[1, 4].includes(item.orderStateCode)">
                <image src="@/assets/images/address_icon.svg" mode="widthFix" class="icon" />
                <view class="text"> {{ item.activityAddress }}</view>
              </view> -->
                <view class="time"> 订单时间：{{ item.orderTime }} </view>
              </view>
            </view>
            <view class="other" v-if="item.orderStateCode === 1">
              <view class="time">剩余支付时间：{{ getCountdownTime(item.paymentExpireTime) }}</view>
              <view class="actions">
                <view class="cancel" @click="cancelOrder(item)"> 取消支付 </view>
                <view class="pay" @click="payOrder(item)"> 立即支付 </view>
              </view>
            </view>
            <view class="payed" v-if="item.orderStateCode === 4"> 支付时间{{ item.transactionTime }} </view>
            <!-- <view class="more-btn" v-if="item.orderStateCode === 1">
            <view class="activity-time">
              <text>剩余支付时间：</text>
              <text>
                {{ getCountdownTime(item.paymentExpireTime) }}
              </text>
            </view>
            <view class="btns-group">
              <view class="pay-btn" @click="cancelOrder(item)">取消订单</view>
              <view class="pay-btn" @click="payOrder(item)">立即支付</view>
            </view>
          </view> -->
          </view>
        </template>
      </view>
    </scroll-view>
    <!-- <EChackLogin v-model:loginPopupFlag="loginPopupFlag"></EChackLogin> -->
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, onUnmounted, watch } from 'vue'
import hotquesheng from '@/assets/images/hotquesheng.svg'
import { getCustomerOrderRecords, cancelOrderpending, payOrderpending } from '@/api/group'
import { payment } from '@/utils/common'
import { checkAndGetUserInfo } from '@/utils/user'
import emptyImg from '../static/images/order-empty.png'
// const loginPopupFlag = ref(false)
const toDetail = (item: any) => {
  if (!item.existedDetails) return
  uni.navigateTo({
    url: '/pages/my/order-details/detail?orderId=' + item.orderId,
  })
}
const payOrder = async (item: any) => {
  const res: any = await payOrderpending(item.orderId)
  console.log(res, 'res')
  payment(res.data, '支付成功', '支付已取消', (isPaid) => {
    console.log(isPaid, 'isPaid')

    if (isPaid) {
      // 支付成功，跳转到成功页面
      uni.navigateTo({
        url: '/pages/activity/enroll/successful?text=查看更多活动',
      })
    } else {
      // 支付失败只提示，不刷新页面
      uni.showToast({
        title: '支付未完成',
        icon: 'none',
      })
    }
  })
}
const key_map: any = {
  1: 'not-started',
  2: 'not-red',
  3: 'not-gray',
  4: 'not-started',
}
const cancelOrder = (item: any) => {
  uni.showModal({
    title: '提示',
    content: '确定要取消订单吗？',
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '取消中...' })
        const res = await cancelOrderpending(item.orderId)
        if (res.code === 2000) {
          uni.showToast({ title: '取消成功' })
          loadGroupList(currentTab.value)
        } else {
          uni.showToast({ title: res.msg })
        }
      }
    },
  })
}

// 状态定义
const currentTab = ref(0)
const tabs = ['全部', '待支付', '已支付', '已超时', '已取消']
const groupList = ref<any>([])

const isRefreshing = ref(false)
const isLoading = ref(false)
const hasMore = ref(false)

// 添加loading状态
const loading = ref(false)

// 定义状态映射
const STATE_MAP: any = {
  0: null, // 全部
  1: 1, // 待支付
  2: 4, // 已支付
  3: 2, // 已过期
  4: 3, // 已取消
}
const confirmOrder = async () => {
  console.log(res, 'res')
  popup.value.close()

  // console.log(res, 'res');
}
const switchTab = (index: any) => {
  console.log('切换状态')

  formModel.pageIndex = 1
  currentTab.value = index
  const orderState = STATE_MAP[index]
  if (orderState === null) {
    delete formModel.orderState
  } else {
    formModel.orderState = orderState
  }

  loadGroupList(index)
}

// 修改表单模型
const formModel = reactive<any>({
  orderState: 0,
  pageIndex: 1,
  pageSize: 10,
})

// 刷新方法
const onRefresh = async () => {
  console.log('刷新方法')

  isRefreshing.value = true
  formModel.pageIndex = 1
  await loadGroupList(currentTab.value)
  isRefreshing.value = false
}

// 加载更多
const loadMore = async () => {
  console.log('加载更多')

  if (isLoading.value || !hasMore.value) return
  isLoading.value = true
  formModel.pageIndex++
  await loadGroupList(currentTab.value, true)
  isLoading.value = false
}

const reFetch = ref(false)
// 修改加载列表方法
const loadGroupList = async (tabIndex, isLoadMore = false) => {
  console.log('-----------------------------2')

  try {
    loading.value = true
    console.log(formModel, 'formModel')

    const res: any = await getCustomerOrderRecords(formModel)
    if (res.data) {
      if (!isLoadMore) {
        groupList.value = res.data.items || []
      } else {
        groupList.value = [...groupList.value, ...(res.data.items || [])]
      }
      hasMore.value = res.data.total
    }
  } catch (error) {
    // uni.showToast({
    //   title: '加载失败',
    //   icon: 'none',
    // })
    reFetch.value = true
  } finally {
    loading.value = false
  }
}
// watch(
//   [reFetch],
//   () => {
//     loadGroupList(currentTab.value)
//   },
//   { immediate: false },
// )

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

const init = async () => {
  const userInfo: any = await checkAndGetUserInfo(() => {
    loadGroupList(currentTab.value)
  })
  if (userInfo) {
    loadGroupList(currentTab.value)
  }
}
// 生命周期
onMounted(() => {
  init()

  // 每秒更新倒计时
  timer.value = setInterval(() => {
    // 强制更新组件
    groupList.value = [...groupList.value]
  }, 1000)
})

// 在 onUnmounted 中清除定时器
onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
})
</script>

<style lang="scss" scoped>
.emptyLogo {
  width: 30rpx;
  height: 30rpx;
  font-size: 18rpx;
  color: #fff;
  background-color: #8b6ef9;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12rpx;
}

.payed {
  color: #5c5869;
  padding: 24rpx 20rpx;
  font-size: 20rpx;
  border-top: 2rpx solid #f7f4ff;
}

.voting-details {
  min-height: 100vh;
  background: #f5f5f5;
}

.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  background: #fff;

  .title {
    font-size: 34rpx;
  }

  .more-icon {
    font-size: 32rpx;
  }
}
.order-list {
  height: 93vh;
}

.tab-container {
  display: flex;
  height: 88rpx;
  background: #fff;
  padding: 20rpx 0;

  .tab-item {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: #333;
    position: relative;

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

.record-list {
  padding: 20rpx;
  height: 100%; // 减去顶部tab的高度
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 20rpx;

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
}

.bottom-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;

  .price {
    font-size: 32rpx;
    color: #8b6ef9;
    font-weight: 600;
  }

  .actual-price {
    font-size: 24rpx;
    color: #999;
  }
}

.activity-time {
  font-size: 24rpx;
  color: #ff4141;
  margin-bottom: 20rpx;
}

.more-btn {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #999;
  font-size: 24rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f5f5f5;

  .btns-group {
    display: flex;
    gap: 20rpx;
  }

  .cancel-btn,
  .pay-btn {
    padding: 10rpx 30rpx;
    border-radius: 30rpx;
    font-size: 24rpx;
  }

  // .cancel-btn {
  //   border: 1rpx solid #999;
  //   color: #666;
  // }

  .pay-btn {
    background: #8b6ef9;
    color: #fff;
  }
}

.goods-inimg {
  max-width: 340rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.loading-status {
  text-align: center;
  padding: 20rpx 0;
  color: #999;
  font-size: 24rpx;
}

.empty-status {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 28rpx;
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
    margin-bottom: 40rpx;
  }

  .empty-text {
    font-size: 28rpx;
    color: #0d0919;
  }
}
</style>
