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
      <!-- <view @click="openOtherProgram" class="index-shop">
        <image class="index-shop-icon" src="@/static/index/icon_shop.png" mode="widthFix"></image>申请入驻商家</view
      > -->
    </view>

    <view class="index-banner" style="height: 400rpx; background: #4caf502e; margin-bottom: 16rpx"></view>

    <view class="list">
      <view class="list-group flex gap-8" v-for="(item, key) in list" :key="key" @click="onClick(item.type)">
        <view class="group-left" style="width: 150px; height: 100%; background: #ccc"></view>
        <view class="flex-1" style="padding: 8rpx">
          <view class="title">{{ item.title }}</view>
          <view class="tag-group flex gap-8">
            <view class="tag-li" v-for="(s, v) in item.taglist" :key="v">标签一</view>
          </view>
          <view class="flex justify-between">
            <view class="address">
              恒大名都店
              <view>5km</view>
            </view>
            <view class="price">29.90元</view>
          </view>
        </view>
      </view>
    </view>
  </view>
  <tabber></tabber>
  <getPhone></getPhone>
</template>

<script setup lang="ts">
import { apiHomeCityPoint } from '@/api/activity'
import { reactive, ref } from 'vue'
import { onHide, onLoad, onPageScroll, onShow, onPullDownRefresh } from '@dcloudio/uni-app'
import { getLocation } from '@/core/hooks/common'
import { useCommonStore } from '@/stores'
// import refreshHooks from '@/core/hooks/refresh'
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

const list = [
  {
    title: '拼团活动',
    type: '1',
    taglist: [{}, {}, {}],
  },
  {
    title: '报名活动',
    type: '2',
    taglist: [{}, {}, {}],
  },
  {
    title: '抽奖活动',
    type: '3',
    taglist: [{}, {}, {}],
  },
  {
    title: '投票活动',
    type: '4',
    taglist: [{}, {}, {}],
  },
]

const onClick = (type: string) => {
  console.log('onClick', type)

  switch (type) {
    case '1':
      uni.navigateTo({ url: `/pages/activity/group/index` })
      break
    case '2':
      uni.navigateTo({ url: `/pages/activity/enroll/index` })
      break
    case '3':
      uni.navigateTo({ url: `/pages/activity/prize/index` })
      break
    case '4':
      uni.navigateTo({ url: `/pages/activity/vote/index` })
      break
    default:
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

onPullDownRefresh(() => {
  console.log('onPullDownRefresh')
})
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
