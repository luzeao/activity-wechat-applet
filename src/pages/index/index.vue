<template>
  <navigationBar :background="'#ffffff'">
    <view class="index-header flex items-center justify-between">
      <view class="index-position flex items-center" style="gap: 12rpx">
        <view class="city" @click="onClickCity">{{ currentName }}</view>
        <image
          src="https://oss.qieziyk.com/project/customer-wechat-applet/images/select.svg"
          mode="aspectFit"
          style="width: 24rpx; height: 10rpx"
        ></image>
      </view>
    </view>
  </navigationBar>
  <view class="topTool">
    <view class="indexSearch">
      <image
        src="https://oss.qieziyk.com/project/customer-wechat-applet/images/searchIndex.svg"
        mode="widthFix"
        class="icon"
      ></image>
      <view class="input">
        <input type="text" placeholder="搜索活动" confirm-type="search" @input="onKeyInput" />
      </view>
    </view>

    <view class="setMode">
      <image
        class="img"
        src="https://oss.qieziyk.com/project/customer-wechat-applet/images/row.svg"
        v-if="listMode === 'list'"
        @click="listMode = 'masonry'"
      />
      <image
        class="img"
        src="https://oss.qieziyk.com/project/customer-wechat-applet/images/col.svg"
        v-else
        @click="listMode = 'list'"
      />
    </view>
  </view>

  <view class="home-view">
    <view class="banner">
      <swiper class="swiper" @change="changIndex" :interval="3000" :autoplay="true" :circular="true">
        <swiper-item v-for="item in bannerList" :key="item.activityId">
          <image
            v-if="item.bannerPictureUrl"
            :src="item.bannerPictureUrl"
            mode="scaleToFill"
            style="width: 100%; height: 100%"
            @click="nextPage(item)"
          />
          <image
            v-else
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/lack.svg"
            mode="aspectFill"
            style="width: 100%; height: 100%"
          />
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

    <view class="cityActive"> 当前城市 </view>
    <view :class="listMode === 'list' ? 'list' : 'masonry'" v-if="recordItems.length && recordItems.length > 0">
      <template v-for="item in listMode === 'list' ? recordItems : masonryRecordList" :key="item.activityId">
        <view class="list-group" v-if="listMode === 'list'" @click="onClick(item.activityTypeCode, item.activityId)">
          <view class="group-left">
            <image v-if="item.activityCoverPictureUrl" :src="item.activityCoverPictureUrl" class="img"></image>
            <view v-else class="quesheng">
              <image
                src="https://oss.qieziyk.com/project/customer-wechat-applet/images/activequesheng.png"
                class="activequesheng"
              />
              <view class="queshengText">暂无活动图</view>
            </view>
          </view>
          <view class="info">
            <view class="title">{{ item.activityTitle }}</view>
            <view class="tagGroup">
              <view class="tagItem" v-for="(s, v) in item.activityTags" :key="v">{{ s }}</view>
            </view>
            <view class="priceAndAddress">
              <view class="price">
                <view class="new">
                  {{ item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.activityPrice : '' }}
                </view>
                <view class="old">
                  {{ item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.originalPrice : '' }}
                </view>
              </view>

              <view class="address" style="font-size: 10px; text-align: right; color: #5c5869; font-weight: 400">
                <view>{{ item.distance }}</view>
                <view>{{ item.storeName }}</view>
              </view>
            </view>
          </view>
        </view>
        <view v-else class="masonry-item" @click="onClick(item.activityTypeCode, item.activityId)">
          <image v-if="item.activityCoverPictureUrl" :src="item.activityCoverPictureUrl" class="storeImg"></image>
          <view v-else class="quesheng">
            <image
              src="https://oss.qieziyk.com/project/customer-wechat-applet/images/activequesheng.png"
              class="activequesheng"
            />
            <view class="queshengText">暂无活动图</view>
          </view>
          <view class="title">
            {{ item.activityTitle }}
          </view>
          <view class="tags" v-if="item.activityTags">
            <view class="tag" v-for="(s, v) in item.activityTags" :key="v">{{ s }}</view>
          </view>
          <view class="price">
            <view class="new">
              {{ item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.activityPrice : '' }}
            </view>
            <view class="old">
              {{ item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.originalPrice : '' }}
            </view>
          </view>
          <view class="address">
            <view class="text">{{ item.storeName }}</view>
            <view class="distance">
              {{ item.distance }}
            </view>
          </view>
        </view>
      </template>
    </view>
    <!-- <image class="cityEmpty" src="https://oss.qieziyk.com/project/customer-wechat-applet/images/indexEmpty.svg" mode="widthFix" v-else /> -->
    <view class="cityEmpty" v-else>
      <image
        src="https://oss.qieziyk.com/project/customer-wechat-applet/my/group-active-empty.png"
        style="width: 106rpx; height: 82rpx"
      />
      <view style="margin-top: 8rpx">您的城市暂时无活动，敬请期待</view>
    </view>

    <view class="cityActive" v-if="recordItems.length <= 0"> 推荐活动 </view>
    <view
      :class="listMode === 'list' ? 'list' : 'masonry'"
      v-if="recommendList.length && recommendList.length > 0 && recordItems.length <= 0"
    >
      <template v-for="item in listMode === 'list' ? recommendList : masonryRecommendList" :key="item.activityId">
        <view class="list-group" v-if="listMode === 'list'" @click="onClick(item.activityTypeCode, item.activityId)">
          <view class="group-left">
            <image v-if="item.activityCoverPictureUrl" :src="item.activityCoverPictureUrl" class="img"></image>
            <view v-else class="quesheng">
              <image
                src="https://oss.qieziyk.com/project/customer-wechat-applet/images/activequesheng.png"
                class="activequesheng"
              />
              <view class="queshengText">暂无活动图</view>
            </view>
          </view>
          <view class="info">
            <view class="title">{{ item.activityTitle }}</view>
            <view class="tagGroup">
              <view class="tagItem" v-for="(s, v) in item.activityTags" :key="v">{{ s }}</view>
            </view>
            <view class="priceAndAddress">
              <view class="price">
                <view class="new">
                  {{ item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.activityPrice : '' }}
                </view>
                <view class="old">
                  {{ item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.originalPrice : '' }}
                </view>
              </view>

              <view class="address" style="font-size: 10px; text-align: right; color: #5c5869; font-weight: 400">
                <view>{{ item.distance }}</view>
                <view>{{ item.storeName }}</view>
              </view>
            </view>
          </view>
        </view>
        <view v-else class="masonry-item" @click="onClick(item.activityTypeCode, item.activityId)">
          <image v-if="item.activityCoverPictureUrl" :src="item.activityCoverPictureUrl" class="storeImg"></image>
          <view v-else class="quesheng">
            <image
              src="https://oss.qieziyk.com/project/customer-wechat-applet/images/activequesheng.png"
              class="activequesheng"
            />
            <view class="queshengText">暂无活动图</view>
          </view>

          <view class="title">
            {{ item.activityTitle }}
          </view>
          <view class="tags" v-if="item.activityTags">
            <view class="tag" v-for="(s, v) in item.activityTags" :key="v">{{ s }}</view>
          </view>
          <view class="price">
            <view class="new">
              {{ item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.activityPrice : '' }}
            </view>
            <view class="old">
              {{ item.activityTypeCode != 3 && item.activityTypeCode != 4 ? '￥' + item.originalPrice : '' }}
            </view>
          </view>
          <view class="address">
            <view class="text">{{ item.storeName }}</view>
            <view class="distance">
              {{ item.distance }}
            </view>
          </view>
        </view>
      </template>
    </view>

    <view style="text-align: center; padding: 8px; width: 100%" v-if="isLoad">已加载全部内容</view>
  </view>
  <!-- <Loading :loading="isLoading" /> -->
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { onShareAppMessage, onShareTimeline, onReachBottom, onPullDownRefresh, onShow } from '@dcloudio/uni-app'
import { useLocationStore } from '@/stores'
import { getHomeBannerRecordAPI } from '@/https/home/index'
import { getAgencyActivityRecordAPI, getRecommendActivityRecordAPI } from '@/https/activity'
import { debounce } from '@/utils/common'
const navBarHeight = ref(0)
const swiperCurrentIndex = ref(0)
const recommendList = ref<any>([]) //推荐活动列表
const listMode = ref('masonry')
const bannerList = ref<any[]>([])
const masonryRecordList = ref<any[]>([]) // 城市活动瀑布流列表
const masonryRecommendList = ref<any[]>([]) // 推荐活动瀑布流列表
const { getLocation, userLocation } = useLocationStore()
const changIndex = (e: any) => {
  swiperCurrentIndex.value = e.detail.current
}

