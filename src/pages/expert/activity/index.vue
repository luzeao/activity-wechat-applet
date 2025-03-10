<template>
  <view class="group-activity">
    <view class="header">
      <view class="address" @click="handlerClickCity">
        <view class="icon">
          <image class="img" src="@/assets/images/address_2.svg" mode="widthFix" />
        </view>
        <view class="text">{{ currentCity || '请选择城市' }}</view>
      </view>
      <view class="search">
        <view class="icon">
          <image class="img" src="@/assets/images/search_icon.svg" mode="widthFix" />
        </view>
        <input class="input" type="text" v-model="searchKey" placeholder="活动名称" @input="searchList" />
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
          <view class="poster btn" @click.stop="getQrCode(item)">
            <view class="icon">
              <image class="img" src="@/assets/images/pic.svg" mode="widthFix" />
            </view>
            活动海报
          </view>
          <view class="share btn" @click.stop="getQrCode(item, 2)">
            <view class="icon">
              <image class="img" src="@/assets/images/share_2.svg" mode="widthFix" />
            </view>
            分享
          </view>
        </view>
      </view>
    </view>
    <view class="empty" v-else>
      <image src="@/assets/default/active-empty.png" mode="scaleToFill" />
      <view class="text">暂无平台活动~</view>
    </view>
    <view>
      <uni-popup type="center" ref="popup" :safe-area="false">
        <view class="popup-content">
          <view class="popup-title">活动海报</view>
          <view class="popup-qrcode">
            <image :src="qrCodeUrl" class="qrcode" v-if="qrCodeUrl" mode="widthFix" />
          </view>
          <view class="close" @click="popup.close()">
            <image class="img" src="@/assets/images/close.svg" />
          </view>
          <view class="popup-share">
            <view class="item" @click="saveToLocal">
              <view class="icon">
                <image class="img" src="@/assets/images/load.svg" mode="widthFix" />
              </view>
              <view class="text">保存到本地</view>
            </view>
          </view>
        </view>
      </uni-popup>
    </view>
    <uni-popup ref="sharePopup" type="center">
      <view class="sharePopup">
        <view class="close" @click="sharePopup.close()">
          <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
        </view>
        <view class="title"> 分享至 </view>
        <view class="list">
          <button open-type="share" class="item">
            <view class="icon">
              <image class="img" src="@/assets/images/pyq.svg" mode="widthFix" />
            </view>
            <view class="text">微信</view>
          </button>
          <view class="item" @click="shareTimeLine">
            <view class="icon">
              <image class="img" src="@/assets/images/timeLine.svg" mode="widthFix" />
            </view>
            <view class="text">朋友圈</view>
          </view>
        </view>

        <view class="action">
          <view class="cancel" @click="sharePopup.close()"> 取消 </view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLocationStore } from '@/stores'
