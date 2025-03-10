<template>
  <view class="group-activity">
    <view class="header">
      <view class="address" @click="navigateToPage('/pages/index/city-select')">
        <view class="icon">
          <image class="img" src="@/assets/images/address_2.svg" mode="widthFix" />
        </view>
        <view class="text">{{ currentCityName }}</view>
      </view>
      <view class="search">
        <view class="icon">
          <image class="img" src="@/assets/images/search_icon.svg" mode="widthFix" />
        </view>
        <input
          class="input"
          type="text"
          v-model="recordQuery.keyword"
          placeholder="活动名称"
          @input="loadActivityRecord(true)"
        />
      </view>
    </view>
    <view class="activity-list" v-if="recordItems && recordItems.length > 0">
      <view class="activity-item" v-for="item in recordItems" :key="item.activityId" @click="toDetail(item)">
        <view class="body">
          <view class="imgBox">
            <image class="img" :src="item.activityCoverPictureUrl" mode="aspectFill" />
          </view>
          <view class="describe">
            <view class="title">{{ item.activityTitle }}</view>
            <view class="priceBox">
              <view class="price"> ￥{{ item.activityPrice }} </view>
              <view class="money">
                分佣价格
                <text class="value"> ￥{{ item.rebatePrice }} </text>
              </view>
            </view>
            <view class="location">
              <image class="icon" src="@/assets/images/address_icon.svg" mode="widthFix" />
              <text class="text">{{ item.provinceCity }}</text>
            </view>
          </view>
        </view>
        <view class="footer">
          <view class="poster btn" @click.stop="showPosterPopop(item)">
            <view class="icon">
              <image class="img" src="@/assets/images/pic.svg" mode="widthFix" />
            </view>
            活动海报
          </view>
          <button class="share btn" open-type="share" :id="item.activityId">
            <view class="icon">
              <image class="img" src="@/assets/images/share_2.svg" mode="widthFix" />
            </view>
            分享
          </button>
        </view>
      </view>
    </view>
    <view class="empty" v-else>
      <image src="@/assets/default/active-empty.png" mode="scaleToFill" />
      <view class="text">暂无平台活动~</view>
    </view>
  </view>
  <!--海报弹窗-->
  <uni-popup ref="posterPopupRef" type="center" :safe-area="false">
    <view class="popup-content">
      <view class="popup-title">活动海报</view>
      <view class="popup-qrcode">
        <image :src="posterImageUrl" class="qrcode" mode="widthFix" />
      </view>
      <view class="close" @click="closePosterPopup">
        <image class="img" src="@/assets/images/close.svg" />
      </view>
      <view class="popup-share">
        <view class="item" @click="downloadPosterImage">
          <view class="icon">
            <image class="img" src="@/assets/images/load.svg" mode="widthFix" />
          </view>
          <view class="text">保存到本地</view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { navigateToPage, generatePathQuery } from '@/utils/common'
import { useLocationStore } from '@/stores'
import { ActivityTypeEnums } from '@/types/enums.d'
import { onLoad, onPullDownRefresh, onReachBottom, onShow, onShareAppMessage } from '@dcloudio/uni-app'
import { getMpActivityRecordAPI } from '@/https/expert'
import { getActivityInfoCodeHandle, getActivityPosterHandleUrl } from '@/api/activity'
import { SearchMpActivityRecordRequest, MpActivityRecordResponse } from '@/https/expert/index.d'
import { generateActivitySharePosterFileAPI, getActivityShareRecordResultAPI } from '@/https/activity'

const currentCityName = ref<string>('请选择城市')
const { getLocation } = useLocationStore()

/**
 * 记录查询条件
 */
const recordQuery = reactive<SearchMpActivityRecordRequest>({
  keyword: null,
  cityId: null,
  pageIndex: 0,
  pageSize: 10,
})

/**
 * 记录数据
 */
const recordItems = ref<MpActivityRecordResponse[]>([])

/**
 * 记录数据是否返回结束
 */
const isFinished = ref<boolean>(false)

/**
 * 加载活动记录数据
 * @param refreshed 是否是刷新
 */
