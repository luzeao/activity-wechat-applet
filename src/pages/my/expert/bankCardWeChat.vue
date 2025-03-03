<template>
  <view class="page">
    <view class="notice">
      <view class="icon">
        <image class="img" src="@/assets/images/error.svg" mode="widthFix" />
      </view>
      <view class="text"> 单日提现额度为200.00,单日额度2000.00 </view>
    </view>
    <view class="list">
      <!-- <view class="card">
        <view class="describe"> 提现金额（元） </view>
        <view class="value">
          <text class="currency"> ￥ </text>
          {{ userStore.usableAmount.toFixed(2) }}
        </view>
      </view>

      <view class="card">
        <view class="describe"> 提现账户 </view>
        <view class="accountList">
          <view class="item" v-for="(item, index) in accountList" :key="index" @click="payMentIndex = index">
            <view class="label">
              <view class="icon">
                <image :src="item.icon" mode="widthFix" class="img"></image>
              </view>
              <view class="name">{{ item.name + '(' + userStore.userInfo.customerName + ')' }}</view>
            </view>
            <view :class="['radio', { active: payMentIndex === index }]">
              <image class="img" src="@/assets/images/radio.svg" mode="heightFix"></image>
            </view>
          </view>
        </view>
      </view> -->

      <view
        class="card"
        v-for="(item, index) in recordList"
        :key="index"
        @click="
          selectIndex.includes(item.recordId)
            ? selectIndex.splice(selectIndex.indexOf(item.recordId), 1)
            : selectIndex.push(item.recordId)
        "
      >
        <view class="body">
          <view :class="['radio', { active: selectIndex.includes(item.recordId) }]">
            <image class="img" src="@/assets/images/radioSelect.svg"></image>
          </view>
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
            <view class="label"> 分拥金额 </view>
            <view class="value">
              <view class="text">¥{{ item.rebateAmount }}</view>
            </view>
          </view>
        </view>
      </view>

      <view class="loadMore">
        {{ loadMoreStatus }}
      </view>
    </view>
    <view class="footerBar">
      <view class="info">
        <view class="radioAll">
          <view :class="['radio', { active: recordList.length === selectIndex.length }]" @click="selectAllHandle">
            <image class="img" src="@/assets/images/radioSelect.svg"></image>
          </view>
          <view class="radioLabel"> 全选 </view>
          <view class="selectText">
            已选 <text class="text">{{ selectIndex.length > 0 ? selectIndex.length : 0 }}</text> 条 合计：
            <text class="big">{{ Number(amount).toFixed(2) }}</text>
          </view>
        </view>
      </view>
      <view class="toDeposit" @click="toDeposit"> 立即提现 </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores'
import { onLoad, onReachBottom } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { getCommissionRecordsHandle, requestWithdrawalHandle } from '@/api/activity'
import { computed } from 'vue'

const pageIndex = ref(1)
const pageSize = ref(10)
const finished = ref(false)

const recordList = ref<any>([])
const selectIndex = ref<any>([])

const loadMoreIndex = ref(0)

const loadMoreStatus = computed(() => {
  return loadMoreIndex.value === 0 ? '下拉加载更多' : loadMoreIndex.value === 1 ? '加载中' : '暂无更多数据'
})

const amount = computed(() => {
  if (!selectIndex.value.length) return 0
  return recordList.value.reduce((acc: any, cur: any) => {
    if (selectIndex.value.includes(cur.recordId)) return acc + cur.rebateAmount
    return acc
  }, 0)
})

const toDeposit = async () => {
  const res: any = await requestWithdrawalHandle({
    recordIds: selectIndex.value,
  })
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

const selectAllHandle = () => {
  if (recordList.value.length === selectIndex.value.length) {
    selectIndex.value = []
  } else {
    selectIndex.value = recordList.value.map((item: any) => item.recordId)
  }
}

const getList = async () => {
  loadMoreIndex.value = 1
  const res: any = await getCommissionRecordsHandle({
    billState: 1,
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
  })
  if (res.code === 2000) {
    recordList.value.push(...res.data.items)
    finished.value = res.data.finished

    setTimeout(() => {
      loadMoreIndex.value = 0
    }, 1000)
  } else {
    loadMoreIndex.value = 2
  }
}

onReachBottom(() => {
  if (!finished.value) {
    pageIndex.value++
    getList()
  }
})
onLoad(() => {
  getList()
})
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background-color: #f8f7fa;
  box-sizing: border-box;
  padding-bottom: calc(98rpx + env(safe-area-inset-bottom));
  overflow: hidden;

  .notice {
    margin: 26rpx auto 20rpx;
    background-color: #edf6ff;
    width: 710rpx;
    height: 56rpx;
    display: flex;
    align-items: center;
    gap: 16rpx;

    .icon {
      width: 32rpx;

      .img {
        width: 100%;
      }
    }

    .text {
      font-size: 24rpx;
      color: #4cabfe;
    }
  }

  .list {
    padding: 0 20rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;

    .loadMore {
      padding: 30rpx 0;
      font-size: 20rpx;
      text-align: center;
      color: #13111a;
    }

    .card {
      border-radius: 16rpx;
      background-color: #fff;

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
    }
  }

  .footerBar {
    width: 100%;
    position: fixed;
    bottom: 0;
    left: 0;
    background-color: #fff;
    padding: 8rpx 20rpx;
    padding-bottom: calc(8rpx + env(safe-area-inset-bottom));
    display: flex;
    justify-content: space-between;
    align-items: center;

    .radioAll {
      display: flex;
      align-items: center;
      gap: 8rpx;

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

      .radioLabel {
        font-size: 24rpx;
        color: #13111a;
      }

      .selectText {
        display: flex;
        align-items: center;
        font-size: 24rpx;
        color: #13111a;

        .text {
          display: flex;
          align-items: center;
        }

        .big {
          font-size: 36rpx;
          color: #13111a;
        }
      }
    }

    .toDeposit {
      width: 276rpx;
      height: 80rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #8041e6;
      border-radius: 40rpx;
      font-size: 28rpx;
      color: #ffffff;
    }
  }
}
</style>
