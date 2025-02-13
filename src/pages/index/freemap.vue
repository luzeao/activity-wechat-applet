<template>
  <view class="free-map open-list-content list-content list-content-two">
    <!-- :latitude="latitude" :longitude="longitude" :markers="covers" -->
    <view class="open-tab" style="height: 96rpx">
      <view
        style="height: 84rpx; display: flex; align-items: center"
        class="open-tab-item"
        :class="{ active: state.activeRecord?.categoryId == item.categoryId }"
        v-for="(item, index) in state.tabsList"
        :key="index"
        @click="tabClick(item)"
        >{{ item.categoryName }}</view
      >
    </view>
    <map style="width: 100%; height: 100%" id="map" scale="14" :markers="state.markers" @markertap="markerClick"> </map>
    <view class="map-search">
      <view class="search-inp">
        <search @changeVal="changeVal" inpType="GroupMapSearch" :sourceData="state.markers" placeholder="搜索地址" />
      </view>
      <view @click="openGroup" class="map-group">
        <image src="@/assets/icons/plus.svg" mode="widthFix"></image>
        <view>开团</view>
      </view>
    </view>
    <view class="map-swiper">
      <uni-swiper-dot :info="state.markers" field="content" mode="round">
        <swiper :current="state.swiper.current" class="swiper-box">
          <swiper-item v-for="(item, index) in state.markers" :key="index">
            <view @click="activeMarker(item)" class="swiper-view">
              <view class="swiper-title">{{ item.industryCategoryName }}</view>
              <view class="swiper-address">
                <image style="width: 24rpx; height: 24rpx" src="@/assets/images/pos.svg"></image>
                {{ item.clueAddress }} {{ item.clueAddress }}
              </view>
              <view class="swiper-group">
                <image
                  style="width: 64rpx; height: 64rpx; border-radius: 50%"
                  v-for="(imgItems, imgIndex) in item.customerItems"
                  :key="imgIndex"
                  :src="
                    imgItems.customerAvatarUrl ||
                    'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_use.png'
                  "
                ></image>
                <text>{{ item.customerItems.length }} 位成员</text>
                <view @click="openPopup(item)">查看详情</view>
              </view>
            </view>
          </swiper-item>
        </swiper>
      </uni-swiper-dot>
    </view>

    <uni-popup
      name="tipsPopup"
      class="dialog-box"
      ref="openMapPop"
      :is-mask-click="false"
      :safe-area="false"
      mask-background-color="rgba(255, 255, 255, o.1)"
    >
      <view style="height: 255px; background-color: white">
        <view @click="changePopup" class="popup-close">
          <image src="@/assets/icons/arrow.svg" mode=""></image>
        </view>
        <view style="width: calc(100% - 60rpx); margin-left: 30rpx; margin-top: 30rpx">
          <view class="uni-list-cell-db">
            当前成员
            <view class="swiper-group" style="float: right; display: flex; align-items: center">
              <image
                style="width: 48rpx; height: 48rpx; border-radius: 50%"
                v-for="(imgItems, imgIndex) in state.activeDemandData.customerItems"
                :key="imgIndex"
                :src="
                  imgItems.customerAvatarUrl ||
                  'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_use.png'
                "
              ></image>
              <text style="color: #222222; font-size: 12px; margin-left: 3px"
                >共{{ state.activeDemandData.customerItems.length }}位成员</text
              >
            </view>
          </view>
        </view>
        <view style="margin-top: 30rpx; width: calc(100% - 60rpx); margin-left: 30rpx; background-color: #f7f7f7">
          <uni-easyinput maxlength="100" type="textarea" placeholder="请在此输入您的需求" />
        </view>
        <view class="group-button">
          <button @click="submit">立即加入</button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { apiHomeIndustryItems, getMapIndustryItems, involvedDemandClue } from '@/api/activity'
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
  // 点击查看需求 对应的 数据
  activeDemandData: {
    customerItems: [],
  },
}) as any
// 开团ref
const openMapPop = ref()

onLoad(() => {
  state.mapCtx = uni.createMapContext('map')
  state.mapInfo = commonStore.commonData
  init()
})

const init = async () => {
  state.mapCtx.moveToLocation({
    longitude: state.mapInfo?.lng,
    latitude: state.mapInfo?.lat,
  })
  const { data } = (await apiHomeIndustryItems({
    cityId: state.mapInfo?.cityId || '',
  })) as any

  // 明确处理 data?.items 可能为 undefined 或 null 的情况
  state.tabsList = [{ categoryName: '全部', categoryId: '' }, ...(data?.items && data.items.length ? data.items : [])]

  state.activeRecord = state.tabsList?.length ? state.tabsList[0] : {}
  getInfoData()
}