const loadActivityRecord = async (refreshed: boolean = false) => {
  if (refreshed) {
    recordQuery.pageIndex = 1
    isFinished.value = false
    recordItems.value = []
  } else {
    recordQuery.pageIndex += 1
  }
  if (isFinished.value) {
    return Promise.resolve()
  }
  // TODO 此处的Loading状态后期优化
  uni.showLoading()
  const { items, finished } = await getMpActivityRecordAPI(recordQuery)
  recordItems.value = recordItems.value.concat(items)
  isFinished.value = finished
  uni.hideLoading()
}

onShow(async () => {
  const { cityId, cityName } = await getLocation()
  currentCityName.value = cityName
  recordQuery.cityId = cityId
  loadActivityRecord(true)
})

onLoad(() => {
  // 隐藏当前页面小程序分享功能
  wx.hideShareMenu({
    menus: ['shareAppMessage', 'shareTimeline'],
  })
})
/**
 * 页面下拉刷新
 */
onPullDownRefresh(async () => {
  loadActivityRecord(true)
  uni.stopPullDownRefresh()
})

/**
 * 页面上拉触底事件的处理函数
 */
onReachBottom(() => {
  if (!isFinished.value) {
    loadActivityRecord()
  }
})

/**
 * 跳转详情页面
 * @param item
 */
const toDetail = (item: MpActivityRecordResponse) => {
  const { activityId, activityTypeCode } = item
  switch (item.activityTypeCode) {
    case ActivityTypeEnums.GroupBuying:
      navigateToPage('/pages/activity/group/index', { activityId })
      break
    case ActivityTypeEnums.Registration:
      navigateToPage('/pages/activity/enroll/index', { activityId })
      break
    case ActivityTypeEnums.Raffle:
      navigateToPage('/pages/activity/prize/index', { activityId })
      break
    case ActivityTypeEnums.Vote:
      navigateToPage('/pages/activity/vote/index', { activityId })
      break
  }
}

/**
 * 海报显示弹窗组件
 */
const posterPopupRef = ref(null)
const posterImageUrl = ref<string>(null)
const isLoadingPoster = ref<boolean>(false)

/**
 * 显示海报弹窗
 */
const showPosterPopop = async (item: MpActivityRecordResponse) => {
  const { activityId, canShared } = item
  if (!canShared) {
    return uni.showToast({ title: '当前活动不可分享', icon: 'none' })
  }
  // TODO 此处的Loading状态后期优化
  isLoadingPoster.value = true
  uni.showLoading()
  posterPopupRef.value?.open()
  const { data } = await generateActivitySharePosterFileAPI(activityId)
  posterImageUrl.value = data
  isLoadingPoster.value = false
  uni.hideLoading()
}

/**
 * 关闭海报弹窗
 */
const closePosterPopup = async () => {
  posterPopupRef.value?.close()
}

/**
 * 下载海报图片到本地
 */
const downloadPosterImage = () => {
  uni.downloadFile({
    url: posterImageUrl.value,
    success: (res) => {
      if (res.statusCode === 200) {
        wx.saveImageToPhotosAlbum({
          filePath: res.tempFilePath,
          success: () => {
            uni.showToast({
              title: '保存成功',
              icon: 'success',
            })
          },
          fail: (err) => {
            uni.showToast({
              title: '保存失败',
              icon: 'error',
            })
            console.error('保存失败：', err)
          },
        })
      }
    },
  })
}

/**
 * 处理分享给朋友
 */
onShareAppMessage(async (res) => {
  const { id } = res.target
  const { activityId, activityTitle, activityCoverPictureUrl, shareRecordId, sharePagePath } =
    await getActivityShareRecordResultAPI(id)
  const path = generatePathQuery(sharePagePath, { activityId, shareRecordId })
  const params = {
    title: activityTitle,
    path,
    imageUrl: activityCoverPictureUrl,
  }
  return {
    ...params,
  }
})
</script>

