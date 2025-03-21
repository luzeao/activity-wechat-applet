<template>
  <navigationBar background="#fff">
    <template>
      <view class="back">
        <image
          class="left_icon_back"
          src="https://oss.qieziyk.com/project/customer-wechat-applet/images/back-icon-black.png"
          @click="back"
        >
        </image>
        <view class="title"> 支付结果 </view>
      </view>
    </template>
  </navigationBar>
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
    <view class="actions">
      <view class="back btn" @click="back"> 留在活动页 </view>
      <view class="findDetail btn" @click="toDetail">
        查看{{ Number(activityType) === 1 ? '拼团' : Number(activityType) === 2 ? '报名' : '订单' }}记录
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
const activityType = ref('')
const status = ref()

const back = () => {
  uni.navigateBack({
    delta: 2,
  })
}

const toDetail = () => {
  const url =
    Number(activityType.value) === 1
      ? '/pages/my/group-details/index'
      : Number(activityType.value) === 2
        ? '/pages/my/voting-details/index'
        : '/pages/my/order-details/index'
  uni.navigateTo({
    url,
  })
}
onLoad((options: any) => {
  activityType.value = options.activityType

  status.value = options.status
  if (options.followingActivityId) {
    setTimeout(() => {
      uni.navigateTo({
        url: `/pages/activity/prize/index?activityId=${options.followingActivityId}`,
      })
    }, 2000)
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

.actions {
  margin: auto;
  display: flex;
  gap: 20rpx;
  padding: 0 30rpx;
  padding-top: 200rpx;

  .btn {
    flex: 1;
    border-radius: 36rpx;
    font-size: 28rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 72rpx;

    &:active {
      opacity: 0.8;
    }
  }

  .back {
    background-color: #f8f7fa;
    color: #0d0919;
  }

  .findDetail {
    background-color: #8749f5;
    color: #fff;
  }
}
.back {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative; // 确保 back 元素在 backGround 上方
  z-index: 2; // 确保 back 元素在 backGround 上方
  padding: 0 30rpx;
  box-sizing: border-box;

  .left_icon_back {
    width: 36rpx;
    height: 36rpx;
    display: block;
  }

  .title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    height: 100%;
    font-size: 34rpx;
    color: #0d0919;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
