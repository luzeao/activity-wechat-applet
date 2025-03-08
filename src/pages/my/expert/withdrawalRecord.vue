<template>
  <div class="page">
    <scroll-view
      scroll-y
      class="scroll-view"
      :refresher-enabled="true"
      @scrolltolower="loadMore"
      @refresherpulling="onRefresherPulling"
      :refresher-triggered="isRefreshing"
    >
      <view class="list" v-if="dataList && dataList.length > 0">
        <view class="card" v-for="item in dataList" :key="item.recordId">
          <view :class="['status', `${item.transferStateCode}`]">
            {{ item.transferStateDesc }}
          </view>
          <view class="body">
            <view class="item">
              <view class="label"> 提现金额 </view>
              <view class="value">
                <view class="price">￥{{ item.settlementAmount }}</view>
              </view>
            </view>
            <view class="item">
              <view class="label"> 提现说明 </view>
              <view class="value">
                <view class="text">{{ item.transferRemark }}</view>
              </view>
            </view>
            <view class="item">
              <view class="label"> 提现时间 </view>
              <view class="value">
                <view class="text">{{ item.extractionTime }}</view>
              </view>
            </view>
            <view class="item">
              <view class="label"> 入账时间 </view>
              <view class="value">
                <view class="text">{{ item.arrivalTime || '-' }}</view>
              </view>
            </view>
          </view>
          <view class="footer" v-if="item.transferStateCode === 'WAIT_USER_CONFIRM'">
            <view class="btn" @click="cancelReceive(item.recordId)"> 取消收款 </view>
            <view class="btn" @click="toDeposit(item.recordId)"> 确认收款 </view>
          </view>
        </view>
        <view class="loadMoreText" style="display: flex; justify-content: center">
          {{ loadMoreStatus }}
        </view>
      </view>
      <view v-else class="empty-state">
        <image class="empty-image" :src="emptyImg" />
        <text class="empty-text">暂无提现记录</text>
      </view>
    </scroll-view>
  </div>
</template>

<script setup lang="ts">
import { getWithdrawalRecordsHandle, getCancelReceiveHandle, getConfirmReceiveHandle } from '@/api/activity'
import { onLoad, onReachBottom } from '@dcloudio/uni-app'
import { computed, ref } from 'vue'
import emptyImg from '../static/images/drawal-empty.png'

const dataList = ref<any>([])
const pageIndex = ref(1)
const pageSize = ref(10)
const finished = ref(false)

const loadMoreIndex = ref(0)
const isRefreshing = ref(false)
const loadMoreStatus = computed(() => {
  return finished.value ? '已加载全部数据' : '加载中~'
})

const getList = async (flag: boolean = false) => {
  if (flag) {
    pageIndex.value = 1
    dataList.value = []
    finished.value = false
  }
  const res: any = await getWithdrawalRecordsHandle({
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
  })

  dataList.value.push(...res.data.items.reverse())
  finished.value = res.data.finished
}

const cancelReceive = async (recordId: any) => {
  const res: any = await getCancelReceiveHandle(recordId)
  if (res.data.state) {
    uni.showToast({
      title: '取消收款成功',
      icon: 'none',
    })
    dataList.value = []
    pageIndex.value = 1
    finished.value = false
    getList()
  } else {
    uni.showToast({
      title: res.msg,
      icon: 'none',
    })
  }
}
const toDeposit = async (recordId: any) => {
  const res: any = await getConfirmReceiveHandle(recordId)
  console.log(res)
  let data: any = {}
  let canMerChant = false
  if (res.code === 2000 && res.data.successful) {
    data = {
      ...res.data,
    }
    canMerChant = true
  } else {
    uni.showToast({
      title: res.data.message,
      icon: 'none',
    })
    return
  }

  if (wx.canIUse('requestMerchantTransfer') && canMerChant) {
    const WX: any = wx
    WX.requestMerchantTransfer({
      mchId: data.mchId,
      appId: data.appId,
      package: data.packageInfo,
      success: (res: any) => {
        // res.err_msg将在页面展示成功后返回应用时返回ok，并不代表付款成功
        console.log('success:', res)
      },
      fail: (res: any) => {
        console.log('fail:', res)
      },
      complate: (res: any) => {
        dataList.value = []
        pageIndex.value = 1
        finished.value = false
        getList()
      },
    })
  } else {
    wx.showModal({
      content: '你的微信版本过低，请更新至最新版本。',
      showCancel: false,
    })
  }

  // uni.navigateTo({
  //   url: '/pages/my/expert/bankCard',
  // })
}

const onRefresherPulling = () => {
  isRefreshing.value = true
  getList(true)
  setTimeout(() => {
    isRefreshing.value = false
  }, 500)
}
const loadMore = async () => {
  if (!finished.value) {
    pageIndex.value++
    getList()
  }
}

onLoad(() => {
  getList(true)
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
      margin-bottom: 32rpx;
    }

    .empty-text {
      font-size: 28rpx;
      color: #0d0919;
    }
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    padding: 20rpx;

    .loadMore {
      padding: 30rpx 0;
      font-size: 20rpx;
      text-align: center;
      color: #13111a;
    }

    .card {
      border-radius: 16rpx;
      background-color: #fff;
      position: relative;

      .status {
        background-color: rgb(242, 236, 253);
        color: #8041e6;
        min-width: 132rpx;
        padding: 0 12rpx;
        height: 52rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        top: 0;
        right: 30rpx;
        border-radius: 0 0 8rpx 8rpx;

        &.FAIL {
          background-color: #ffefef;
          color: #ff5858;
        }
      }

      .body {
        padding: 30rpx 30rpx 24rpx;
        border-bottom: 2rpx solid #e5e5e5;
        display: flex;
        flex-direction: column;
        gap: 24rpx;

        .item {
          display: flex;
          gap: 84rpx;
          align-items: center;

          .label {
            font-size: 28rpx;
            color: #c7c2ca;
          }

          .price {
            color: #8041e6;
            font-size: 32rpx;
          }

          .text {
            font-size: 28rpx;
            color: #13111a;
          }
        }
      }

      .footer {
        display: flex;
        padding: 24rpx 0;

        .btn {
          flex: 1;
          color: rgb(128, 65, 230);
          font-size: 24rpx;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;

          &:not(:last-child) {
            border-right: 2rpx solid #e5e5e5;
          }
        }
      }
    }
  }
}
</style>
