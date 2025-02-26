<template>
  <view class="page">
    <view class="listContainer">
      <view class="card">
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
      </view>
    </view>
    <!-- <div class="toDeposit" @click="changePage">切换</div> -->
    <view class="toDeposit" @click="toDeposit"> 立即提现 </view>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import weChatPayIcon from '@/pages/my/static/images/weChatPay.svg'
import { requestWithdrawalHandle } from '@/api/activity'

const userStore = useUserStore()

const payMentIndex = ref(0)
const accountList = ref([
  {
    name: '微信',
    icon: weChatPayIcon,
  },
])

const changePage = () => {
  uni.navigateTo({
    url: '/pages/my/platformEnter/index',
  })
}

const toDeposit = async () => {
  const res: any = await requestWithdrawalHandle()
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
onLoad(() => {})
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background-color: #f8f7fa;
  padding-bottom: calc(64rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;

  .listContainer {
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    padding: 20rpx 0;
  }

  .card {
    width: 710rpx;
    border-radius: 16rpx;
    background-color: #fff;
    padding: 20rpx 24rpx 32rpx;
    margin: auto;

    .describe {
      font-size: 28rpx;
      color: #4d4b53;
      font-family: PingFang SC;
      font-weight: lighter;
      padding-bottom: 36rpx;
    }

    .value {
      font-size: 56rpx;
      line-height: 48rpx;
      color: #13111a;
      font-family: PingFang SC;
      font-weight: 500;
      display: flex;
      align-items: flex-end;

      .currency {
        font-size: 28rpx;
        line-height: 1;
      }
    }

    .accountList {
      display: flex;
      flex-direction: column;
      gap: 10rpx;

      .item {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .label {
          display: flex;
          gap: 24rpx;
          align-items: center;

          .icon {
            width: 48rpx;

            .img {
              width: 100%;
              display: block;
            }
          }

          .name {
            font-size: 28rpx;
            color: #0d0919;
            font-family: PingFang SC;
            font-weight: 500;
          }
        }

        .radio {
          width: 30rpx;
          height: 30rpx;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2rpx solid #8041e6;

          .img {
            height: 12rpx;
            opacity: 0;
            transition: all 0.2s ease;
          }

          &.active {
            background-color: #8041e6;

            .img {
              opacity: 1;
            }
          }
        }
      }
    }
  }

  .toDeposit {
    position: fixed;
    bottom: calc(64rpx + env(safe-area-inset-bottom));
    left: 50%;
    transform: translateX(-50%);
    width: 710rpx;
    height: 96rpx;
    border-radius: 48rpx;
    background-color: #8041e6;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: PingFang SC;
    font-size: 28rpx;
    color: #fff;

    &:active {
      background-color: rgba(128, 65, 230, 0.8);
    }
  }
}
</style>
