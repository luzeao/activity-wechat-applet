<template>
  <navigationBar :background="'transparent'">
    <template>
      <view class="custom-navigation-bar">
        <image class="left_icon_back" mode="widthFix" :src="localImageUrl('images/back.svg')" @click="prevPage"></image>
        <view class="title"> 可提现记录 </view>
      </view>
    </template>
  </navigationBar>
  <view class="page-container">
    <view class="title">可提现余额(元)</view>
    <view class="usable-amount">￥{{ walletInfo.usableAmount }}</view>
    <view class="notice">
      <image class="notice-icon" :src="localImageUrl('icons/notice-icon.png')" />
      <view class="notice-text">单次提现额度为200.00,单日额度2000.00</view>
    </view>
    <view class="card">
      <view class="card-title">提现金额</view>
      <view class="input-box">
        <view class="input-prefix">￥</view>
        <input
          placeholder="请输入提现金额"
          placeholder-style="font-size:36rpx"
          type="digit"
          @input="changeInputHandler"
          :value="withdrawAmount"
          :controlled="true"
          @blur="blurHandler"
        />
      </view>
      <view class="name-box">
        <view class="name-label">提现账户</view>
        <view
          class="name-value"
          :style="{
            color:
              walletInfo.idCardVerifyStateCode === CertificationStateEnums.Certified ||
              walletInfo.idCardVerifyStateCode === CertificationStateEnums.IdentityInfoWillExpire
                ? '#13111a'
                : '#FF5858',
          }"
          @click="goRealName"
          >{{ getWithdrawName }}
          <uni-icons
            type="right"
            v-if="walletInfo.idCardVerifyStateCode === CertificationStateEnums.Certified"
          ></uni-icons>
        </view>
      </view>
      <view
        class="bind-name"
        @click="goRealName"
        v-if="walletInfo.idCardVerifyStateCode === CertificationStateEnums.IdentityInfoWillExpire"
      >
        <image class="error-tips-icon" :src="localImageUrl('expert/error-tips-icon.png')" />
        <view class="error-tips-text">当前实名信息即将过期，请<text style="color: #8041e6">重新实名</text></view>
      </view>

      <view :class="['btn', { disabled: btnState }]" @click="withdrawHanlder"> 立即提现 </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onBackPress, onShow } from '@dcloudio/uni-app'
import { formatterAmount, isEmpty, isNotEmpty, localImageUrl, formatterName, navigateToPage } from '@/utils/common'
import { MpExpertWalletInfoResponse } from '@/https/expert/index.d'
import { applyWalletWithdrawRewardAPI, getMpExpertWalletInfoAPI } from '@/https/expert'
import { CertificationStateEnums } from '@/types/enums.d'

const withdrawAmount = ref<string>() // 提现金额
/**
 * 导航条高度
 */
const navBarHeight = computed(() => {
  return uni.getStorageSync('navBarHeight')
})

/**
 * 输入框输入事件
 * @param e 输入框输入事件
 * @return 返回值会直接替代输入框的值
 */
const changeInputHandler = (e: any) => {
  let value = e.detail.value.replace(/[^0-9.]/g, '')
  // 处理小数点，最多只允许一个小数点
  const arr = value.split('.')
  if (arr.length > 2) {
    value = arr[0] + '.' + arr[1]
  }

  // 限制小数点后最多两位
  if (arr.length === 2 && arr[1].length > 2) {
    value = arr[0] + '.' + arr[1].substring(0, 2)
  }

  // 如果以小数点开头，自动补零
  if (value.startsWith('.')) {
    value = '0' + value
  }

  // 处理前导零的情况
  if (value.startsWith('0') && value.length > 1) {
    // 如果是小数形式（如0.xx）则保留，否则去掉前导零
    if (value.charAt(1) !== '.') {
      value = value.substring(1)
    }
  }
  if (value > 200) {
    uni.showToast({
      title: '单次提现金额上限200元',
      icon: 'none',
    })
    value = '200'
  }

  withdrawAmount.value = value
  return withdrawAmount.value
}

