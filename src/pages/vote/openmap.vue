<template>
  <view class="free-map open-list-content list-content list-content-two">
    <map style="width: 100%; height: 100%" id="map" scale="14" :markers="state.markers" @markertap="markerClick"> </map>
    <view class="map-search">
      <view class="search-inp">
        <search @changeVal="changeValue" inpType="SelectAddress" placeholder="搜索地址" />
      </view>
    </view>

    <uni-popup
      name="tipsPopup"
      class="dialog-box"
      ref="openMapPop"
      :is-mask-click="false"
      :safe-area="true"
      mask-background-color="rgba(255, 255, 255, o.1)"
    >
      <view style="height: 230px; background-color: white">
        <view @click="changePopup" class="popup-close">
          <image src="@/assets/icons/arrow.svg" mode=""></image>
        </view>
        <view style="width: calc(100% - 60rpx); margin-left: 30rpx; margin-top: 30rpx">
          <view class="uni-list-cell-db">
            <uni-data-picker
              style="height: 200px"
              @change="changePicker"
              placeholder="选择类目"
              mode="selector"
              :localdata="state.tabsList"
            >
            </uni-data-picker>
          </view>
        </view>
        <view style="margin-top: 30rpx; width: calc(100% - 60rpx); margin-left: 30rpx; background-color: #f7f7f7">
          <uni-easyinput
            v-model="state.selectInfo.demandContent"
            maxlength="100"
            type="textarea"
            placeholder="请在此输入您的需求"
          />
        </view>
        <view class="group-button">
          <button @click="submit">立即开团</button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { apiHomeIndustryItems, saveDemandClue, getMapIndustryItems } from '@/api/activity'
import { useCommonStore } from '@/stores'
import search from '@/components/search/index.vue'

const commonStore = useCommonStore()
const state = reactive({
  mapInfo: {
    cityId: '',
    lng: '',
    lat: '',
  },
  mapCtx: null,
  activeRecord: {},
  tabsList: [],
  markers: [],
  swiper: {
    current: 1,
  },
  // 搜索
  searchData: [],
  keyword: '',
  selectInfo: {
    industryCategoryId: '',
    demandContent: '',
    map: {},
  },
}) as any
// 开团ref
const openMapPop = ref()

onLoad(() => {
  state.mapCtx = uni.createMapContext('map')
  state.mapInfo = commonStore.commonData
  init()
})

// 初始化
const init = async () => {
  state.mapCtx.moveToLocation({
    longitude: state.mapInfo?.lng,
    latitude: state.mapInfo?.lat,
  })
  const { data } = (await apiHomeIndustryItems({
    cityId: state.mapInfo?.cityId || '',
  })) as any
  state.tabsList =
    data?.items?.map((items: any) => {
      return { ...items, text: items.categoryName, value: items.categoryId }
    }) || []
}

// 搜索状态
const changeValue = (ev: any) => {
  state.selectInfo.map = ev
  state.mapCtx.moveToLocation({
    longitude: ev?.lng,
    latitude: ev?.lat,
  })
  state.markers = [{ ...ev, id: 1, longitude: ev?.lng, latitude: ev?.lat, title: ev.value, width: 36, height: 41 }]
  openMapPop.value?.open('bottom')
}

// 关闭 popup
const changePopup = () => {
  openMapPop.value?.close()
}

// 开团
const submit = async () => {
  const { industryCategoryId, demandContent, map } = state.selectInfo
  const params = {
    industryCategoryId,
    demandContent,
    districtId: map?.districtCode,
    clueAddressLng: map?.lng,
    clueAddressLat: map?.lat,
    clueAddress: map?.address,
  }
  const saveRes = await saveDemandClue(params)
  if (saveRes.code === 2000) {
    uni.showToast({
      title: '开团成功',
    })
    uni.navigateTo({
      url: '/pages/index/freemap',
    })
  } else {
    uni.showToast({
      title: saveRes.msg,
      type: 'error',
    })
  }
}

// 打开类目选择器popup
const changePicker = (ev: any) => {
  if (ev.detail.value?.length) {
    state.selectInfo.industryCategoryId = ev.detail.value[0]?.value
  }
}

// 点击标记点
const markerClick = (e: any) => {
  state.markers = state.markers?.map((items: any) => {
    items.label.color = '#FF0000'
    items.active = false
    if (items.id === e.markerId) {
      items.label.color = '#000000'
      items.active = true
    }
    return items
  })
}
</script>

<style lang="scss">
.free-map {
  position: relative;
  height: 100%;
  overflow: hidden;
}
.list-content {
  padding-bottom: 124rpx;
  box-sizing: border-box;
  &-two {
    height: 100vh;
  }
}
.map-swiper {
  height: 126rpx;
  position: absolute;
  width: 100%;
  bottom: 60rpx;
  swiper-item {
    width: 600rpx !important;
  }
  .swiper-view {
    height: 100%;
    width: 540rpx !important;
    background-color: white;
    border-radius: 32rpx;
  }
  swiper-item .swiper-view {
    margin-left: 30rpx;
  }
}
.map-search {
  position: absolute;
  top: 20rpx;
  height: 80rpx;
  width: 100%;
  .search-inp {
    width: calc(100% - 30px);
    height: 80rpx;
    margin-left: 15px;
    border-radius: 40rpx;
  }
}
.popup-close {
  height: 60rpx;
  display: flex;
  border-top-right-radius: 20rpx;
  border-top-left-radius: 20rpx;
  align-items: center;
  justify-content: center;
  image {
    width: 56rpx;
    height: 26rpx;
  }
}
.group-button {
  width: calc(100% - 30px);
  margin: 15px 0 30px 15px;
  button {
    background: linear-gradient(to right, #6ac7fe, #1ca2ff);
    color: white;
    border-radius: 15px;
  }
}
</style>