const onClickCity = () => {
  uni.navigateTo({
    url: '/pages/index/city-select',
  })
}
const onClick = (type: number, activityId: string) => {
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
      break
  }
}

const keyword = ref('')
const recordItems = ref<any[]>([]) // 活动列表
const currentCityId = ref<number>(userLocation.cityId as number)
const pageIndex = ref(1)
const pageSize = ref(15)
const isLoad = ref(false)
const currentName = ref<any>('')
const isRecommend = ref(false)
const Fixedparameters = reactive<{ lng: number; lat: number }>({
  lng: userLocation.longitude as number,
  lat: userLocation.latitude as number,
})

const getRecordItems = async (flag = false) => {
  // isLoading.value = true
  // TODO:后期更换为自定义loading
  uni.showLoading()
  if (flag) {
    pageIndex.value = 1
    isLoad.value = false
    recordItems.value = []
    masonryRecordList.value = []
  }
  isRecommend.value = false
  isLoad.value = false
  const { items, total, finished } = await getAgencyActivityRecordAPI({
    ...Fixedparameters,
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
    keyword: keyword.value,
    cityId: currentCityId.value,
  })
  uni.hideLoading()
  if (total <= 0) {
    isRecommend.value = true
    isLoad.value = false
    getRecommendList(true)
  } else {
    recordItems.value.push(...items)
    if (listMode.value === 'masonry') {
      masonryRecordList.value = handleArr(recordItems.value)
    }
    isLoad.value = finished
  }
}

