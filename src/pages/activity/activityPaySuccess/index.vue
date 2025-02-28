<template>
  <div>
    <view class="successIcon">
      <image class="img" src="" mode="widthFix" />
    </view>
    <view class="payStatus"> 支付成功 </view>
    <view class="actions">
      <view class="back btn" @click="back"> 留在活动页 </view>
      <view class="findDetail btn" @click="toDetail"> 查看{{ Number(type) === 1 ? '拼团' : '报名' }}记录 </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
const type = ref('')

const back = () => {
  uni.navigateBack({
    delta: 2,
  })
}

const toDetail = () => {
  const url = Number(type) === 1 ? '/pages/my/group-details/index' : 'pages/my/voting-details/index'
  uni.navigateTo({
    url,
  })
}
onLoad((options: any) => {
  type.value = options.type
})
</script>

<style scoped lang="scss">
.successIcon {
  margin: auto;
  margin-top: 20vh;
  width: 500rpx;
  background-color: #8a8585;

  .img {
    width: 100%;
  }
}

.payStatus {
  font-size: 36rpx;
  color: #000;
  text-align: center;
  padding: 50rpx;
}

.actions {
  margin: auto;
  width: 500rpx;
  display: flex;
  gap: 30rpx;

  .btn {
    flex: 1;
    border-radius: 16rpx;
    font-size: 28rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 80rpx;

    &:active {
      opacity: 0.8;
    }
  }

  .back {
    border: 2rpx solid #ccc;
    background-color: #fff;
    color: #000;
  }

  .findDetail {
    background-color: #8749f5;
    color: #fff;
  }
}
</style>