<style lang="scss" scoped>
.empty {
  padding-top: 10vh;
  text-align: center;
  font-size: 28rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .text {
    font-size: 24rpx;
    color: #0d0919;
    margin-top: 26rpx;
  }
  image {
    width: 230rpx;
    height: 200rpx;
  }
}
.group-activity {
  min-height: 100vh;
  background: #f8f7fa;
  padding: 24rpx 20rpx;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16rpx 0;
    gap: 24rpx;
    border-radius: 36rpx;
    overflow: hidden;
    background-color: #fff;
    margin-bottom: 20rpx;

    .address {
      display: flex;
      align-items: center;
      padding-left: 32rpx;
      gap: 10rpx;

      .icon {
        width: 22rpx;

        .img {
          width: 100%;
          display: block;
        }
      }

      .text {
        color: #13111a;
        font-size: 28rpx;
        padding-right: 16rpx;
        border-right: 2rpx solid #e5e5e5;
      }
    }

    .search {
      flex: 1;
      position: relative;

      .icon {
        position: absolute;
        width: 26rpx;
        left: 0;
        top: 50%;
        transform: translateY(-50%);

        .img {
          width: 100%;
          display: block;
        }
      }

      .input {
        display: block;
        padding-left: 34rpx;
        font-size: 24rpx;

        &::placeholder {
          color: #d0cbe1;
        }
      }
    }
  }

  .activity-list {
    display: flex;
    flex-direction: column;
    gap: 20rpx;

    .activity-item {
      background: #fff;
      border-radius: 16rpx;

      .body {
        display: flex;
        border-bottom: 2rpx solid #f5f5f5;
        padding: 20rpx;
        gap: 16rpx;

        .imgBox {
          width: 232rpx;
          height: 164rpx;
          border-radius: 4rpx;
          overflow: hidden;
          background-color: #f4f3f4;

          .img {
            width: 100%;
            height: 100%;
          }
        }

        .describe {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16rpx;
          flex: 1;

          .title {
            font-size: 28rpx;
            color: #0d0919;
          }

          .priceBox {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .price {
              font-size: 36rpx;
              color: #8041e6;
            }

            .money {
              font-size: 24rpx;
              color: #999999;

              .value {
                color: #ff5858;
              }
            }
          }

          .location {
            display: flex;
            gap: 4rpx;
            align-items: center;

            .icon {
              width: 22rpx;
              display: block;
            }

            .text {
              flex: 1;
              font-size: 20rpx;
              color: #999999;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
        }
      }

      .footer {
        padding: 24rpx 0;
        display: flex;

        .btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10rpx;

          &:nth-child(1) {
            border-right: 2rpx solid #f5f5f5;
          }

          .text {
            font-size: 24rpx;
            color: #8041e6;
          }
        }

        .poster {
          .icon {
            width: 24rpx;

            .img {
              width: 100%;
              display: block;
            }
          }
        }

        .share {
          .icon {
            width: 28rpx;

            .img {
              width: 100%;
              display: block;
            }
          }
        }
      }
    }
  }
}
.popup-content {
  width: 640rpx;
  box-sizing: border-box;
  padding: 40rpx 20rpx;
  background: #fff;
  border-radius: 32rpx;
  position: relative;

  .close {
    position: absolute;
    width: 32rpx;
    height: 32rpx;
    top: 40rpx;
    right: 48rpx;

    .img {
      width: 100%;
      height: 100%;
      display: block;
    }
  }

  .popup-title {
    color: #0d0919;
    font-size: 34rpx;
    text-align: center;
    padding-bottom: 20rpx;
  }

  .popup-qrcode {
    width: 100%;
    height: 800rpx;
    background: #eaeaea;
    padding-bottom: 16rpx;
    border-bottom: 2rpx solid #f5f5f5;
    overflow: auto;
    .qrcode {
      width: 100%;
    }
  }

  .popup-share {
    display: flex;
    justify-content: center;
    padding: 70rpx 40rpx 0;

    .item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20rpx;
      margin: 0;

      .icon {
        width: 80rpx;

        .img {
          width: 100%;
          display: block;
        }
      }

      .text {
        color: #4d4b53;
        font-size: 24rpx;
        line-height: 1;
      }
    }
  }
}
</style>
