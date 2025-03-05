<template>
  <div class="page">
    <view class="successIcon">
      <image class="img" src="@/assets/images/paySuccess.svg" v-if="Number(status) === 1" mode="widthFix" />
      <image class="img" src="@/assets/images/payfail.svg" mode="widthFix" v-else />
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
        : 'pages/my/order-details/index'
  uni.navigateTo({
    url,
  })
}
onLoad((options: any) => {
  activityType.value = options.activityType
  console.log(options)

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
  margin-top: 288rpx;
  width: 160rpx;
  // background-color: #8a8585;

  .img {
    width: 100%;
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
</style>
