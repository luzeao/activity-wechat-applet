<template>
  <view class="store-container">
    <view class="store-image">
      <Limage :src="storeInfo.image"></Limage>
    </view>
    <view class="store-info">
      <view class="store-name">{{ storeInfo.name }}</view>
      <view class="store-address">{{ storeInfo.address }}</view>
    </view>
    <view class="store-phonenumber">
      <view class="store-phonenumber-icon">
        <Limage src="https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg"></Limage>
      </view>
      <view class="store-phonenumber-text">联系Ta</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
defineProps<{
  activityId: string
}>()
// 门店信息数据
const storeInfo = ref({
  showStoreInfo: true,
  name: '门店名称',
  address: '门店地址',
  phone: '门店电话',
  image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
})
</script>

<style lang="scss" scoped>
.store-container {
  width: 710rpx;
  border-radius: 16rpx;
  background-color: #fff;
  padding: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40rpx;
}
.store-image {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  overflow: hidden;
}

.store-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  margin-left: 20rpx;

  .store-name {
    margin-bottom: 20rpx;
  }
}

.store-phonenumber {
  width: 100rpx;
  height: 100rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  .store-phonenumber-icon {
    width: 50rpx;
    height: 50rpx;
  }

  .store-phonenumber-text {
    font-size: 24rpx;
  }
}
</style>
