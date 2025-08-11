<template>
  <navigationBar :background="'#ffffff'">
    <view class="index-header flex items-center justify-between">
      <view class="index-position flex items-center" style="gap: 12rpx">
        <view class="city" @click="onClickCity">{{ currentName }}</view>
        <image :src="localImageUrl('images/select.svg')" mode="aspectFill" style="width: 24rpx; height: 13rpx"></image>
      </view>
    </view>
  </navigationBar>
  <view class="topTool">
    <view class="indexSearch">
      <image :src="localImageUrl('images/searchIndex.svg')" mode="widthFix" class="icon"></image>
      <view class="input">
        <input type="text" placeholder="搜索活动" confirm-type="search" @input="onKeyInput" />
      </view>
    </view>

    <view class="setMode">
      <image
        class="img"
        :src="localImageUrl('images/row.svg')"
        v-if="listMode === 'list'"
        @click="listMode = 'masonry'"
      />
      <image class="img" :src="localImageUrl('images/col.svg')" v-else @click="listMode = 'list'" />
    </view>
  </view>

  <view class="home-view">
    <view class="banner">
      <swiper class="swiper" @change="changIndex" :interval="3000" :autoplay="true" :circular="true">
        <swiper-item v-for="item in bannerList" :key="item.activityId">
          <view style="width: 100%; height: 100%" v-if="item.bannerPictureUrl" @click="nextPage(item)">
            <Limage :src="item.bannerPictureUrl" mode="scaleToFill" />
          </view>
          <image v-else :src="localImageUrl('images/lack.svg')" mode="aspectFill" style="width: 100%; height: 100%" />
        </swiper-item>
      </swiper>
      <view class="dot">
        <view
          :class="['item', { active: swiperCurrentIndex === index }]"
          v-for="(item, index) in bannerList"
          :key="item.activityId"
        ></view>
      </view>
    </view>

    <view :class="listMode === 'list' ? 'list' : 'masonry'" v-if="recordItems.length && recordItems.length > 0">
      <template v-for="item in listMode === 'list' ? recordItems : masonryRecordList" :key="item.activityId">
        <view class="list-group" v-if="listMode === 'list'" @click="onClick(item.activityId)">
          <view class="group-left">
            <view
              style="width: 100%; height: 100%; border-radius: 16rpx; overflow: hidden"
              v-if="item.activityCoverPictureUrl"
            >
              <Limage :src="item.activityCoverPictureUrl" class="img"></Limage>
            </view>

            <view v-else class="quesheng">
              <image :src="localImageUrl('images/activequesheng.png')" class="activequesheng" />
              <view class="queshengText">暂无活动图</view>
            </view>
          </view>
          <view class="info">
            <view class="title">
              <!-- <span class="tag" :style="{ background: item.platformed ? '#8041E6' : '#008EFF' }">{{
                item.platformed ? '平台活动' : '商家活动'
              }}</span> -->
              {{ item.activityTitle }}
            </view>
            <view class="tagGroup" v-if="item.cityNames">
              <view class="tagItem" v-for="(s, v) in item.cityNames.slice(0, 2)" :key="v">{{ s }}</view>
              <view class="tagItem" v-if="item.cityNames.length > 2">···</view>
            </view>
            <view class="address">
              {{ item.storeName }}
            </view>
            <view class="priceAndAddress">
              <view class="price">
                <view class="distance">{{ item.distance }}</view>
                <view class="new">
                  <span style="font-size: 36rpx; font-weight: 400">￥</span>{{ item.activityPrice }}
                </view>
              </view>
            </view>
          </view>
        </view>
        <view v-else class="masonry-item" @click="onClick(item.activityId)">
          <view v-if="item.activityCoverPictureUrl" class="storeImg">
            <Limage :src="item.activityCoverPictureUrl"></Limage>
          </view>
          <view v-else class="quesheng">
            <image :src="localImageUrl('images/activequesheng.png')" class="activequesheng" />
            <view class="queshengText">暂无活动图</view>
          </view>
          <view class="title">
            <!-- <span class="tag" :style="{ background: item.platformed ? '#8041E6' : '#008EFF' }">{{
              item.platformed ? '平台活动' : '商家活动'
            }}</span> -->
            {{ item.activityTitle }}
          </view>

          <view class="price">
            <view class="new">
              <span style="font-size: 36rpx; font-weight: 400">￥</span>{{ item.activityPrice }}
            </view>
            <view class="distance">
              {{ item.distance }}
            </view>
          </view>
          <view class="address">
            <view class="text">{{ item.storeName }}</view>
          </view>
          <view class="tags" v-if="item.cityNames">
            <view class="tag" v-for="(s, v) in item.cityNames.slice(0, 2)" :key="v">{{ s }}</view>
            <view class="tag" v-if="item.cityNames.length > 2">···</view>
          </view>
        </view>
      </template>
    </view>
    <view class="cityEmpty" v-else>
      <image :src="localImageUrl('my/group-active-empty.png')" style="width: 106rpx; height: 82rpx" />
      <view style="margin-top: 8rpx">还没有活动~</view>
    </view>

    <view style="text-align: center; padding: 8px; width: 100%" v-if="isLoad">已加载全部内容</view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { onShareAppMessage, onShareTimeline, onReachBottom, onPullDownRefresh, onShow } from '@dcloudio/uni-app'