const getRecommendList = async (flag = false) => {
  uni.showLoading()
  if (flag) {
    pageIndex.value = 1
    recommendList.value = []
    masonryRecommendList.value = []
    isLoad.value = false
  }
  const { items, finished } = await getRecommendActivityRecordAPI({
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
  })
  uni.hideLoading()
  recommendList.value.push(...items)
  if (listMode.value === 'masonry') {
    masonryRecommendList.value = handleArr(recommendList.value)
  }
  isLoad.value = finished
}
// 使用防抖方法，返回一个新的防抖函数
const newFunc = debounce(() => getRecordItems(true), 200)
const onKeyInput = (e: any) => {
  if (keyword.value === e.detail.value) return
  keyword.value = e.detail.value
  newFunc()
}

const getBanner = async () => {
  const { items } = await getHomeBannerRecordAPI({ cityId: currentCityId.value })
  bannerList.value = items
}
const nextPage = (item: any) => {
  if (item.isJump) {
    uni.navigateTo({
      url: '/' + item.jumpPage,
    })
  }
}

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

onReachBottom(() => {
  console.log('onReachBottom', isRecommend.value)

  if (isRecommend.value) {
    if (!isLoad.value) {
      pageIndex.value++
      getRecommendList()
    }
  } else if (!isRecommend.value) {
    if (!isLoad.value) {
      pageIndex.value++
      getRecordItems()
    }
  }
})

const shareData = reactive({
  title: '',
  path: '/pages/index/index',
  imageUrl: '',
})

onShareAppMessage((res: any) => {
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
onPullDownRefresh(() => {
  getBanner()
  if (isRecommend.value) {
    getRecommendList(true)
  } else {
    getRecordItems(true)
  }
  setTimeout(() => {
    uni.stopPullDownRefresh()
  }, 500)
})
onShow(async () => {
  const { longitude, latitude, cityId, cityName } = await getLocation()

  currentName.value = cityName
  Fixedparameters.lng = longitude as number
  Fixedparameters.lat = latitude as number
  currentCityId.value = cityId as number
  getRecordItems(true)
  getBanner()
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
      height: 520rpx;
      border-radius: 22rpx;
      swiper-item {
        border-radius: 22rpx;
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
        width: 232rpx;
        height: 174rpx;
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
          font-size: 28rpx;
          color: #0d0919;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          text-overflow: ellipsis;
          width: 100%;
        }

        .tagGroup {
          padding: 20rpx 0;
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
            font-size: 20rpx;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 14rpx;
            height: 36rpx;
          }
        }

        .priceAndAddress {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;

          .price {
            display: flex;
            align-items: flex-end;
            gap: 11rpx;

            .new {
              color: #8041e6;
              font-size: 36rpx;
              line-height: 1;
            }

            .old {
              font-size: 20rpx;
              color: #ff5858;
              line-height: 1;
              text-decoration: line-through;
              margin-bottom: 6rpx;
            }
          }

          .address {
            display: flex;
            flex-direction: column;
            font-size: 20rpx;
            color: #928f94;
          }
        }
      }
    }
  }
  .masonry {
    column-count: 2;
    column-gap: 20rpx;

    .masonry-item {
      margin-bottom: 20rpx;
      background-color: #fff;
      border-radius: 16rpx;
      padding: 20rpx;
      break-inside: avoid; /* 防止内容跨列 */
      clear: both; /* 防止内容跨列 */
      display: inline-block;
      vertical-align: top; /* 顶部对齐 */
      .storeImg {
        width: 306rpx;
        height: 228rpx;
        border-radius: 8rpx;
      }
      .quesheng {
        width: 306rpx;
        height: 228rpx;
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
        font-size: 28rpx;
        font-weight: 500;
        color: #0d0919;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-top: 8rpx;
      }
      .tags {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        gap: 4rpx;
        margin-top: 8rpx;
        margin-bottom: 8rpx;
        .tag {
          height: 28rpx;
          padding: 3rpx 12rpx;
          font-size: 16rpx;
          color: #4cabfe;
          background-color: #f6fbff;
          border-radius: 20rpx;
          line-height: 22rpx;
        }
      }
      .price {
        display: flex;
        align-items: flex-end;
        gap: 7rpx;
        margin-top: 8rpx;
        margin-bottom: 8rpx;
        .new {
          font-size: 36rpx;
          color: #8041e6;
        }
        .old {
          font-size: 24rpx;
          color: #ff5858;
          text-decoration: line-through;
          margin-bottom: 6rpx;
        }
      }
      .address {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        color: #928f94;
        font-size: 20rpx;
        .text {
        }
        .distance {
        }
      }
    }
  }
}
</style>
