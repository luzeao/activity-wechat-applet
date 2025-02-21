<template>
  <view class="dialog-view" @click.stop.prevent>
    <view class="index-header flex items-center justify-between">
      <view class="index-position flex items-center" style="gap: 12rpx">
        <view>{{ commonData?.cityName || '' }}</view>
        <image :src="SelectIcon" mode="aspectFit" style="width: 24rpx; height: 10rpx"></image>
      </view>
      <view class="index-search flex items-center">
        <image :src="SearchIcon" mode="aspectFit" style="width: 42rpx; height: 42rpx"></image>
        <view class="index-search-input">
          <input
            type="text"
            placeholder="搜索城市"
            placeholder-style="color: #999999"
            placeholder-class="index-search-placeholder"
            confirm-type="search"
            @input="onKeyInput"
          />
        </view>
      </view>
    </view>

    <view class="search-result" v-show="searchCitys.length">
      <view
        class="search-result-li"
        v-for="item in searchCitys"
        :key="item.keyId"
        @click="onClick({ cityId: item.keyId, cityName: item.value })"
      >
        {{ item.value }}
      </view>
    </view>

    <view v-show="!searchCitys.length">
      <view class="refresh-pos flex justify-between">
        <view class="left flex items-center">
          <view>当前定位：</view>
          <view class="flex items-center">
            <view style="font-weight: 400">{{ commonData?.cityName || '' }}</view>
            <image :src="PosIcon" mode="aspectFit" style="width: 24rpx; height: 24rpx" />
          </view>
        </view>
        <view class="right" @click="resetPos">重新定位</view>
      </view>

      <view class="hot-city city-group">
        <view class="city-group-title">热门城市</view>
        <view class="city-group-ul flex flex-wrap">
          <view class="city-group-li" v-for="item in hotCity" :key="item.cityId" @click="onClick(item)">
            {{ item.cityName }}
          </view>
        </view>
      </view>

      <view class="city-content" style="margin-top: 12rpx; background: white">
        <view class="city-group" v-for="item in citys" :key="item.keyId">
          <view class="city-group-title">{{ item.value }}</view>
          <view class="city-group-ul flex flex-wrap">
            <view
              class="city-group-li"
              v-for="city in item.children"
              :key="city.keyId"
              @click="onClick({ cityId: city.keyId, cityName: city.value })"
            >
              {{ city.value }}
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useCommonStore } from '@/stores'
import { onLoad } from '@dcloudio/uni-app'
import { getChinaCity, getPopularCity } from '@/api/common'
import { useCustomLocation } from '@/core/hooks/common'

import SearchIcon from '@/assets/images/search.svg'
import SelectIcon from '@/assets/images/select.svg'
import PosIcon from '@/assets/images/pos.svg'

const popupRef = ref<any>()
const { commonData, setCommonData } = useCommonStore()

console.log('commonStore', commonData)

const { getHomeCityPoint } = useCustomLocation()

const hotCity = ref()
const citys = ref()
const searchCitys = ref<any>([])
const resetPos = async () => {
  await getHomeCityPoint()

  uni.navigateBack({
    success: () => {
      uni.$emit('updateHome', { update: true })
    },
  })
}
const init = async () => {
  getCitys()
  getPopularCitys()
}

const getCitys = async () => {
  const { data } = await getChinaCity()
  citys.value = data.items
}
const getPopularCitys = async () => {
  const { data } = await getPopularCity()
  hotCity.value = data.items
}

const onKeyInput = (e: any) => {
  searchCity(e.detail.value)
}

interface City {
  value: string
  // 其他属性
}

interface CityGroup {
  children: City[]
  // 其他属性
}
const searchCity = (name: string) => {
  if (!name) {
    searchCitys.value = []
    return
  }
  // 模糊搜索citys中children数组里符合的数据
  const filteredCities: City[] = []
  for (const item of citys.value as CityGroup[]) {
    filteredCities.push(...item.children.filter((city: City) => city.value.includes(name)))
  }
  searchCitys.value = filteredCities
}

const onClick = (item: any) => {
  setCommonData(item, ['cityId', 'cityName'])

  uni.navigateBack({
    success: () => {
      uni.$emit('updateHome', { update: true })
    },
  })
}

onLoad(() => {
  init()
})

defineExpose({
  show: (type: string) => {
    popupRef.value?.open(type)
  },
  close: () => {
    popupRef.value?.close()
  },
})
</script>

<style lang="scss" scoped>
.dialog-view {
  font-size: 14px;
  overflow: auto;
  color: #adaab9;
}

.index-header,
.search-result,
.refresh-pos,
.hot-city,
.city-content {
  padding: 0 20rpx;
  background: white;
}

.search-result {
  padding-bottom: 16rpx;
  .search-result-li {
    height: 60rpx;
    line-height: 60rpx;
    border-bottom: 1px solid #ccc;
  }
}
.hot-city {
  border-top: 1px solid #f6f3ff;
}
.refresh-pos {
  padding-top: 36rpx;
  padding-bottom: 36rpx;
  .left {
    color: #adaab9;
  }
  .right {
    color: #8b6ef9;
  }
}
.city-group {
  padding-top: 20rpx;
  padding-bottom: 20rpx;
  .city-group-title {
    padding-bottom: 8px;
    font-size: 14px;
    color: #adaab9;
  }
  .city-group-ul {
    gap: 8px;
  }
  .city-group-li {
    min-height: 40rpx;
    background: #f6f5fb;
    border-radius: 15px;
    padding: 16rpx 20rpx;
    color: #adaab9;
    font-size: 12px;
  }
}

.index-header {
  height: 80rpx;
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
</style>