import { useLocationStore } from '@/stores'
import { getHomeBannerRecordAPI } from '@/https/home/index'
import { getAgencyActivityRecordAPI } from '@/https/activity'
import { debounce, localImageUrl } from '@/utils/common'
import { AgencyActivityRecordResponse } from '@/https/activity/index.d'

const { getLocation, userLocation } = useLocationStore()
const navBarHeight = ref(0) // 导航栏高度
const swiperCurrentIndex = ref(0) // 轮播图当前索引
const listMode = ref('masonry') // 列表模式
const bannerList = ref<any[]>([]) // 轮播图列表
const masonryRecordList = ref<AgencyActivityRecordResponse[]>([]) // 城市活动瀑布流列表
const keyword = ref('') // 搜索关键字
const recordItems = ref<AgencyActivityRecordResponse[]>([]) // 活动列表
const currentCityId = ref<string>(userLocation.cityId as unknown as string) // 当前城市id
const pageIndex = ref(1) // 当前页码
const pageSize = ref(16) // 每页条数
const isLoad = ref(false) // 是否加载完成
const currentName = ref<any>('') // 当前城市名称
const Fixedparameters = reactive<{ lng: number; lat: number }>({
  lng: userLocation.longitude as number,
  lat: userLocation.latitude as number,
})

/**
 * 轮播图切换
 * @param e 事件
 */
const changIndex = (e: any) => {
  swiperCurrentIndex.value = e.detail.current
}

/**
 * 点击城市
 */
const onClickCity = () => {
  uni.navigateTo({
    url: '/pages/index/city-select',
  })
}

/**
 * 点击活动
 * @param activityId 活动id
 */
const onClick = (activityId: string) => {
  uni.navigateTo({
    url: `/pages/activity/activityDetail/index?activityId=${activityId}`,
  })
}

/**
 * 获取活动列表
 * @param flag 是否刷新
 */
const getRecordItems = async (flag = false) => {
  uni.showLoading()
  if (flag) {
    pageIndex.value = 1
    isLoad.value = false
    recordItems.value = []
    masonryRecordList.value = []
  }
  isLoad.value = false
  const { items, total, finished } = await getAgencyActivityRecordAPI({
    ...Fixedparameters,
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
    keyword: keyword.value,
    // cityId: currentCityId.value,
  })
  uni.hideLoading()
  if (total <= 0) {
    isLoad.value = false
  } else {
    recordItems.value.push(...items)
    if (listMode.value === 'masonry') {
      masonryRecordList.value = handleArr(recordItems.value)
    }
    isLoad.value = finished
  }
}

/**
 * 防抖
 */
const newFunc = debounce(() => getRecordItems(true), 200)

/**
 * 输入框输入
 * @param e 事件
 */
const onKeyInput = (e: any) => {
  if (keyword.value === e.detail.value) return
  keyword.value = e.detail.value
  newFunc()
}

/**
 * 获取轮播图
 */
const getBanner = async () => {
  const { items } = await getHomeBannerRecordAPI({ cityId: currentCityId.value })
  bannerList.value = items
}

/**
 * 跳转页面
 * @param item 活动
 */
const nextPage = (item: any) => {
  if (item.isJump) {
    uni.navigateTo({
      url: '/' + item.jumpPage,
    })
  }
}

/**
 * 处理数组
 * @param arr 数组
 * @returns 处理后的数组
 */