/**
 * 输入框失去焦点事件
 */
const blurHandler = () => {
  if (isNotEmpty(withdrawAmount.value) && withdrawAmount.value?.endsWith('.')) {
    withdrawAmount.value = withdrawAmount.value.slice(0, -1)
  }
}

/**
 * 返回上一页
 */
const prevPage = () => {
  uni.reLaunch({ url: '/pages/expert/wallet/index' })
}

onBackPress(() => {
  uni.reLaunch({ url: '/pages/expert/wallet/index' })
})

/**
 * 钱包信息
 */
const _walletInfo = ref<MpExpertWalletInfoResponse>({} as MpExpertWalletInfoResponse)
const walletInfo = computed((): MpExpertWalletInfoResponse => {
  const { usableAmount, yesterdayAmount, extractedAmount, fullName, idCardVerifyStateCode, idCardVerifyStateDesc } =
    _walletInfo.value
  return {
    usableAmount: `${formatterAmount(usableAmount)}` as unknown as number,
    yesterdayAmount: `${formatterAmount(yesterdayAmount)}` as unknown as number,
    extractedAmount: `${formatterAmount(extractedAmount)}` as unknown as number,
    fullName: fullName,
    idCardVerifyStateCode: idCardVerifyStateCode,
    idCardVerifyStateDesc: idCardVerifyStateDesc,
  }
})

/**
 * 提现名称
 */
const getWithdrawName = computed(() => {
  if (
    walletInfo.value.idCardVerifyStateCode === CertificationStateEnums.Certified ||
    walletInfo.value.idCardVerifyStateCode === CertificationStateEnums.IdentityInfoWillExpire
  ) {
    return formatterName(walletInfo.value.fullName)
  }
  return '去实名'
})

/**
 * 去实名
 */
const goRealName = () => {
  uni.reLaunch({ url: '/pages/expert/realname/index?type=' + walletInfo.value.idCardVerifyStateCode })
}

const btnState = computed(() => {
  return (
    isEmpty(walletInfo.value.fullName) ||
    walletInfo.value.usableAmount <= 0 ||
    (withdrawAmount.value as unknown as number) == 0 ||
    isEmpty(withdrawAmount.value) ||
    (withdrawAmount.value as unknown as number) > walletInfo.value.usableAmount ||
    (withdrawAmount.value as unknown as number) > 200
  )
})
/**
 * 立即提现操作
 */
const withdrawHanlder = async () => {
  if (
    walletInfo.value.idCardVerifyStateCode === CertificationStateEnums.PendingCertification ||
    walletInfo.value.idCardVerifyStateCode === CertificationStateEnums.IdentityInfoExpired
  ) {
    uni.showToast({
      title: '请先实名认证',
      icon: 'none',
    })
    uni.reLaunch({ url: '/pages/expert/realname/index' })
    return
  }
  if (walletInfo.value.usableAmount <= 0) {
    uni.showToast({
      title: '暂无可提现余额',
      icon: 'none',
    })
    return
  }
  if (isEmpty(withdrawAmount.value)) {
    uni.showToast({
      title: '请输入提现金额',
      icon: 'none',
    })
    return
  }
  if ((withdrawAmount.value as unknown as number) > walletInfo.value.usableAmount) {
    uni.showToast({
      title: '提现金额超出可提现余额',
      icon: 'none',
    })
    return
  }
  if ((withdrawAmount.value as unknown as number) > 200) {
    uni.showToast({
      title: '单次提现金额上限200元',
      icon: 'none',
    })
    return
  }
  uni.showLoading({ title: '申请提现中...' })
  try {
    const { successful, message, appId, mchId, packageInfo, realName } = await applyWalletWithdrawRewardAPI({
      extractAmount: withdrawAmount.value as unknown as number,
    })
    uni.hideLoading()
    if (!successful) {
      return uni.showToast({ title: message, icon: 'none' })
    }
    if (!realName) {
      return uni.reLaunch({ url: '/pages/expert/realname/index' })
    }
    if (wx.canIUse('requestMerchantTransfer')) {
      wx.requestMerchantTransfer({
        mchId: mchId,
        appId: appId,
        package: packageInfo,
        complete: () => {
          loadExpertWalletInfo()
          withdrawAmount.value = ''
        },
      })
    } else {
      wx.showModal({
        content: '你的微信版本过低，请更新至最新版本。',
      })
    }
  } catch (error) {
    console.error(error)
  } finally {
    uni.hideLoading()
  }
}

