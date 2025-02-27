<template>
  <navigationBar :background="'#ffffff'">
    <view class="index-header flex items-center justify-between">
      <view class="index-position flex items-center" style="gap: 12rpx">
        <view @click="onClickCity">{{ commonData?.cityName || '' }}</view>
        <image :src="SelectIcon" mode="aspectFit" style="width: 24rpx; height: 10rpx"></image>
      </view>
      <view class="index-search flex items-center">
        <image :src="SearchIcon" mode="widthFix" style="width: 36rpx"></image>
        <view class="index-search-input">
          <input
            type="text"
            placeholder="搜索活动"
            placeholder-style="color: #999999"
            placeholder-class="index-search-placeholder"
            confirm-type="search"
            @input="onKeyInput"
          />
        </view>
      </view>
    </view>
  </navigationBar>
  <view class="home-view">
    <view class="index-banner" style="height: 320rpx; background: white; margin-bottom: 40rpx">
      <swiper style="height: 100%">
        <swiper-item v-for="item in bannerList" :key="item.activityId">
          <image
            v-if="item.activityCoverPictureUrl"
            :src="item.activityCoverPictureUrl"
            mode="scaleToFill"
            style="width: 100%; height: 100%"
          />
          <image v-else src="@/assets/images/lack.svg" mode="aspectFill" style="width: 100%; height: 100%" />
        </swiper-item>
      </swiper>
    </view>

    <view class="list">
      <view class="flex justify-between" style="height: 50rpx; line-height: 50rpx; margin-bottom: 20rpx">
        <view style="font-size: 18px; font-weight: bold">热门活动</view>
        <view class="flex items-center gap-8" v-if="listMode === 'list'" @click="listMode = ''">
          <view style="font-size: 12px">展开</view>
          <image :src="BlockIcon" mode="aspectFit" style="width: 28rpx; height: 28rpx"></image>
        </view>
        <view class="flex items-center gap-8" v-else @click="listMode = 'list'">
          <view style="font-size: 12px">收起</view>
          <image :src="ListIcon" mode="aspectFit" style="width: 28rpx; height: 28rpx"></image>
        </view>
      </view>
      <view :class="[listMode !== 'list' && 'flex flex-wrap gap-22']">
        <template v-for="item in recordItems" :key="item.activityId">
          <view
            class="list-group flex items-center gap-8"
            v-if="listMode === 'list'"
            @click="onClick(item.activityTypeCode, item.activityId)"
          >
            <view
              class="group-left"
              style="width: 248rpx; height: 160rpx; background: rgb(241, 239, 246); overflow: hidden"
            >
              <image
                :src="item.activityCoverPictureUrl ? item.activityCoverPictureUrl : hotquesheng"
                mode="scaleToFill"
                style="width: 100%; height: 100%"
              ></image>
            </view>
            <view class="flex-1" style="padding: 8rpx">
              <view class="title">{{ item.activityTitle }}</view>
              <view class="tag-group flex flex-wrap gap-8">
                <view class="tag-li" v-for="(s, v) in item.activityTags" :key="v">{{ s }}</view>
              </view>
              <view class="flex justify-between">
                <view class="flex items-center gap-8">
                  <view class="price" style="color: #8b6ef9; font-size: 18px; font-weight: bold">{{
                    item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.activityPrice : ''
                  }}</view>
                  <view style="text-decoration: line-through; color: #5c5869; font-size: 10px">{{
                    item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.originalPrice : ''
                  }}</view>
                </view>

                <view class="address" style="font-size: 10px; text-align: right; color: #5c5869; font-weight: 400">
                  <view>{{ item.distance }}</view>
                  <view>{{ item.storeName }}</view>
                </view>
              </view>
            </view>
          </view>
          <view
            v-else
            class="list-group"
            style="width: 344rpx; border-radius: 8px"
            @click="onClick(item.activityTypeCode, item.activityId)"
          >
            <view
              class="group-left"
              style="width: 100%; height: 252rpx; background: rgb(241, 239, 246); overflow: hidden; position: relative"
            >
              <image :src="item.activityCoverPictureUrl" mode="scaleToFill" style="width: 100%; height: 100%"></image>
              <view
                class="address flex items-center"
                style="
                  position: absolute;
                  bottom: 0;
                  left: 0;
                  padding-left: 20rpx;
                  gap: 12rpx;
                  width: 100%;
                  height: 44rpx;
                  font-size: 10px;
                  text-align: right;
                  color: white;
                  font-weight: 400;
                  background: rgba(65, 36, 66, 0.5);
                "
              >
                <view>{{ item.distance }}</view>
                <view>{{ item.storeName }}</view>
              </view>
            </view>
            <view class="flex-1" style="padding: 8rpx">
              <view class="title" style="font-weight: 400">{{ item.activityTitle }}</view>
              <view class="tag-group flex flex-wrap gap-8">
                <view class="tag-li" v-for="(s, v) in item.activityTags" :key="v">{{ s }}</view>
              </view>
              <view class="flex justify-between">
                <view class="flex items-center gap-8">
                  <view class="price" style="color: #8b6ef9; font-size: 18px; font-weight: bold"
                    >￥{{ item.originalPrice }}</view
                  >
                  <view style="text-decoration: line-through; color: #5c5869; font-size: 10px"
                    >￥{{ item.originalPrice }}
                  </view>
                </view>
              </view>
            </view>
          </view>
        </template>
      </view>

      <view style="text-align: center; padding: 8px" v-if="finished">已加载全部内容</view>
    </view>
  </view>
  <getPhone></getPhone>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline, onUnload } from '@dcloudio/uni-app'
