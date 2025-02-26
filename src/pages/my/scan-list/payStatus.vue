<template>
  <div class="page">
    <view class="status">
      <image class="icon" src="@/assets/images/paySuccess.svg" mode="widthFix" v-if="status === 1" />
      <image class="icon" src="@/assets/images/payfail.svg" mode="widthFix" v-else />
      <view :class="['text', `type_${status}`]">
        {{ status === 1 ? '支付成功' : '支付失败' }}
      </view>
    </view>
    <view class="btn" @click="toDetail">知道了</view>
  </div>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
const status = ref(1)
const toDetail = () => {
  uni.reLaunch({
    url: '/pages/my/order-details/index',
  })
}

onLoad((options: any) => {
  status.value = Number(options.status)
  if (Number(options.status) === 1) {
    uni.setNavigationBarTitle({ title: '支付成功' })
  } else {
    uni.setNavigationBarTitle({ title: '支付失败' })
  }
})
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background-color: #fff;
}

.status {
  padding-top: 19vh;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 32rpx;

  .icon {
    width: 160rpx;
    display: block;
  }

  .text {
    text-align: center;
    font-size: 34rpx;

    &.type_1 {
      color: #58bf39;
    }

    &.type_2 {
      color: #ff5858;
    }
  }
}

.btn {
  width: 710rpx;
  height: 80rpx;
  background-color: rgb(128, 65, 230);
  border-radius: 40rpx;
  font-size: 28rpx;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: auto;
  margin-top: 33vh;

  &:active {
    opacity: 0.8;
  }
}
</style>
