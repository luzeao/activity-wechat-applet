<template>
  <view class="page-container">
    <scroll-view
      class="record-wrapper"
      scroll-y
      :enable-flex="true"
      :show-scrollbar="false"
      :lower-threshold="100"
      :refresher-enabled="true"
      :refresher-triggered="isRefreshing"
      @scrolltolower="loadExpertRewardSettlementRecord(false)"
      @refresherrefresh="handlePullDownRefresh"
    >
      <view class="info-card" v-for="item in recordItems" :key="item.recordId">
        <view :class="['record-state', `${item.transferStateCode}`]">
          {{ item.transferStateDesc }}
        </view>
        <view class="item-card">
          <view class="item">
            <view class="label"> 提现金额 </view>
            <view class="price" :class="item.transferStateCode"> ￥{{ formatterAmount(item.settlementAmount) }} </view>
          </view>
          <view class="item">
            <view class="label">提现说明</view>
            <view class="value"> {{ item.transferRemark }} </view>
          </view>
          <view class="item">
            <view class="label">提现时间</view>
            <view class="value"> {{ item.extractionTime }} </view>
          </view>
          <view class="item">
            <view class="label">入账时间</view>
            <view class="value"> {{ item.arrivalTime || '-' }} </view>
          </view>
        </view>
        <view class="operate-box" v-if="item.confirmReceive">
          <view class="btn" @click="handleCancelReceive(item)">取消收款</view>
          <view class="btn confirmbtn" @click="handleConfirmReceive(item)">确认收款</view>
        </view>
      </view>
      <view class="load-more-text" v-if="isFinished && !isEmptyRecord"> 已加载全部数据 </view>
      <view class="empty-state" v-if="isEmptyRecord">
        <image class="empty-image" :src="localImageUrl('my/drawal-empty.png')" />
        <text class="empty-text">暂无提现记录</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, reactive } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { Paging } from '@/https/index.d'
import { isEmpty, formatterAmount, localImageUrl } from '@/utils/common'
import { ExpertRewardSettlementRecordResponse } from '@/https/expert/index.d'
import {
  getExpertRewardSettlementRecordAPI,
  cancelRewardSettlementReceiveAPI,
  confirmRewardSettlementReceiveAPI,
} from '@/https/expert'

/**
 * 记录查询条件
 */
const recordQuery = reactive<Paging>({ pageIndex: 0, pageSize: 10 })

/**
 * 记录数据
 */
const recordItems = ref<ExpertRewardSettlementRecordResponse[]>([])

/**
 * 记录数据是否返回结束
 */
const isFinished = ref<boolean>(false)

/**
 * 是否是刷新状态
 */
const isRefreshing = ref<boolean>(false)

/**
 * 是否是空记录
 */
const isEmptyRecord = computed(() => {
  if (isRefreshing.value) {
    return false
  }
  return isEmpty(recordItems.value)
})

/**
 * 加载达人提现记录数据
 * @param refreshed 是否是刷新
 */
const loadExpertRewardSettlementRecord = async (refreshed: boolean = false) => {
  if (refreshed) {
    recordQuery.pageIndex = 1
    isFinished.value = false
    recordItems.value = []
  } else {
    recordQuery.pageIndex += 1
  }
  if (isFinished.value) {
    isRefreshing.value = false
    return Promise.resolve()
  }
  try {
    uni.showLoading({ title: '数据加载中...' })
    const { items, finished } = await getExpertRewardSettlementRecordAPI(recordQuery)
    recordItems.value = recordItems.value.concat(items)
    isRefreshing.value = false
    isFinished.value = finished
    uni.hideLoading()
  } catch (error) {
    uni.hideLoading()
    isRefreshing.value = false
  }
}

/**
 * 处理下拉刷新
 */
const handlePullDownRefresh = () => {
  isRefreshing.value = true
  loadExpertRewardSettlementRecord(true)
}

onShow(async () => {
  loadExpertRewardSettlementRecord(true)
})

onLoad(() => {
  // 隐藏当前页面小程序分享功能
  wx.hideShareMenu({
    menus: ['shareAppMessage', 'shareTimeline'],
  })
})

/**
 * 处理取消收款
 * @param item
 */
