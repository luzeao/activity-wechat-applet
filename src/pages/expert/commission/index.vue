<template>
  <view class="page-container">
    <view class="tabs-wrapper">
      <view
        :class="['tab-item', { active: tab.keyId === tabActiveKeyId }]"
        v-for="tab in tabRecords"
        :key="tab.keyId"
        @click="handleSwitchTabs(tab)"
      >
        {{ tab.value }}
      </view>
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
      <view class="info-card" v-for="item in recordItems" :key="item.recordId">
        <view :class="['record-state', `state_${item.billStateCode}`]">
          {{ item.billStateDesc }}
        </view>
        <view class="activity-item">
          <image class="cover-img" :src="item.activityCoverPictureUrl" mode="scaleToFill" />
          <view class="describe">
            <view class="name">{{ item.activityTitle }}</view>
            <view class="price">￥{{ formatterAmount(item.orderAmount) }}</view>
          </view>
        </view>
        <view class="customer-item">
          <view class="item">
            <view class="label"> 下单客户 </view>
            <view class="value">
              <image class="avatar" :src="item.customerAvatarUrl" mode="aspectFill" v-if="item.customerAvatarUrl" />
              <view class="avatar empty" v-else>{{ handleFirstCharacter(item?.customerName) }}</view>
              <view class="text">{{ item.customerName }}</view>
            </view>
          </view>
          <view class="item">
            <view class="label"> 下单时间 </view>
            <view class="value">
              <view class="text">{{ item.orderTime }}</view>
            </view>
          </view>
          <view class="item">
            <view class="label"> 分佣金额 </view>
            <view class="value">
              <view class="text">¥{{ formatterAmount(item.rebateAmount) }}</view>
            </view>
          </view>
        </view>
        <view class="time-item">
          <view class="item">提现时间:{{ item.extractionTime }}</view>
          <view class="item">{{ item.arrivalTime ? `到账时间:${item.arrivalTime}` : '' }}</view>
        </view>
      </view>
      <view class="load-more-text" v-if="isFinished && !isEmptyRecord"> 已加载全部数据 </view>
      <view class="empty-state" v-if="isEmptyRecord">
        <image class="empty-image" src="https://oss.qieziyk.com/project/customer-wechat-applet/my/sub-empty.png" />
        <text class="empty-text">{{ emptyText }}</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, reactive } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { SelectorTypeEnums } from '@/types/enums.d'
import { isEmpty, formatterAmount, handleFirstCharacter } from '@/utils/common'
import { SelectorOptionItemResponse } from '@/https/component/index.d'
import { getSelectorOptionsAPI } from '@/https/component'
import { getMpExpertCommissionRecordAPI } from '@/https/expert'
import { SearchMpExpertCommissionRecordRequest, MpExpertCommissionRecordResponse } from '@/https/expert/index.d'

const emptyText = ref<string>('暂无分佣记录~')
const tabActiveKeyId = ref<number>(0)
const tabRecords = ref<SelectorOptionItemResponse[]>([])
const loadTabRecord = async () => {
  const { items } = await getSelectorOptionsAPI({ selectorType: SelectorTypeEnums.BillState })
  tabRecords.value = [{ keyId: 0, value: '全部' }, ...items]
}
const handleSwitchTabs = (item: SelectorOptionItemResponse) => {
  const { keyId, value } = item
  tabActiveKeyId.value = keyId
  recordQuery.billState = keyId
  emptyText.value = keyId !== 0 ? `暂无${value}的分佣记录~` : '暂无分佣记录~'
  loadExpertCommissionRecord(true)
}

/**
 * 记录查询条件
 */
const recordQuery = reactive<SearchMpExpertCommissionRecordRequest>({
  billState: 0,
  pageIndex: 0,
  pageSize: 10,
})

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
  loadTabRecord()
  // 隐藏当前页面小程序分享功能
  wx.hideShareMenu({
    menus: ['shareAppMessage', 'shareTimeline'],
  })
})
</script>

<style scoped lang="scss">
.page-container {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  background-color: #f8f7fa;
  overflow-y: auto;

  .tabs-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100vw;
    background-color: #ffffff;
    .tab-item {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 44 * 2rpx;
      font-size: 14 * 2rpx;
      font-weight: 400 * 2rpx;
      color: #13111a;
      position: relative;

      &.active {
        font-weight: 500 * 2rpx;
        color: #8041e6;
      }

      &::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: 0;
        width: 24 * 2rpx;
        height: 0rpx;
        transform: translateX(-50%);
        border-radius: 4 * 2rpx;
        background-color: #8041e6;
        transition: all 0.3s ease;
      }

      &.active {
        &::after {
          height: 8rpx;
        }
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
      display: flex;
      flex-direction: column;
      margin-bottom: 10 * 2rpx;
      border-radius: 8 * 2rpx;
      background-color: #ffffff;
      position: relative;
      .record-state {
        position: absolute;
        top: 0;
        right: 10 * 2rpx;

        width: 56 * 2rpx;
        height: 26 * 2rpx;
        line-height: 26 * 2rpx;
        border-bottom-left-radius: 4 * 2rpx;
        border-bottom-right-radius: 4 * 2rpx;
        text-align: center;
        font-size: 12 * 2rpx;
        font-weight: 400 * 2rpx;

        &.state_1 {
          background-color: #f2ecfd;
          color: #8041e6;
        }
        &.state_2 {
          background-color: #edf6ff;
          color: #4cabfe;
        }
        &.state_3 {
          background-color: #eef8eb;
          color: #58bf39;
        }
      }

      .activity-item {
        display: flex;
        height: 109 * 2rpx;
        padding: 10 * 2rpx;
        align-items: center;
        .cover-img {
          width: 116 * 2rpx;
          height: 87 * 2rpx;
          border-radius: 2 * 2rpx;
          overflow: hidden;
        }
        .describe {
          margin: 8 * 2rpx;
          width: calc(100% - 124 * 2rpx);
          .name {
            font-size: 14 * 2rpx;
            font-weight: 400 * 2rpx;
            color: #0d0919;

            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
          }
          .price {
            font-size: 14 * 2rpx;
            font-weight: 500 * 2rpx;
            margin-top: 14 * 2rpx;
            color: #8041e6;
          }
        }
      }

      .customer-item {
        display: flex;
        align-items: center;
        width: 100%;
        height: 59 * 2rpx;
        margin-top: 2 * 2rpx;
        padding: 12 * 2rpx;
        border-top: 2rpx solid #f5f5f5;

        .item {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          height: 100%;
          margin: auto;
          font-size: 12 * 2rpx;
          color: #999999;

          .value {
            display: flex;
            align-items: center;
            justify-content: center;
            .avatar {
              width: 16 * 2rpx;
              height: 16 * 2rpx;
              border-radius: 50%;
              margin-right: 4 * 2rpx;
            }
            .empty {
              display: flex;
              align-items: center;
              justify-content: center;
              background-color: #8041e6;
              color: #ffffff;
              font-size: 10 * 2rpx;
            }
          }
        }
      }

      .time-item {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        height: 37 * 2rpx;
        border-top: 2rpx solid #f5f5f5;

        .item {
          width: 50%;
          margin: auto;
          font-size: 12 * 2rpx;
          font-weight: 400 * 2rpx;
          text-align: center;
          color: #999999;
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
