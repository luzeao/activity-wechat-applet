<template>
  <view class="store-container">
    <view class="top-container">
      <view class="top-container-title">共有三家门店，看看哪家离你更近</view>
      <view class="view-all-store">查看全部门店 ></view>
    </view>
    <view class="bottom-container"> </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'

defineProps<{
  activityId: string
}>()
// 当前经纬度
const currentLocation = reactive<any>({
  latitude: 33.97113, // 纬度
  longitude: 114.0406, // 经度
})
// 门店信息数据
const storeInfo = ref<any>({
  name: '门店名称',
  phone: '门店电话',
  icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  tags: ['标签1', '标签2', '标签3'],
  address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
  storeName: '安徽省淮北市濉溪县恒大名都店',
  distance: '1.2km',
})

onMounted(() => {
  // 获取当前经纬度
  uni.getLocation({
    type: 'wgs84',
    success: (res) => {
      currentLocation.latitude = res.latitude
      currentLocation.longitude = res.longitude
    },
  })
})
</script>

<style lang="scss" scoped>
.store-container {
  width: 710rpx;
  padding: 20rpx;
  margin-bottom: 40rpx;
}
.top-container {
  width: 100%;
  height: 82rpx;
  background: rgba(255, 88, 88, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 16rpx 16rpx 0rpx 0rpx;
  padding: 0 20rpx;
  .top-container-title {
    font-weight: normal;
    font-size: 24rpx;
    color: #ff5858;
  }
  .view-all-store {
    font-weight: bold;
    font-size: 28rpx;
    color: #ff5858;
  }
}
.bottom-container {
  width: 100%;
  height: 200rpx;
  background: #fff;
  border-radius: 0rpx 0rpx 16rpx 16rpx;
}
</style>
