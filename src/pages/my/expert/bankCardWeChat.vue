<template>
  <view class="page">
    <view class="notice">
      <view class="icon">
        <image class="img" src="@/assets/images/error.svg" mode="widthFix" />
      </view>
      <view class="text"> 单日提现额度为200.00,单日额度2000.00 </view>
    </view>
    <view class="list" v-if="recordList && recordList.length">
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
            <view class="label"> 分佣金额 </view>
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
    <view v-else class="list" style="align-items: center"> 暂无可提现记录 </view>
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
      <view :class="['toDeposit', { 'disabled-btn': disabledButton }]" @click="toDeposit"> 立即提现 </view>
    </view>
    <uni-popup ref="popup" type="dialog" style="width: 100%; height: 100%" :is-mask-click="false">
      <view class="confirm-modal">
        <view class="title">收款方身份确认</view>
        <view class="text">为了您的账户资金安全,请输入当前需要提现微信账户实名姓名</view>
        <view class="input">
          <input v-model="realName" placeholder="请输入微信账户实名姓名" />
        </view>
        <view class="button-group">
          <view class="btn" @click="popup.close()">取消</view>
          <view class="line"></view>
          <view class="btn" style="color: #8041e6" @click="confirmName">确定</view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import { onLoad, onReachBottom } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { computed } from 'vue'
import { isEmpty } from '@/utils/common'
import { applyWalletWithdrawRewardAPI, expertFullNameAPI, getMpExpertCommissionRecordAPI } from '@/https/expert'

const pageIndex = ref(1)
const pageSize = ref(10)
const finished = ref(false)
const popup = ref()
const recordList = ref<any>([])
const selectIndex = ref<any>([])
const realName = ref('')
const loadMoreStatus = computed(() => {
  return finished.value ? '已加载全部内容' : '加载中~'
})
const disabledButton = computed(() => {
  return amount.value <= 0 || amount.value > 200
})
const amount = computed(() => {
  if (!selectIndex.value.length) return 0
  return recordList.value.reduce((acc: any, cur: any) => {
    if (selectIndex.value.includes(cur.recordId)) return acc + cur.rebateAmount
    return acc
  }, 0)
})
const confirmName = async () => {
  if (isEmpty(realName.value)) {
    uni.showToast({
      title: '请输入实名姓名',
      icon: 'none',
    })
    return
  }
  const {
    data: { state },
    msg,
  } = await expertFullNameAPI({
    fullName: realName.value,
  })

  if (state) {
    uni.showToast({
      title: '实名成功',
      icon: 'none',
    })
  } else {
    uni.showToast({
      title: msg,
      icon: 'none',
    })
  }
  popup.value?.close()
}
const toDeposit = async () => {
  if (disabledButton.value) return
  const { successful, message, realName, appId, mchId, packageInfo } = await applyWalletWithdrawRewardAPI({
    recordIds: selectIndex.value,
  })

  if (!realName) {
    popup.value?.open()
    return
  }

  let canMerChant = false
  if (successful) {
    canMerChant = true
  } else {
    uni.showToast({
      title: message,
      icon: 'none',
    })
    return
  }

  if (wx.canIUse('requestMerchantTransfer') && canMerChant) {
    const WX: any = wx
    WX.requestMerchantTransfer({
      mchId: mchId,
      appId: appId,
      package: packageInfo,
      success: (res: any) => {
        // res.err_msg将在页面展示成功后返回应用时返回ok，并不代表付款成功
        console.log('success:', res)
      },
      fail: (res: any) => {
        console.log('fail:', res)
      },
      complete: (res: any) => {
        getList(true)
      },
    })
  } else {
    wx.showModal({
      content: '你的微信版本过低，请更新至最新版本。',
      showCancel: false,
    })
  }
}

const selectAllHandle = () => {
  if (recordList.value.length === selectIndex.value.length) {
    selectIndex.value = []
  } else {
    selectIndex.value = recordList.value.map((item: any) => item.recordId)
  }
}

const getList = async (flag = false) => {
  if (flag) {
    pageIndex.value = 1
    recordList.value = []
    finished.value = false
  }
  const { items, finished: isFinish } = await getMpExpertCommissionRecordAPI({
    billState: 1,
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
  })

  recordList.value.push(...items)
  finished.value = isFinish
}

onReachBottom(() => {
  if (!finished.value) {
    pageIndex.value++
    getList()
  }
})
onLoad(() => {
  getList(true)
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

.confirm-modal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 640rpx;
  height: 485rpx;
  padding-top: 64rpx;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 16rpx;
  .title {
    font-size: 34rpx;
    font-weight: 500;
    color: #0d0919;
    width: 100%;
    text-align: center;
    margin-bottom: 48rpx;
  }
  .text {
    width: 100%;
    font-size: 28rpx;
    color: #4d4b53;
    padding: 0 48rpx;
    margin-bottom: 52rpx;
  }
  .input {
    width: 100%;
    padding: 0 48rpx;
    margin-bottom: 40rpx;
    display: flex;
    input {
      width: 100%;
      border-bottom: 1px solid #edebf2;
      padding-bottom: 20rpx;
    }
  }
  .button-group {
    display: flex;
    align-items: center;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 96rpx;
    border-top: 1px solid #edebf2;
    .line {
      width: 1px;
      height: 100%;
      background-color: #edebf2;
    }
    .btn {
      width: 49%;
      font-size: 34rpx;
      color: #0d0919;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
.disabled-btn {
  background-color: #c5c5c5 !important;
}
</style>
