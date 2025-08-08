<template>
  <view class="page-container">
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
    <view class="search-wrapper">
      <image :src="localImageUrl('images/searchIndex.svg')" class="icon"></image>
      <input type="text" placeholder="活动名称" confirm-type="search" @input="onKeyInput" />
    </view>
    <scroll-view
      class="record-wrapper"
      scroll-y
      :enable-flex="true"
      :show-scrollbar="false"
      :lower-threshold="100"
      :refresher-enabled="true"
      :refresher-triggered="isRefreshing"
      @scrolltolower="loadExpertCommissionRecord(false)"
      @refresherrefresh="handlePullDownRefresh"
    >
      <view class="info-card" v-for="item in recordItems" :key="item.activityId">
        <view class="activity-pic">
          <view style="width: 100%; height: 100%">
            <Limage :src="item.activityCoverPictureUrl"></Limage>
          </view>
        </view>
        <view class="activity-info">
          <view class="activity-title">
            {{ item.activityTitle }}
          </view>
          <view class="activity-price">
            <view class="price">￥{{ formatterAmount(item.orderAmount) }}</view>
            <view class="commission-box">
              <view class="label">分佣价格：</view>
              <view class="commission-price">￥{{ formatterAmount(item.rebateAmount) }}</view>
            </view>
          </view>
          <view class="customer-box">
            <view class="label">下单客户：</view>
            <view class="customer-info">
              <view class="customer-avatar">
                <CostomAvatar
                  :src="item.customerAvatarUrl ? item.customerAvatarUrl : item.customerName"
                  :showAvatar="item.customerAvatarUrl"
                  :fontSize="'20rpx'"
                />
              </view>
              <view class="customer-name label">{{ item.customerName }}</view>
            </view>
          </view>
          <view class="time-box"> 下单时间：{{ item.orderTime }} </view>
        </view>
      </view>
      <view class="load-more-text" v-if="isFinished && !isEmptyRecord"> 已加载全部数据 </view>
      <view class="empty-state" v-if="isEmptyRecord">
        <image class="empty-image" :src="localImageUrl('my/sub-empty.png')" />
        <text class="empty-text">{{ emptyText }}</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, reactive } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { isEmpty, formatterAmount, localImageUrl, debounce } from '@/utils/common'
import { getMpExpertCommissionRecordAPI } from '@/https/expert'
import { SearchMpExpertCommissionRecordRequest, MpExpertCommissionRecordResponse } from '@/https/expert/index.d'

const verifiedMap = {
  0: null,
  1: false,
  2: true,
}
const emptyText = ref<string>('暂无分佣记录~')
/**
 * 记录查询条件
 */
const recordQuery = reactive<SearchMpExpertCommissionRecordRequest>({
  pageIndex: 0,
  pageSize: 10,
  keyword: '',
  verified: null,
})

// 状态定义
const currentTab = ref(0)
const tabs = ['全部', '待提现', '可提现']

/**
 * 记录数据
 */
const recordItems = ref<MpExpertCommissionRecordResponse[]>([])

/**
 * 记录数据是否返回结束
 */
const isFinished = ref<boolean>(false)

/**
 * 是否是刷新状态
 */
const isRefreshing = ref<boolean>(false)

// 使用防抖方法，返回一个新的防抖函数
const newFunc = debounce(() => loadExpertCommissionRecord(true), 200)
const onKeyInput = (e: any) => {
  if (recordQuery.keyword === e.detail.value) return
  recordQuery.keyword = e.detail.value
  newFunc()
}

/**
 * tab切换
 * @param index
 */
const switchTab = (index: any) => {
  currentTab.value = index
  recordQuery.verified = verifiedMap[currentTab.value]
  loadExpertCommissionRecord(true)
}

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
 * 加载达人分佣记录数据
 * @param refreshed 是否是刷新
 */
const loadExpertCommissionRecord = async (refreshed: boolean = false) => {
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
    const { items, finished } = await getMpExpertCommissionRecordAPI(recordQuery)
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
  loadExpertCommissionRecord(true)
}

onShow(async () => {
  loadExpertCommissionRecord(true)
})

onLoad(() => {
  // 隐藏当前页面小程序分享功能
  wx.hideShareMenu({
    menus: ['shareAppMessage', 'shareTimeline'],
  })
})
</script>

<style scoped lang="scss">
view {
  font-size: 24rpx;
}
.page-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100vw;
  height: 100vh;
  background-color: #f8f7fa;
  overflow-y: auto;
  .tab-container {
    width: 100vw;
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
        &::after {
          content: '';
          position: absolute;
          bottom: -20rpx;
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
  .search-wrapper {
    background-color: #fff;
    width: 95%;
    height: 72rpx;
    padding: 14rpx 0;
    border-radius: 36rpx;
    padding-left: 88rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    padding-left: 24rpx;
    gap: 16rpx;
    margin-top: 20rpx;
    .icon {
      width: 48rpx;
      height: 48rpx;
    }

    input {
      height: 100%;
      flex: 1;
      line-height: 34rpx;

      &::placeholder {
        font-size: 24rpx;
        color: #c7c2ca;
      }
    }
  }

  .record-wrapper {
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 10 * 2rpx;
    box-sizing: border-box;
    overflow-y: auto;

    .info-card {
      width: 100%;
      display: flex;
      align-items: flex-start;
      padding: 20rpx;
      background-color: #fff;
      border-radius: 16rpx;
      margin-bottom: 20rpx;
      .activity-pic {
        flex-shrink: 0;
        width: 232rpx;
        height: 174rpx;
      }
      .activity-info {
        width: 100%;
        flex: 1;
        overflow: hidden;
        margin-left: 20rpx;
        .label {
          color: rgba(153, 153, 153, 1);
        }
        .activity-title {
          width: 100%;
          font-weight: bold;
          font-size: 32rpx;
          color: #0d0919;
          line-height: 45rpx;
          margin-bottom: 10rpx;
          text-overflow: ellipsis;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        .activity-price {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10rpx;
          .price {
            font-size: 24rpx;
          }
          .commission-box {
            display: flex;
            align-items: center;
            .commission-price {
              color: rgba(255, 88, 88, 1);
            }
          }
        }
        .customer-box {
          display: flex;
          align-items: center;
          margin-bottom: 10rpx;
          .customer-info {
            display: flex;
            align-items: center;
            .customer-avatar {
              width: 32rpx;
              height: 32rpx;
              border-radius: 50%;
              overflow: hidden;
              margin-right: 8rpx;
            }
          }
        }
        .time-box {
          color: rgba(153, 153, 153, 1);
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
  }
}
</style>
