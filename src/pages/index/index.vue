<template>
  <page-meta :page-style="'overflow:' + (pageOverflowState ? 'hidden' : 'visible')"></page-meta>
  <view class="home-view index">
    <view class="index-header flex items-center justify-between">
      <view class="index-position flex">
        <view @click="onClickCity">{{ commonData?.cityName || '' }}</view>
      </view>
      <view class="index-search flex items-center">
        <uni-icons type="search" size="20"></uni-icons>
        <view class="index-search-input">
          <input
            type="text"
            placeholder="搜索活动"
            placeholder-style="color: #999999"
            placeholder-class="index-search-placeholder"
            confirm-type="search"
          />
        </view>
      </view>

      <uni-icons type="list" size="30"></uni-icons>
    </view>

    <view class="index-banner" style="height: 400rpx; background: #4caf502e; margin-bottom: 16rpx"></view>

    <view class="list">
      <view
        class="list-group flex gap-8"
        v-for="item in recordItems"
        :key="item.activityId"
        @click="onClick(item.activityTypeCode, item.activityId)"
      >
        <view class="group-left" style="width: 150px; height: 100%; background: #ccc; overflow: hidden">
          <image :src="item.activityCoverPictureUrl" mode="scaleToFill" style="width: 100%; height: 100%"></image>
        </view>
        <view class="flex-1" style="padding: 8rpx">
          <view class="title">{{ item.title }}</view>
          <view class="tag-group flex gap-8">
            <view class="tag-li" v-for="(s, v) in item.activityTags" :key="v">标签一</view>
          </view>
          <view class="flex justify-between">
            <view class="address">
              {{ item.storeName }}
              <view>5km</view>
            </view>
            <view class="price">{{ item.originalPrice }}元</view>
          </view>
        </view>
      </view>
      <view style="text-align: center; padding: 8px" v-if="finished">已加载全部内容</view>
    </view>
  </view>
  <citySelect ref="citySelectRef" v-model:visible="pageOverflowState" @reset="reset" />
  <getPhone></getPhone>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useCommonStore } from '@/stores'
import { refreshPageHooks } from '@/core/hooks/refresh-list'
import { apiActivityRecords } from '@/api/activity'

import { useCustomLocation } from '@/core/hooks/common'

import citySelect from './city-select.vue'

const citySelectRef = ref()

const { getHomeCityPoint } = useCustomLocation()

// popup弹窗的问题
const pageOverflowState = ref(false)

const { commonData } = useCommonStore()

const onClickCity = () => {
  citySelectRef.value?.show('top')
}
const onClick = (type: number, activityId: string) => {
  console.log(type, activityId, 'activityId')

  switch (type) {
    case 1:
      // 拼团
      uni.navigateTo({ url: `/pages/activity/group/index?activityId=${activityId}` })
      break
    case 2:
      // 报名
      uni.navigateTo({ url: `/pages/activity/enroll/index?activityId=${activityId}` })
      break
    case 3:
      // 抽奖
      uni.navigateTo({
        url: `/pages/activity/prize/index?activityId=${activityId}`,
      })
      break
    case 4:
      // 投票
      uni.navigateTo({ url: `/pages/activity/vote/index?activityId=${activityId}` })
      break
    default:
      // uni.navigateTo({ url: `/pages/activity/group/index?activityId=${activityId}` })
      break
  }
}

const initParams: any = {
  pageIndex: 1,
  pageSize: 10,
}
const { recordItems, requestList, filterParams, finished, resetFilter } = refreshPageHooks(
  apiActivityRecords,
  initParams,
)

// 重新选择城市后
const reset = async () => {
  initParams.cityId = commonData.cityId
  initParams.lat = commonData.lat
  initParams.lng = commonData.lng
  await nextTick()
  resetFilter()
}

onLoad(async () => {
  try {
    const { lng, lat, cityId = 330100 } = await getHomeCityPoint()
    filterParams.lng = lng
    filterParams.lat = lat
    filterParams.cityId = cityId
    requestList()
  } catch (e) {
    console.log(e)
  }
})
</script>

<style lang="scss">
.list-group {
  height: 200rpx;
  background: #f1f1f1;
  margin-bottom: 16rpx;
}

.index {
  .index-header {
    height: 80rpx;
    padding: 0 8px;
  }
  .index-search {
    margin: 0 8px 0 16px;
    padding: 4px;
    height: 35px;
    line-height: 35px;
    flex: 1;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 14px;

    .index-search-input {
      margin-left: 8px;
    }
  }
}
</style>