/**
 * 钱包余额和收益
 */
const loadExpertWalletInfo = async () => {
  try {
    _walletInfo.value = await getMpExpertWalletInfoAPI()
  } catch (error) {
    console.error(error)
  }
}
onShow(() => {
  loadExpertWalletInfo()
})
</script>

<style scoped lang="scss">
.custom-navigation-bar {
  width: 100%;
  display: flex;
  padding: 15 * 2rpx;
  .left_icon_back {
    width: 12 * 2rpx;
    height: 24 * 2rpx;
    color: rgba($color: #ffffff, $alpha: 0.9);
  }

  .title {
    margin-left: calc(50% - 120rpx);
    font-size: 17 * 2rpx;
    color: #fff;
  }
}

.page-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  padding-top: calc(v-bind(navBarHeight) * 2rpx);
  padding-left: 20rpx;
  padding-right: 20rpx;
  background: linear-gradient(180deg, #8041e6 0%, #8041e6 25%, #f8f7fa 38%, #f8f7fa 100%);
  .title {
    font-size: 28rpx;
    line-height: 48rpx;
    color: #fff;
  }
  .usable-amount {
    font-weight: bold;
    font-size: 56rpx;
    color: #ffffff;
    font-style: normal;
    text-transform: none;
  }
  .notice {
    width: 100%;
    height: 50rpx;
    display: flex;
    align-items: center;
    margin-top: 16rpx;
    background-color: #fff3e6;
    border-radius: 12rpx;
    .notice-icon {
      width: 24rpx;
      height: 24rpx;
      margin-right: 16rpx;
      margin-left: 16rpx;
    }
    .notice-text {
      font-size: 26rpx;
      color: #e48304;
    }
  }
  .card {
    width: 100%;
    height: 300rpx;
    background-color: #fff;
    border-radius: 16rpx;
    margin-top: 20rpx;
    padding: 20rpx;
    .card-title {
      font-size: 28rpx;
      color: #13111a;
    }
    .input-box {
      width: 100%;
      height: 120rpx;
      display: flex;
      align-items: center;
      border-bottom: 1px solid #eaeaea;
      font-size: 56rpx;
      margin-bottom: 30rpx;
      .input-prefix {
        font-size: 56rpx;
      }
      input {
        width: 100%;
        height: 100%;
      }
    }
    .name-box {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .name-label {
        font-size: 28rpx;
        color: #13111a;
      }
      .name-value {
        font-size: 26rpx;
        color: #13111a;
        display: flex;
        align-items: center;
      }
    }
    .bind-name {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      margin-top: 16rpx;
      .error-tips-icon {
        width: 24rpx;
        height: 24rpx;
        margin-right: 10rpx;
      }
      .error-tips-text {
        font-size: 26rpx;
        color: #ff5858;
      }
    }
    .btn {
      width: 95%;
      height: 80rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      bottom: env(safe-area-inset-bottom);
      left: 50%;
      transform: translateX(-50%);
      background-color: #8041e6;
      color: #fff;
      border-radius: 44rpx;
      &.disabled {
        background-color: #c5c5c5;
      }
    }
  }
}
.confirm-modal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 640rpx;
  padding-top: 64rpx;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 16rpx;

  .text {
    width: 100%;
    font-size: 34rpx;
    color: #4d4b53;
    padding: 0 48rpx;
    margin-bottom: 90rpx;
    text-align: center;
  }
  .input {
    width: 100%;
    padding: 0 48rpx;
    margin-bottom: 130rpx;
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
</style>
