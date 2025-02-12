<template>
  <view class="bank-view h-full">
    <view class="card-view" v-if="hasBankCard">
      <view class="card-group flex flex-col justify-between">
        <image class="img" src="@/assets/images/expert-card-bg.svg" />
        <view class="flex items-center">
          <image src="@/assets/images/expert-card.svg" style="width: 40rpx; height: 40rpx; margin-right: 16rpx" />
          <view class="card-name" style="margin-right: 24rpx">招商银行</view>
          <view class="card-type">储蓄卡</view>
        </view>

        <view class="card-num">**** **** **** 1234</view>
      </view>

      <view class="price-view">
        <view class="top flex items-center justify-center" @click="popup.open()">
          <image src="@/assets/images/expert-price.svg" style="width: 36rpx; height: 36rpx" />
          <view class="price-text" style="margin: 0 8rpx 0 12rpx">{{ priceValue }}.00</view>
          <image src="@/assets/images/expert-edit.svg" style="width: 36rpx; height: 36rpx" />
        </view>
        <view style="font-size: 20rpx; color: #5c5869; text-align: center">提现金额，点击可修改提现金额</view>
      </view>

      <view class="footer">
        <view class="rule-text">
          <view>提现规则：</view>
          <view>1、提现周期工作日+1</view>
        </view>
        <view class="btn" @click="onClick">立即提现</view>
      </view>

      <uni-popup ref="popup" type="dialog">
        <uni-popup-dialog
          mode="input"
          title="提现金额"
          :value="priceValue"
          placeholder="请输入金额"
          @confirm="dialogInputConfirm"
        ></uni-popup-dialog>
      </uni-popup>
    </view>

    <view class="bind-view" v-else>
      <view class="add-bank flex items-center justify-center" @click="bindBank">
        <image src="@/assets/icons/plus.svg" style="width: 24rpx; height: 24rpx; margin-right: 12rpx" />
        <view class="add-text">添加储蓄卡</view>
      </view>

      <view class="footer">
        <view class="rule-text">
          <view>您还没有绑定收款银行卡，请绑定银行卡</view>
        </view>
        <view class="btn" @click="bindBank">立即绑定</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const hasBankCard = ref(false)

const popup = ref()
const priceValue = ref<string | number>(132)

const dialogInputConfirm = (val: string | number) => {
  console.log('dialogInputConfirm', val)
  priceValue.value = val
}
const onClick = () => {
  console.log('onClick')
}

// bindBank
const bindBank = () => {
  console.log('bindBank')
  uni.navigateTo({
    url: '/pages/my/expert/bandProcess',
  })
}
</script>

<style scoped lang="scss">
.bank-view {
  padding: 20rpx;
}
.card-group {
  position: relative;
  padding: 40rpx 72rpx 56rpx 40rpx;
  height: 232rpx;
  .img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
  }

  .card-num {
    color: white;
    text-align: right;
  }
  .card-name {
    font-size: 36rpx;
    color: white;
  }
  .card-type {
    font-size: 28rpx;
    color: #ffdbdb;
  }
}

.price-view {
  margin-top: 92rpx;
  .top {
    height: 84rpx;
  }
  .price-text {
    font-size: 60rpx;
    color: $uni-color-primary;
  }
}

.footer {
  margin-top: 164rpx;
  width: 100%;

  .rule-text {
    width: 420rpx;
    margin: 0 auto;
    margin-bottom: 64rpx;

    view {
      height: 28rpx;
      color: #5c5869;
      font-size: 20rpx;
    }
  }

  .btn {
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 520rpx;
    height: 96rpx;
    border-radius: 52rpx;
    background: $uni-color-primary;
    color: white;
    font-family: 28rpx;
  }
}
// 绑定储蓄卡

.add-bank {
  height: 232rpx;
  border-radius: 12rpx;
  border: 2rpx solid #cfcade;

  .add-text {
    color: $uni-color-primary;
  }
}
</style>