const handleCancelReceive = async (item: ExpertRewardSettlementRecordResponse) => {
  const { recordId, confirmReceive } = item
  if (!confirmReceive) {
    return uni.showToast({ title: '当前记录不可取消收款', icon: 'none' })
  }
  try {
    uni.showLoading({ title: '记录取消中...' })
    const {
      data: { state },
      msg,
    } = await cancelRewardSettlementReceiveAPI(recordId)
    uni.hideLoading()
    if (state) {
      uni.showToast({ title: '取消收款成功', icon: 'none' })
      loadExpertRewardSettlementRecord(true)
    } else {
      uni.showToast({ title: msg, icon: 'none' })
      loadExpertRewardSettlementRecord(true)
    }
  } catch (e) {
    uni.hideLoading()
  }
}

/**
 * 处理确认收款
 * @param item
 */
const handleConfirmReceive = async (item: ExpertRewardSettlementRecordResponse) => {
  const { recordId, confirmReceive } = item
  if (!confirmReceive) {
    return uni.showToast({ title: '当前记录不可确认收款', icon: 'none' })
  }
  try {
    uni.showLoading({ title: '确认收款中...' })
    const { successful, message, appId, mchId, packageInfo } = await confirmRewardSettlementReceiveAPI(recordId)
    uni.hideLoading()
    if (!successful) {
      loadExpertRewardSettlementRecord(true)
      return uni.showToast({ title: message, icon: 'none' })
    }
    if (successful && wx.canIUse('requestMerchantTransfer')) {
      wx.requestMerchantTransfer({
        mchId: mchId,
        appId: appId,
        package: packageInfo,
        success: (res) => {},
        fail: (res) => {},
        complete: (res: any) => {
          loadExpertRewardSettlementRecord(true)
        },
      })
    } else {
      wx.showModal({
        content: '你的微信版本过低，请更新至最新版本。',
      })
    }
  } catch (e) {
    uni.hideLoading()
  }
}
</script>

<style scoped lang="scss">
.page-container {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  background-color: #f8f7fa;
  padding: 0rpx 10 * 2rpx;
  overflow-y: auto;

  .record-wrapper {
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    .info-card {
      display: flex;
      flex-direction: column;
      border-radius: 8 * 2rpx;
      background-color: #ffffff;
      position: relative;
      margin-top: 10 * 2rpx;
      .item-card {
        display: flex;
        flex-direction: column;
        margin: 15 * 2rpx;
        margin-bottom: 12 * 2rpx;
        .item {
          display: flex;
          align-items: center;
          .label {
            font-size: 14 * 2rpx;
            font-weight: 400 * 2rpx;
            color: #c7c2ca;
            margin-right: 40 * 2rpx;
          }
          .value {
            font-size: 14 * 2rpx;
            font-weight: 400 * 2rpx;
            color: #13111a;
          }
          .price {
            font-size: 16 * 2rpx;
            font-weight: 500 * 2rpx;
            color: #8041e6;

            &.CANCELLED {
              text-decoration-line: line-through;
            }
            &.FAIL {
              text-decoration-line: line-through;
            }
          }
        }
        .item + .item {
          margin-top: 12 * 2rpx;
        }
      }

      .operate-box {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        height: 104rpx;
        border-top: 2rpx solid #e5e5e5;
        .btn {
          width: 176rpx;
          height: 64rpx;
          font-size: 28rpx;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 32rpx;
          background-color: rgba(128, 65, 230, 0.1);
          color: rgba(128, 65, 230, 1);
          &.confirmbtn {
            margin-left: 20rpx;
            background-color: #8041e6;
            color: #ffffff;
          }
        }
      }

      .record-state {
        position: absolute;
        top: 0;
        right: 20rpx;
        height: 52rpx;
        border-radius: 0rpx 0rpx 12rpx 12rpx;
        background-color: #f2ecfd;
        text-align: center;
        font-size: 26rpx;
        padding: 8rpx 16rpx;
        &.WAIT_USER_CONFIRM {
          background-color: rgba(242, 235, 253, 1);
          color: rgba(128, 65, 230, 1);
        }
        &.SUCCESS {
          background-color: rgba(240, 250, 237, 1);
          color: rgba(111, 200, 84, 1);
        }
        &.CANCELLED {
          color: rgba(254, 163, 71, 1);
          background-color: rgba(255, 246, 236, 1);
        }
        &.FAIL {
          background-color: rgba(255, 88, 88, 0.1);
          color: rgba(255, 88, 88, 1);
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
    }

    .empty-text {
      font-size: 28rpx;
      color: #0d0919;
    }
  }

  .load-more-text {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 20rpx;
  }
}
</style>
