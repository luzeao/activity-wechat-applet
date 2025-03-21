<template>
  <div class="page">
    <view class="successIcon">
      <image
        class="img"
        src="https://oss.qieziyk.com/project/customer-wechat-applet/images/paySuccess.png"
        v-if="Number(status) === 1"
      />
      <image class="img" src="https://oss.qieziyk.com/project/customer-wechat-applet/images/payfail.png" v-else />
    </view>
    <view :class="['payStatus', `type_${status}`]"> {{ Number(status) === 1 ? '支付成功' : '支付失败' }} </view>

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
  overflow: hidden;
}

.successIcon {
  margin: auto;
  margin-top: 220rpx;
  width: 220rpx;
  height: 200rpx;
  // background-color: #8a8585;

  .img {
    width: 100%;
    height: 100%;
  }
}

.payStatus {
  font-size: 34rpx;
  text-align: center;
  padding-top: 32rpx;

  &.type_1 {
    color: #58bf39;
  }

  &.type_2 {
    color: #ff5858;
  }
}
.btn {
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 200rpx auto 0;
  background-color: #8041e6;
  color: #fff;
  font-size: 28rpx;
  height: 72rpx;
  border-radius: 48rpx;
}
</style>
