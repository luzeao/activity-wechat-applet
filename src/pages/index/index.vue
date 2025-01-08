<template>
  <navigationBar :background="'linear-gradient( 180deg, rgba(28,162,255,0.6) 0%, rgba(255,255,255,0.5) 100%);'">
  </navigationBar>
  <view class="home-view index">
    <view class="index-header">
      <view class="index-position">
        <image class="index-position-icon" src="@/static/index/icon_position.png" mode="widthFix"></image
        >{{
          commonStore.commonData?.cityName && commonStore.commonData?.cityName
            ? `${commonStore.commonData?.cityName}-${commonStore.commonData?.cityName}`
            : ``
        }}
      </view>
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
  <getPhone></getPhone>
</template>

<script setup lang="ts">
import { apiHomeCityPoint } from '@/api/activity'
import { reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getLocation } from '@/core/hooks/common'
import { useCommonStore } from '@/stores'
import { refreshPageHooks } from '@/core/hooks/refresh-list'
import { apiActivityRecords } from '@/api/activity'
const commonStore = useCommonStore()
const queryData = reactive({
  activityType: '', // 活动类型
  agencyId: '', // 商家机构编号
  cityId: 0, // 城市编号
  industryCategoryId: 0, // 行业类目编号
  lat: 0, // 客户地理位置纬度
  lng: 0, // 客户地理位置经度
  pageIndex: 1, // 分页参数-页码
  pageSize: 10, // 分页参数-每页显示记录数量
})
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

// 根据坐标获取所属城市信息
const getHomeCityPoint = async () => {
  try {
    const res = await apiHomeCityPoint<Record<string, any>>({
      lat: commonStore.commonData?.lat,
      lng: commonStore.commonData?.lng,
    })
    const { data, code } = res
    if (code == 2000) {
      commonStore.setCommonData(data, [
        'cityId',
        'cityName',
        'districtId',
        'districtName',
        'provinceId',
        'provinceName',
        'streetName',
      ])
      queryData.cityId = data?.cityId || 330100
      // await getHomeIndustryItems(data?.cityId)
    }
  } catch (e) {
    console.log(e)
  }
}
onLoad(async () => {
  try {
    await getLocation()
    queryData.lat = commonStore.commonData?.lat || 0
    queryData.lng = commonStore.commonData?.lng || 0
    await getHomeCityPoint()
  } catch (e) {
    console.log(e)
  }
})

const initParams = {
  pageIndex: 1,
  pageSize: 10,
}
const { recordItems, requestList, finished } = refreshPageHooks(apiActivityRecords, initParams)
requestList()
</script>

<style lang="scss">
.list-group {
  height: 200rpx;
  background: #f1f1f1;
  margin-bottom: 16rpx;
}

.index {
  overflow: hidden;

  &-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 30rpx;
    margin-bottom: 40rpx;
  }

  &-position {
    display: flex;
    align-items: center;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 600;
    font-size: 32rpx;
    color: #222222;
    line-height: 36rpx;

    &-icon {
      width: 36rpx;
      height: 36rpx;
      margin-right: 10rpx;
    }
  }
}
</style>