const handleArr = (arr: any) => {
  const newArr: any = []
  arr.forEach((item: any, index: number) => {
    if ((index + 1) % 2 !== 0) {
      newArr.push(item)
    }
  })
  arr.forEach((item: any, index: number) => {
    if ((index + 1) % 2 === 0) {
      newArr.push(item)
    }
  })

  return newArr
}

/**
 * 触底
 */
onReachBottom(() => {
  if (!isLoad.value) {
    pageIndex.value++
    getRecordItems()
  }
})

/**
 * 分享
 */
const shareData = reactive({
  title: '',
  path: '/pages/index/index',
  imageUrl: '',
})

/**
 * 分享
 */
onShareAppMessage((res: any) => {
  return {
    title: shareData.title,
    path: shareData.path,
    imageUrl: shareData.imageUrl,
  }
})

/**
 * 分享朋友圈
 */
onShareTimeline(() => {
  return {
    title: shareData.title,
    query: ``,
    imageUrl: shareData.imageUrl || '',
  }
})

/**
 * 下拉刷新
 */
onPullDownRefresh(() => {
  getBanner()
  getRecordItems(true)
  setTimeout(() => {
    uni.stopPullDownRefresh()
  }, 500)
})

/**
 * 显示
 */
onShow(async () => {
  try {
    const { longitude, latitude, cityId, cityName } = await getLocation()

    currentName.value = cityName
    Fixedparameters.lng = longitude as number
    Fixedparameters.lat = latitude as number
    currentCityId.value = cityId as unknown as string
    listMode.value = 'masonry'
    getRecordItems(true)
    getBanner()
  } catch (err) {
    console.log(err)
    getRecordItems(true)
    getBanner()
  }
  navBarHeight.value = uni.getStorageSync('navBarHeight')
})
</script>

<style lang="scss">
.index-header {
  height: 80rpx;
  padding-left: 30rpx;

  .city {
    font-size: 28rpx;
  }
}

.topTool {
  padding: 20rpx;
  display: flex;
  gap: 20rpx;
  align-items: center;
  position: sticky;
  top: 0;
  left: 0;
  z-index: 2;

  .indexSearch {
    background-color: #fff;
    width: 642rpx;
    height: 72rpx;
    padding: 14rpx 0;
    border-radius: 36rpx;
    padding-left: 88rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    padding-left: 24rpx;
    gap: 16rpx;

    .icon {
      width: 48rpx;
    }

    .input {
      flex: 1;
      line-height: 34rpx;

      &::placeholder {
        font-size: 24rpx;
        color: #c7c2ca;
      }
    }
  }

  .setMode {
    width: 48rpx;
    height: 48rpx;
    .img {
      width: 100%;
      height: 100%;
    }
  }
}

