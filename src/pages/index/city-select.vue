<template>
  <view class="dialog-view" @click.stop.prevent>
    <view class="index-header flex items-center justify-between">
      <view class="index-position flex items-center" style="gap: 12rpx">
        <view class="labelText">{{ currencyCity.cityName || '请选择城市' }}</view>
        <image :src="SelectIcon" mode="widthFix" class="selectIcon"></image>
      </view>
      <view class="index-search flex items-center">
        <image :src="SearchIcon" mode="aspectFit" class="searchIcon"></image>
        <view class="index-search-input">
          <input
            type="text"
            placeholder="搜索城市"
            v-model="searchKey"
            placeholder-style="color: #c7c2ca"
            placeholder-class="index-search-placeholder"
            class="input"
            confirm-type="search"
            @input="onKeyInput"
          />
        </view>
      </view>
    </view>

    <view class="search-result" v-if="searchKey !== ''">
      <template v-if="searchCitys.length">
        <view
          class="search-result-li"
          v-for="item in searchCitys"
          :key="item.keyId"
          @click="onClick({ cityId: item.keyId, cityName: item.value })"
        >
          <text v-for="i in item.value.split('')" :class="[{ theme: searchKey.includes(i) }]" :key="i">
            {{ i }}
          </text>
        </view>
      </template>
      <template v-else>
        <image src="@/assets/images/searchEmpty.svg" mode="widthFix" class="empty"></image>
        <view class="emptyText">搜索失败</view>
      </template>
    </view>

    <view v-else>
      <view class="refresh-pos">
        <view class="refreshTitle"> 定位 </view>
        <view class="refreshContent flex justify-between">
          <view class="left flex items-center" @click="positionToHome">
            <image :src="PosIcon" mode="widthFix" class="posIcon" />
            <view class="cityName" :class="`type${positonState}`">
              {{
                positonState === 0
                  ? '当前无定位'
                  : positonState === 1
                    ? '定位中...'
                    : positonState === 2
                      ? '定位失败'
                      : currencyCity.cityName
              }}
            </view>
          </view>
          <view class="right" @click="getCityDebounced">重新定位</view>
        </view>
      </view>

      <view class="hot-city city-group">
        <view class="city-group-title">热门城市</view>
        <view class="city-group-ul flex flex-wrap">
          <view
            class="city-group-li"
            v-for="item in hotCity"
            :key="item.cityId"
            @click="onClick({ cityId: item.keyId, cityName: item.value })"
          >
            {{ item.value }}
          </view>
        </view>
      </view>

      <view class="city-content">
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
      <uni-popup ref="positionFail" type="bottom">
        <view class="positionFail">
          <view class="content">
            <view class="postionHeader">
              <view class="positionFail-title">定位失败</view>
              <view class="positionFail-content">网络连接异常，无法获取位置，请检查网络后重试</view>
            </view>
            <view class="setting">
              <view class="positionFail-btn" @click="positionFail.close()">取消</view>
              <view class="positionFail-btn confirm" @click="positionFail.close()">确定</view>
            </view>
          </view>
        </view>
      </uni-popup>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useLocationStore } from '@/stores'

import { onLoad } from '@dcloudio/uni-app'
import { getSelectOptionsHandle, getPopularCity } from '@/api/common'
import { useCustomLocation } from '@/core/hooks/common'

import SearchIcon from '@/assets/images/search.svg'
import SelectIcon from '@/assets/images/select.svg'
import PosIcon from '@/assets/images/pos.svg'
import { apiHomeCityPoint } from '@/api/activity'
const { setCityInfo, getLocation } = useLocationStore()
const positionFail = ref<any>(null)
type positionState = 0 | 1 | 2 | 3 // 定位状态
const positonState = ref<positionState>(1) //定位状态

const currencyCity = ref<any>({
  cityName: '',
  cityId: 0,
})
const searchKey = ref('')

const popupRef = ref<any>()

const { getHomeCityPoint } = useCustomLocation()

const hotCity = ref()
const citys = ref()
const searchCitys = ref<any>([])

//获取当前城市
const getCity = async () => {
  // const location = {
  //   lat: 0,
  //   lng: 0,
  // }
  // uni.getLocation({
  //   type: 'wgs84',
  //   success: (res) => {
  //     location.lat = res.latitude
  //     location.lng = res.longitude
  //     console.log(res);

  //   },
  //   fail: (err) => {
  //     console.log(err);

  //   }
  // })
  const res = await getHomeCityPoint()
  return res
}
const debounce = (func: Function, wait: number) => {
  let timeout: any
  return function (this: any, ...args: any[]) {
    const context = this
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func.apply(context, args), wait)
  }
}

const resetPos = async () => {
  const city = await getCity()

  if (city) {
    currencyCity.value = city
    positonState.value = 1
    setTimeout(() => {
      positonState.value = 3
    }, 1500)
  } else {
    positonState.value = 2
    positionFail.value.open()
  }
  setCityInfo(currencyCity.value.cityId, currencyCity.value.cityName)
}