import { onLoad, onPullDownRefresh, onReachBottom, onShow, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'

import { getMpActivityRecordAPI } from '@/https/expert'
import { MpActivityRecordResponse } from '@/https/expert/index.d'
import { distributionRecordHandle, getActivityInfoCodeHandle, getActivityPosterHandleUrl } from '@/api/activity'

const { getLocation } = useLocationStore()
const currentCity = ref<any>('')
const searchKey = ref<any>('')
const currentCityId = ref<any>(null)
const activityList = ref<List>([])

const recordItems = ref<MpActivityRecordResponse[]>([])

const shareData = ref({
  title: '',
  imageUrl: '',
  shareRecordId: '',
  activityId: 0,
  activityTypeCode: null,
})

const qrCodeUrl = ref<any>(null)

const currentPage = ref(1)
const isFinished = ref(false)

const handlerClickCity = () => {
  uni.navigateTo({
    url: '/pages/index/city-select',
  })
}

const saveToLocal = () => {
  uni.downloadFile({
    url: qrCodeUrl.value,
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

onShareAppMessage(() => {
  let path
  if (shareData.value.activityTypeCode === 2) {
    path = `/pages/activity/enroll/index?activityId=${shareData.value.activityId}&shareRecordId=${shareData.value.shareRecordId}`
  } else if (shareData.value.activityTypeCode === 1) {
    path = `/pages/activity/group/index?activityId=${shareData.value.activityId}&shareRecordId=${shareData.value.shareRecordId}`
  }

  const params = {
    title: shareData.value.title,
    path, // 路径+参数直接拼接到 path
    imageUrl: shareData.value.imageUrl,
  }

  return {
    ...params,
  }
})
onShareTimeline(() => {
  return {
    title: shareData.value.title,
    query: `shareRecordId=${shareData.value.shareRecordId}&activityId=${shareData.value.activityId}`,
    imageUrl: shareData.value.imageUrl,
  }
})
const shareTimeLine = () => {
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
}

// 获取活动列表
const getActivityList = async (flag = false) => {
  if (flag) {
    currentPage.value = 1
    recordItems.value = []
  }
  uni.showLoading()
  const { items, finished } = await getMpActivityRecordAPI({
    cityId: currentCityId.value,
    pageIndex: currentPage.value,
    pageSize: 10,
    keyword: searchKey.value,
  })
  console.log(items, finished, 'getActivityList=>>>items,finished')

  recordItems.value = recordItems.value.concat(items)
  isFinished.value = finished
  uni.hideLoading()
}

const searchList = () => {
  getActivityList(true)
}
onPullDownRefresh(async () => {
  await getActivityList(true)
  setTimeout(() => {
    uni.stopPullDownRefresh()
  }, 500)
})
const toDetail = (item: MpActivityRecordResponse) => {
  let baseUrl = ''
  switch (item.activityTypeCode) {
    case 1:
      // 拼团
      baseUrl = '/pages/activity/group/index'
      break
    case 2:
      // 报名
      baseUrl = '/pages/activity/enroll/index'
      break
    case 3:
      // 抽奖
      baseUrl = '/pages/activity/prize/index'

      break
    case 4:
      // 投票
      baseUrl = '/pages/activity/vote/index'
      break
    default:
      break
  }
  uni.navigateTo({
    url: baseUrl + '?activityId=' + item.activityId + '&shareRecordId=' + shareData.value.shareRecordId,
  })
}

const popup = ref<any>(null)
const sharePopup = ref<any>(null)
// 获取二维码
const getQrCode = async (item: any, type = 1) => {
  if (!item.canShared)
    return uni.showToast({
      title: '当前活动不可分享',
      icon: 'none',
    })
  shareData.value.activityTypeCode = item.activityTypeCode
  shareData.value.title = item.title
  shareData.value.activityId = item.id

  if (type === 1) {
    const file: any = await getActivityPosterHandleUrl(item.id)
    if (file.code === 2000) {
      qrCodeUrl.value = file.data.message
    }
    popup.value.open()
  } else {
    const res: any = await getActivityInfoCodeHandle(item.id)
    if (res.code === 2000) {
      shareData.value.imageUrl = res.data.activityCoverPictureUrl
      shareData.value.shareRecordId = res.data.shareRecordId
    }
    sharePopup.value.open()
  }
}
// ArrayBuffer转base64
const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
  return uni.arrayBufferToBase64(buffer)
}
//分享弹窗
const shareToolsPopupFlag = ref(false)

onReachBottom(() => {
  if (!isFinished.value) {
    currentPage.value++
    getActivityList()
  }
})
onShow(async () => {
  const { cityId, cityName } = await getLocation()
  if (cityId) {
    currentCity.value = cityName
    currentCityId.value = cityId
    getActivityList(true)
  } else {
    // todo 缺省
  }
})
onLoad((options: any) => {
  if (options.activityId) {
    uni.reLaunch({
      url: `/pages/activity/group/index?activityId=${options.activityId}&shareRecordId=${options.shareRecordId}`,
    })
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

.popup-shares {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 5rpx;
}

.share-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0;
  font-size: 24rpx;

  text {
    color: #fff;
  }
}

.sharePopup {
  background-color: #fff;
  margin: auto;
  width: 640rpx;
  box-sizing: border-box;
  padding: 36rpx 64rpx 64rpx;
  position: relative;
  border-radius: 32rpx;

  .close {
    width: 32rpx;
    position: absolute;
    top: 40rpx;
    right: 30rpx;

    .img {
      width: 100%;
    }
  }

  .title {
    font-size: 34rpx;
    color: #0d0919;
    text-align: center;
  }

  .list {
    padding: 64rpx 0 80rpx;
    display: flex;
    gap: 70rpx;

    .item {
      flex: 1;
      padding: 16rpx 0;
      border-radius: 4rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8rpx;

      .icon {
        width: 60rpx;

        .img {
          width: 100%;
        }
      }

      .text {
        font-size: 24rpx;
        color: #4d4b53;
        line-height: 1;
      }

      &:nth-child(1) {
        background-color: #f7fcf5;
      }

      &:nth-child(2) {
        background-color: #fffaf6;
      }
    }
  }

  .cancel {
    width: 100%;
    background-color: #edebf2;
    border-radius: 36rpx;
    height: 72rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 34rpx;
    color: #4d4b53;
  }
}
</style>