// 获取数据
const getInfoData = async () => {
  const params = {
    cityCode: state.mapInfo?.cityId || '',
    industryCategoryId: state.activeRecord?.categoryId || '',
    lng: state.mapInfo?.lng,
    lat: state.mapInfo?.lat,
  }
  const activeRes = (await getMapIndustryItems(params)) as any
  state.markers =
    activeRes.data?.items?.map((items: any, index: number) => {
      return {
        ...items,
        id: index + 1,
        longitude: items.clueAddressLng,
        latitude: items.clueAddressLat,
        title: items.clueAddress,
        label: {
          fontSize: 12,
          anchorX: `-(0.5 * getLenPx(${items?.industryCategoryName}, 12))`,
          textAlign: 'center',
          anchorY: -30,
          content: items?.industryCategoryName,
          color: '#FFFFFF',
        },
        width: 58,
        height: 41,
        onclick: markerClick(items),
      }
    }) || []
}

// 关闭 popup
const changePopup = () => {
  openMapPop.value?.close()
}

// 打开 popup
const openPopup = (record: any) => {
  state.activeDemandData = record
  openMapPop.value?.open('bottom')
}

// 开团
const submit = async () => {
  const involvedRes = await involvedDemandClue(state.activeDemandData.clueId)
  if (involvedRes.code === 2000) {
    uni.showToast({
      title: '参团成功',
    })
    changePopup()
    getInfoData()
  } else {
    uni.showToast({
      title: involvedRes.msg,
    })
  }
}

// 跳转开团地图页面
const openGroup = () => {
  uni.navigateTo({
    url: '/pages/vote/openmap',
  })
}

// 搜索 回调
const changeVal = async (record: any) => {
  state.mapCtx.moveToLocation({
    longitude: record?.clueAddressLng,
    latitude: record?.clueAddressLat,
  })
  const findIndex = state.markers?.findIndex((items: any) => items.clueId === record?.clueId)
  state.swiper.current = findIndex
}

// 切换类目
const tabClick = (record: any) => {
  state.activeRecord = record
  getInfoData()
}

// 点击下方 卡片
const activeMarker = async (record: any) => {
  state.mapCtx.moveToLocation({
    longitude: record?.clueAddressLng,
    latitude: record?.clueAddressLat,
  })
}

// 点击标记点
const markerClick = (e: any) => {
  state.swiper.current = e.markerId - 1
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
  height: 252rpx;
  position: absolute;
  width: 100%;
  bottom: 68rpx;
  swiper-item {
    width: 600rpx !important;
  }
  .swiper-view {
    height: 100%;
    width: 540rpx !important;
    background-color: white;
    border-radius: 32rpx;
    .swiper-title {
      padding: 40rpx 0 0 40rpx;
      font-weight: bold;
      font-size: 32rpx;
      color: #222222;
    }
    .swiper-address {
      padding: 16rpx 0 16rpx 40rpx;
      color: #999999;
      font-size: 24rpx;
      width: calc(100% - 50rpx);
      text-overflow: ellipsis;
      line-height: 1;
      overflow: hidden;
      white-space: nowrap;
    }
    .swiper-group {
      padding-left: 40rpx;
      display: flex;
      align-items: center;
      position: relative;
      text {
        margin-left: 20rpx;
        color: #222222;
        font-size: 26rpx;
      }
      view {
        padding: 10rpx 24rpx;
        border: 1rpx solid #1ca2ff;
        position: absolute;
        right: 40rpx;
        color: #1ca2ff;
        border-radius: 24px;
      }
    }
  }
  swiper-item .swiper-view {
    margin-left: 30rpx;
  }
  .swiper-box {
    height: 252rpx;
  }
}
.map-search {
  position: absolute;
  top: 106rpx;
  height: 80rpx;
  width: 100%;
  .map-group {
    width: 80rpx;
    height: 80rpx;
    border-radius: 20rpx;
    background-color: white;
    position: absolute;
    right: 30rpx;
    font-size: 0;
    top: 0;
    text-align: center;
    image {
      width: 28rpx;
      height: 28rpx;
      margin-top: 11rpx;
    }
    view {
      text-align: center;
      font-size: 24rpx;
      margin-top: 6rpx;
    }
  }
  .search-inp {
    width: calc(100% - 80px);
    height: 80rpx;
    margin-left: 15px;
    border-radius: 40rpx;
  }
}
.free-map .uni-swiper__dots-box {
  display: none;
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
