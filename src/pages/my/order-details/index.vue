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
      class="record-list"
      scroll-y
      @scrolltolower="loadMore"
      :refresher-enabled="true"
      :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh"
    >
      <view v-if="!loading && groupList.length === 0" class="empty-state">
        <text class="empty-text">暂无订单记录~</text>
      </view>
      <view v-else>
        <view v-for="(item, index) in groupList" :key="index" :class="['record-item', item.status]">
          <view class="venue-tag">
            <image
              :src="item.agencyLogo"
              mode="aspectFill"
              style="width: 24rpx; height: 24rpx; margin-right: 12rpx"
              v-if="item.agencyLogo"
            />
            <view class="emptyLogo" v-else>{{ item.agencyName[0] }}</view>
            <text :style="item.orderStateCode === 3 ? 'color: #C0BCC9;' : ''">{{ item.agencyName }}</text>
            <text class="status" :class="key_map[item.orderStateCode]">
              {{ item.orderStateDesc }}
            </text>
          </view>

          <view class="main-content">
            <image :src="item.coverPictureUrl ? item.coverPictureUrl : hotquesheng" class="activity-image"></image>
            <view class="content-right">
              <view class="title" :style="item.orderStateCode === 3 ? 'color: #C0BCC9;' : ''">{{
                item.orderSubjectName
              }}</view>
              <!-- <view class="location goods-inimg">
                <image :src="dizhi" mode="aspectFill" style="width: 20rpx; height: 20rpx" />
                {{ item.activityAddress }}
              </view> -->
              <view class="participant">订单时间：{{ item.orderTime }}</view>
            </view>
            <view class="bottom-info">
              <view class="price" :style="item.orderStateCode === 3 ? 'color: #C0BCC9;' : ''"
                >¥ {{ item.orderAmount }}
              </view>
              <!-- <view class="actual-price">实付：¥ {{ item.orderAmount }}</view> -->
            </view>
          </view>
          <view class="payed" v-if="item.orderStateCode === 4"> 支付时间{{ item.transactionTime }} </view>
          <view class="more-btn" v-if="item.orderStateCode === 1">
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
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, onUnmounted, watch } from 'vue'
import hotquesheng from '@/assets/images/hotquesheng.svg'
import { getCustomerOrderRecords, cancelOrderpending, payOrderpending } from '@/api/group'
import { payment } from '@/utils/common'
import { checkAndGetUserInfo } from '@/utils/user'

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
const formModel = reactive({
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

    const res = await getCustomerOrderRecords(formModel)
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

const getCountdownTime = (expireTime) => {
  const end = new Date(expireTime).getTime()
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
  padding: 28rpx 0 8rpx;
  text-align: center;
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
  height: calc(100vh - 88rpx); // 减去顶部tab的高度
  box-sizing: border-box;

  .record-item {
    background: #fff;
    border-radius: 16rpx;
    padding: 20rpx 16rpx;
    margin-bottom: 20rpx;

    &.finished {
      .venue-tag {
        .tag-block {
          background: #999;
        }

        .status {
          color: #999;
        }
      }

      .price {
        color: #999;
      }
    }
  }
}

.venue-tag {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  padding-bottom: 20rpx;
  border-bottom: 1px solid #f6f3ff;

  .tag-block {
    width: 24rpx;
    height: 24rpx;
    background: #8b6ef9;
    margin-right: 12rpx;
    border-radius: 3rpx;
  }

  text {
    font-size: 28rpx;
    color: #333;

    &.not-started {
      color: #00b578;
    }

    &.finished {
      color: #999;
    }
  }

  .status {
    margin-left: auto;
    font-size: 20rpx;

    &.not-started {
      color: #00b578;
    }

    &.not-red {
      color: #ff4141;
    }

    &.not-gray {
      color: #c0bcc9;
    }
  }
}

.main-content {
  display: flex;
  margin-bottom: 20rpx;

  .activity-image {
    // margin-top: 20rpx;
    width: 132rpx;
    height: 84rpx;
    background: #f5f5f5;
    border-radius: 8rpx;
    margin-right: 20rpx;
  }

  .content-right {
    flex: 1;

    .title {
      font-size: 28rpx;
      color: #333;
      margin-bottom: 12rpx;
      line-height: 1.4;
    }

    .location {
      color: #999;
      font-size: 24rpx;
      margin-top: 10rpx;
    }

    .address {
      font-size: 24rpx;
      color: #999;
      margin-bottom: 12rpx;

      .icon-location {
        margin-right: 4rpx;
      }
    }

    .participant {
      font-size: 24rpx;
      color: #999;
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
    width: 240rpx;
    height: 240rpx;
    margin-bottom: 20rpx;
  }

  .empty-text {
    font-size: 28rpx;
    color: #999;
  }
}
</style>