const getCityDebounced = debounce(resetPos, 500)
const positionToHome = () => {
  if (positonState.value === 3) {
    setCityInfo(currencyCity.value.cityId, currencyCity.value.cityName)
    uni.navigateBack()
    // uni.navigateBack({
    //   success: () => {
    //     uni.$emit('updateHome', {
    //       update: true,
    //       cityId: currencyCity.value.cityId,
    //       cityName: currencyCity.value.cityName,
    //     })
    //     uni.$emit('update', {
    //       update: true,
    //       cityId: currencyCity.value.cityId,
    //       cityName: currencyCity.value.cityName,
    //     })
    //   },
    // })
  }
}
const init = async () => {
  const { cityName } = await getLocation()
  currencyCity.value.cityName = cityName
  if (currencyCity.value.cityName !== '') {
    setTimeout(() => {
      positonState.value = 3
    }, 1500)
  } else {
    setTimeout(() => {
      positonState.value = 2
      positionFail.value.open()
    }, 1500)
  }
  getCitys()
  getPopularCitys()
}

const getCitys = async () => {
  const { data }: any = await getSelectOptionsHandle({
    selectorType: 2,
  })
  citys.value = data.items
}
const getPopularCitys = async () => {
  const { data }: any = await getSelectOptionsHandle({
    selectorType: 1,
  })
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
  setCityInfo(item.cityId, item.cityName)
  uni.navigateBack()
  // uni.navigateBack({
  //   success: () => {
  //     uni.$emit('updateHome', { update: true, cityId: item.cityId, cityName: item.cityName })
  //     uni.$emit('update', { update: true, cityId: item.cityId, cityName: item.cityName })
  //   },
  // })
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
  padding: 0 30rpx;
  background: white;
}

.search-result {
  padding-bottom: 16rpx;
  height: calc(100vh - 120rpx);
  background-color: #fff;
  overflow-y: scroll;

  .empty {
    display: block;
    width: 400rpx;
    margin: auto;
    margin-top: 260rpx;
  }

  .emptyText {
    text-align: center;
    padding-top: 46rpx;
    color: #0d0919;
    font-size: 28rpx;
  }

  .search-result-li {
    height: 100rpx;
    border-bottom: 2rpx solid #eeecf3;
    display: flex;
    align-items: center;
    padding: 0 24rpx;
    font-size: 28rpx;

    .theme {
      color: #8041e6;
    }
  }
}

.hot-city {
  // border-top: 1px solid #f6f3ff;
}

.refresh-pos {
  padding-top: 8rpx;
  // padding-bottom: 40rpx;

  .refreshContent {
    min-width: 334rpx;
  }

  .refreshTitle {
    padding-bottom: 8rpx;
    line-height: 1.42;
    color: #0d0919;
    font-size: 28rpx;
    font-weight: bold;
    font-family:
      PingFangSC,
      PingFang SC;
  }

  .left {
    color: #adaab9;
    padding: 16rpx 20rpx;
    background-color: #f8f7fa;
    display: flex;
    align-items: center;
    gap: 12rpx;
    min-width: 334rpx;
    border-radius: 8rpx;

    .posIcon {
      width: 32rpx;
    }

    .cityName {
      color: #c7c2ca;
      font-size: 24rpx;
      font-weight: 400;
      line-height: 1;
      font-family:
        PingFangSC,
        PingFang SC;

      &.type1 {
        color: #0d0919;
      }

      &.type2 {
        color: #e65757;
      }

      &.type3 {
        color: #0d0919;
      }
    }
  }

  .right {
    color: #8b6ef9;
    font-family:
      PingFangSC,
      PingFang SC;
    font-size: 28rpx;
    display: flex;
    align-items: center;
    width: fit-content;
  }
}

.city-group {
  padding-top: 40rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;

  .city-group-title {
    font-size: 28rpx;
    color: #0d0919;
  }

  .city-group-ul {
    display: flex;
    flex-wrap: wrap;
    gap: 20rpx;
  }

  .city-group-li {
    height: 46rpx;
    min-width: calc((100% - 60rpx) / 4);
    background: #f8f7fa;
    border-radius: 8rpx;
    color: #4d4b53;
    font-size: 22rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.index-header {
  display: flex;
  justify-content: space-between;
  gap: 20rpx;
  padding: 24rpx 30rpx;

  .labelText {
    color: #13111a;
    max-width: 140rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 28rpx;
  }

  .selectIcon {
    width: 14rpx;
    margin-left: 8rpx;
  }
}

.index-search {
  width: 502rpx;
  height: 72rpx;
  padding: 18rpx 24rpx;
  box-sizing: border-box;
  line-height: 64rpx;
  background-color: #f8f7fa;
  border-radius: 40rpx;
  font-size: 24rpx;

  .searchIcon {
    width: 36rpx;
    height: 36rpx;
  }

  .index-search-input {
    .input {
      font-size: 24rpx;
    }

    margin-left: 8rpx;
  }
}

.positionFail {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;

  .content {
    background-color: #fff;
    width: 640rpx;
    height: 416rpx;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .postionHeader {
      padding: 64rpx 48rpx;

      .positionFail-title {
        color: #0d0919;
        text-align: center;
        font-size: 34rpx;
        font-weight: 500;
      }

      .positionFail-content {
        color: #4d4b53;
        font-size: 28rpx;
        padding-top: 48rpx;
      }
    }
  }

  .setting {
    border-top: 2rpx solid #edebf2;
    display: flex;

    .positionFail-btn {
      width: 50%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgb(128, 65, 230);
      font-size: 34rpx;
      height: 112rpx;

      &:nth-child(1) {
        border-right: 2rpx solid #edebf2;
        color: #0d0919;
      }
    }
  }
}
</style>
