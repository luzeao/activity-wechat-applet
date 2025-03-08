<!-- eslint-disable vue/return-in-computed-property -->
<template>
  <div class="page">
    <view class="tabs">
      <view
        :class="['item', { active: tabIndex === item.keyId }]"
        v-for="item in tabList"
        :key="item.keyId"
        @click="changeTab(item.keyId)"
      >
        {{ item.value }}
      </view>
    </view>
    <scroll-view
      scroll-y
      class="scroll-view"
      :refresher-enabled="true"
      @scrolltolower="loadMore"
      @refresherpulling="onRefresherPulling"
      :refresher-triggered="isRefreshing"
    >
      <view v-if="listData.length === 0" class="empty-state">
        <image class="empty-image" :src="emptyImg" />
        <text class="empty-text">暂无分佣记录~</text>
      </view>
      <view class="list" v-if="listData && listData.length > 0">
        <view class="loadMore">
          {{ loadMoreStatus }}
        </view>
        <view class="card" v-for="(item, index) in listData" :key="index">
          <view :class="['status', `type_${item.billStateCode}`]">
            {{ item.billStateDesc }}
          </view>
          <view class="body">
            <view class="info">
              <image class="img" :src="item.activityCoverPictureUrl" mode="aspectFill" />
              <view class="describe">
                <view class="name">{{ item.activityTitle }}</view>
                <view class="price">￥{{ item.orderAmount }}</view>
              </view>
            </view>
          </view>
          <view class="footer">
            <view class="item">
              <view class="label"> 下单客户 </view>
              <view class="value">
                <view class="avatar">
                  <image class="img" :src="item.customerAvatarUrl" mode="aspectFill" v-if="item.customerAvatarUrl" />
                  <view class="empty" v-else-if="item.customerName">{{ item.customerName[0] }}</view>
                </view>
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
                <view class="text">¥{{ item.rebateAmount }}</view>
              </view>
            </view>
          </view>
          <view class="other" v-if="item.billStateCode !== 1">
            <view class="withdrawalTime t"> 提现时间{{ item.extractionTime }} </view>
            <view class="accountingTime t" v-if="item.billStateCode === 3"> 到账时间{{ item.arrivalTime }} </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </div>
</template>

<script setup lang="ts">
import { getCommissionRecordsHandle } from '@/api/activity'
import { onLoad, onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import { computed, ref } from 'vue'
import { getSelectOptionsHandle } from '@/api/common'
import emptyImg from '../static/images/sub-empty.png'
const tabIndex = ref(0)
const tabList = ref<any>([{ keyId: 0, value: '全部' }])
const pageIndex = ref(1)
const pageSize = ref(10)
const finished = ref(false)

const loadMoreIndex = ref(0)
const isRefreshing = ref(false)
const loadMoreStatus = computed(() => {
  return loadMoreIndex.value === 0 ? '下拉加载更多' : loadMoreIndex.value === 1 ? '加载中..' : '暂无更多数据'
})
const listData = ref<any>([])
const getTabList = async () => {
  const res = await getSelectOptionsHandle({
    selectorType: 5,
  })
  if (res.code == 2000) {
    tabList.value = tabList.value.concat(res.data.items)
    getList(true)
  }
}

const changeTab = (keyId: number) => {
  tabIndex.value = keyId

  getList(true)
}
const getList = async (flag = false) => {
  uni.showLoading()
  if (flag) {
    pageIndex.value = 1
    listData.value = []
    finished.value = false
  }
  let obj = {
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
    billState: tabIndex.value,
  }
  if (tabIndex.value === 0) {
    delete obj.billState
  }
  const res: any = await getCommissionRecordsHandle(obj)
  uni.hideLoading()
  if (res.code === 2000) {
    listData.value.push(...res.data.items)
    finished.value = res.data.finished
  } else {
    loadMoreIndex.value = 2
  }
}
const loadMore = () => {
  if (!finished.value) {
    pageIndex.value++
    getList()
  }
}
const onRefresherPulling = () => {
  isRefreshing.value = true
  getList(true)
  setTimeout(() => {
    isRefreshing.value = false
  }, 500)
}
onLoad(() => {
  getTabList()
})
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background-color: #f8f7fa;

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

  .tabs {
    display: flex;
    width: 100%;
    background-color: #fff;
    position: fixed;
    z-index: 2;

    .item {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 88rpx;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: 0;
        transform: translateX(-50%);
        width: 0;
        transition: all 0.3s ease;
        height: 8rpx;
        border-radius: 4rpx;
        background-color: #8041e6;
      }

      &.active {
        &::after {
          width: 48rpx;
        }
      }
    }
  }

  .list {
    display: flex;
    flex-direction: column;
    padding: 0 20rpx;
    gap: 20rpx;

    .loadMore {
      padding: 30rpx 0;
      font-size: 20rpx;
      display: flex;
      justify-content: center;
      color: #13111a;
    }

    .card {
      border-radius: 16rpx;
      background-color: #fff;
      position: relative;

      .status {
        width: 112rpx;
        height: 52rpx;
        border-radius: 0 0 8rpx 8rpx;
        position: absolute;
        right: 20rpx;
        top: 0;
        display: flex;
        align-items: center;
        justify-content: center;

        &.type_1 {
          background-color: #8041e6;
          color: #f2ecfd;
        }

        &.type_2 {
          background-color: #edf6ff;
          color: #4cabfe;
        }

        &.type_3 {
          background-color: #eef8eb;
          color: #58bf39;
        }
      }

      .body {
        padding: 20rpx 20rpx 24rpx;
        border-bottom: 2rpx solid #f5f5f5;
        display: flex;
        align-items: center;
        gap: 20rpx;

        .radio {
          border: 2rpx solid #d4d7dd;
          border-radius: 50%;
          width: 32rpx;
          height: 32rpx;
          box-sizing: border-box;
          position: relative;

          .img {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            transition: all 0.3s;
          }

          &.active {
            border-spacing: 0;

            .img {
              opacity: 1;
            }
          }
        }

        .info {
          display: flex;
          flex: 1;
          gap: 16rpx;

          .img {
            width: 232rpx;
            height: 174rpx;
            background-color: #f4f3f4;
          }

          .describe {
            display: flex;
            flex-direction: column;
            gap: 20rpx;

            .name {
              font-size: 28rpx;
              color: #0d0919;
            }

            .price {
              font-size: 36rpx;
              color: #8041e6;
            }
          }
        }
      }

      .footer {
        display: flex;
        padding: 24rpx 36rpx 24rpx 72rpx;
        justify-content: space-between;
        align-items: center;
        border-bottom: 2rpx solid #f5f5f5;

        .item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4rpx;

          .label {
            font-size: 24rpx;
            color: rgb(153, 153, 153);
          }

          .value {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8rpx;

            .avatar {
              width: 32rpx;
              height: 32rpx;

              .img {
                width: 100%;
                height: 100%;
              }

              .empty {
                width: 100%;
                height: 100%;
                background-color: #8041e6;
                color: #fff;
                font-size: 24rpx;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
              }
            }

            .text {
              font-size: 24rpx;
              color: #999999;
            }
          }
        }
      }

      .other {
        padding: 24rpx 20rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .t {
          font-size: 20rpx;
          color: #999999;
        }
      }
    }
  }
  .scroll-view {
    padding-top: 90rpx;
    height: 93vh;
  }
}
</style>