import { useCommonStore } from '@/stores'
import { refreshPageHooks } from '@/core/hooks/refresh-list'
import hotquesheng from '@/assets/images/hotquesheng.svg'
import { apiActivityRecords, getActivityPopularRecords } from '@/api/activity'

import { useCustomLocation } from '@/core/hooks/common'

import SearchIcon from '@/assets/images/search.svg'
import SelectIcon from '@/assets/images/select.svg'
import BlockIcon from '@/assets/images/block.svg'
import ListIcon from '@/assets/images/list.svg'
import { reactive } from 'vue'

const listMode = ref('list')
const bannerList = ref<any[]>([])
const watchFlag = ref(false) //监听城市变化的开关，初始化之后再开始监听

const { getHomeCityPoint } = useCustomLocation()

const { commonData } = useCommonStore()

const onClickCity = () => {
  uni.navigateTo({
    url: '/pages/index/city-select',
  })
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

const initParams: any = reactive({
  pageIndex: 1,
  pageSize: 10,
  keyword: '',
  isAll: process.env.NODE_ENV === 'development',
})
const Fixedparameters = reactive({
  lng: commonData.lng,
  lat: commonData.lat,
  cityId: commonData.cityId,
})
const { recordItems, requestList, finished, resetFilter } = refreshPageHooks(
  apiActivityRecords,
  initParams,
  Fixedparameters,
)

const onKeyInput = (e: any) => {
  initParams.keyword = e.detail.value
  resetFilter()
}
const init = async () => {
  const city = await getHomeCityPoint() //会触发watch
  getBanner(city.cityId)
  watchFlag.value = true
  requestList()
}

const getBanner = async (cityId: string) => {
  if (!cityId) return
  const { data, code } = await getActivityPopularRecords({
    cityId,
    isAll: process.env.NODE_ENV === 'development',
  })

  if (code === 2000) {
    const { items } = data
    console.log(items, 'items')
    bannerList.value = items
  }
}
watch(
  commonData,
  (val) => {
    console.log('index-watch-commonData', val)
    Object.assign(Fixedparameters, {
      lng: val.lng,
      lat: val.lat,
      cityId: val.cityId,
    })
    if (watchFlag.value) {
      getBanner(val.cityId)
      if (val.cityId) {
        resetFilter()
      }
    }
  },
  {
    immediate: false,
  },
)

const shareData = reactive({
  title: '',
  path: '/pages/index/index',
  imageUrl: '',
})

onShareAppMessage((res: any) => {
  // if (res.from === 'button') {
  // }
  return {
    title: shareData.title,
    path: shareData.path,
    imageUrl: shareData.imageUrl,
  }
})
onShareTimeline(() => {
  return {
    title: shareData.title,
    query: ``,
    imageUrl: shareData.imageUrl || '',
  }
})

onLoad(async () => {
  uni.$on('updateHome', async function (data) {
    if (data.update) {
      requestList()
    }
  })
  if (!commonData.cityId) {
    init()
  } else {
    requestList()
  }
})

onUnload(() => {
  uni.$off('updateHome')
})
</script>

<style lang="scss">
.list-group {
  min-height: 216rpx;
  background: white;
  padding: 28rpx 16rpx 20rpx;
  margin-bottom: 16rpx;
}

.index-header {
  height: 80rpx;
  padding-left: 20rpx;
}

.index-search {
  width: 380rpx;
  height: 64rpx;
  margin: 0 0 0 20rpx;
  padding: 0 8rpx 0 24rpx;
  line-height: 64rpx;
  flex: 1;
  border: 1px solid #8b6ef9;
  border-radius: 30px;
  font-size: 14px;

  .index-search-input {
    margin-left: 8px;
  }
}

.home-view {
  padding: 20rpx 20rpx 0;
  font-size: 14px;
  color: #13111a;

  .tag-group {
    margin: 22rpx 0 24rpx;
  }

  .tag-li {
    display: flex;
    align-items: center;
    height: 36rpx;
    padding: 0 15rpx;
    text-align: center;
    border: 1px solid #b09cfa;
    border-radius: 9px;
    color: #b09cfa;
    font-weight: 400;
    font-size: 10px;
  }

  .gap-22 {
    gap: 22rpx;
  }
}
</style>