.home-view {
  padding: 0 20rpx 20rpx 20rpx;
  font-size: 14px;
  color: #13111a;

  .banner {
    .swiper {
      background-color: #fff;
      height: 532rpx;
      border-radius: 16rpx;
      swiper-item {
        border-radius: 16rpx;
      }
    }

    .dot {
      padding: 16rpx 0 0;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8rpx;

      .item {
        background-color: #e6d9fa;
        width: 8rpx;
        height: 8rpx;
        border-radius: 4rpx;
        transition: all 0.3s;

        &.active {
          background-color: #8041e6;
          width: 40rpx;
        }
      }
    }
  }

  .cityActive {
    padding: 20rpx;
    font-size: 28rpx;
    color: #13111a;
  }

  .cityEmpty {
    width: 100%;
    height: 160rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 16rpx;
    color: #4d4b53;
    margin-top: 50rpx;
  }

  .list {
    display: flex;
    flex-wrap: wrap;
    gap: 20rpx;
    .list-group {
      width: 100%;
      background-color: #fff;
      gap: 16rpx;
      border-radius: 12rpx;
      padding: 20rpx;
      display: flex;
      overflow: hidden;

      .group-left {
        background-color: #f9f5ff;
        border-radius: 8rpx;
        width: 239rpx;
        height: 235rpx;
        flex-shrink: 0;

        .img {
          width: 100%;
          height: 100%;
          border-radius: 8rpx;
        }
        .quesheng {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 16rpx;
          overflow: hidden;
          .activequesheng {
            width: 120rpx;
            height: 82rpx;
          }
          .queshengText {
            margin-top: 17rpx;
            font-size: 20rpx;
            color: #8041e6;
          }
        }
      }

      .info {
        width: calc(100% - 232rpx - 16rpx);
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .title {
          font-weight: 800;
          font-size: 32rpx;
          color: #0d0919;
          line-height: 45rpx;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2; /* 限制在一个块元素显示的文本的行数 */
          overflow: hidden; /* 隐藏溢出的内容 */
          text-overflow: ellipsis; /* 显示省略符号来代表被修剪的文本 */
          vertical-align: top;

          .tag {
            width: 112rpx;
            height: 36rpx;
            padding: 1rpx 4rpx;
            border-radius: 5rpx;
            vertical-align: top;
            font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
            margin-right: 10rpx;
            font-weight: 800;
            font-size: 26rpx;
            color: #ffffff;
            display: inline-block;
            text-align: center;
            line-height: 36rpx;
            margin-top: 5rpx;
          }
        }

        .tagGroup {
          display: flex;
          flex-wrap: wrap;
          gap: 8rpx;

          .tagItem {
            background-color: #f6fbff;
            color: #4cabfe;
            min-width: 80rpx;
            padding: 7rpx 20rpx;
            max-width: 140rpx;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            font-size: 24rpx;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 4rpx;
            height: 36rpx;
          }
        }

        .priceAndAddress {
          width: 100%;

          .price {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;

            .new {
              color: #8041e6;
              font-size: 48rpx;
              line-height: 1;
              font-weight: 600;
            }
            .distance {
              font-size: 28rpx;
              color: #928f94;
            }
          }

          .address {
            display: flex;
            flex-direction: column;
            font-size: 24rpx;
            color: #0d0919;
          }
        }
      }
    }
  }
  .masonry {
    column-count: 2;
    column-gap: 19rpx;

    .masonry-item {
      width: 345rpx;
      margin-bottom: 20rpx;
      background-color: #fff;
      border-radius: 16rpx 16rpx;
      padding-bottom: 20rpx;
      break-inside: avoid; /* 防止内容跨列 */
      clear: both; /* 防止内容跨列 */
      vertical-align: top; /* 顶部对齐 */

      .storeImg {
        width: 100%;
        height: 345rpx;
        border-radius: 16rpx 16rpx 0 0;
        overflow: hidden;
        image {
          width: 100%;
          height: 100%;
        }
      }
      .quesheng {
        width: 100%;
        height: 345rpx;
        border-radius: 8rpx;
        background-color: #f9f5ff;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        .activequesheng {
          width: 120rpx;
          height: 82rpx;
        }
        .queshengText {
          margin-top: 17rpx;
          font-size: 20rpx;
          color: #8041e6;
        }
      }
      .title {
        margin-top: 10rpx;
        font-weight: 800;
        font-size: 32rpx;
        color: #0d0919;
        line-height: 45rpx;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2; /* 限制在一个块元素显示的文本的行数 */
        overflow: hidden; /* 隐藏溢出的内容 */
        text-overflow: ellipsis; /* 显示省略符号来代表被修剪的文本 */
        vertical-align: top;
        padding-left: 13rpx;

        .tag {
          width: 112rpx;
          height: 36rpx;
          padding: 1rpx 4rpx;
          border-radius: 5rpx;
          vertical-align: top;
          font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
          margin-right: 10rpx;
          font-weight: 800;
          font-size: 26rpx;
          color: #ffffff;
          display: inline-block;
          text-align: center;
          line-height: 36rpx;
          margin-top: 5rpx;
        }
      }
      .tags {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        gap: 4rpx;
        margin-top: 8rpx;
        padding: 0 10rpx 10rpx 10rpx;
        .tag {
          height: 28rpx;
          padding: 3rpx 12rpx;
          font-size: 24rpx;
          color: #4cabfe;
          background-color: #f6fbff;
          border-radius: 4rpx;
          line-height: 22rpx;
        }
      }
      .price {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        margin-top: 8rpx;
        padding: 0 10rpx;
        .new {
          font-size: 48rpx;
          color: #8041e6;
          font-weight: 600;
        }
        .distance {
          font-size: 28rpx;
          color: #928f94;
        }
      }
      .address {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        padding: 0 10rpx;
        .text {
          font-size: 24rpx;
          color: #0d0919;
        }
      }
    }
  }
}
</style>
