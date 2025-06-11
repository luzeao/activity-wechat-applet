<template>
  <view class="server-list">
    <view class="server-item" v-for="(item, index) in list" :key="index"> </view>
  </view>
</template>
<script setup lang="ts">
import { getSettledCityServicesAPI } from '@/https/component'
import { SettledCityServiceRecordVo } from '@/https/component/index.d'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { useLocationStore } from '@/stores/index'

const { userLocation } = useLocationStore()

const list = ref<SettledCityServiceRecordVo[]>([])

const getList = async () => {
  const { items } = await getSettledCityServicesAPI({ cityId: userLocation.cityId?.toString() || '' })
  list.value = items
}

onLoad(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.server-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20rpx;
}
.server-item {
  width: 710rpx;
  height: 222rpx;
  background: #ffffff;
  border-radius: 16rpx 16rpx 16rpx 16rpx;
}
</style>
