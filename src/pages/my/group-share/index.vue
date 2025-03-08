<template>
  <view class="group-activity">
    <view class="header">
      <view class="address" @click="handlerClickCity">
        <view class="icon">
          <image class="img" src="@/assets/images/address_2.svg" mode="widthFix" />
        </view>
        <view class="text">{{ currentCity }}</view>
      </view>
      <view class="search">
        <view class="icon">
          <image class="img" src="@/assets/images/search_icon.svg" mode="widthFix" />
        </view>
        <input class="input" type="text" v-model="searchKey" placeholder="活动名称" @input="searchList" />
      </view>
    </view>

    <view class="activity-list" v-if="activityList.length > 0">
      <view class="activity-item" v-for="item in activityList" :key="item.id" @click="toDetail(item)">
        <view class="body">
          <view class="imgBox">
            <image class="img" :src="item.image" mode="aspectFill" />
          </view>
          <view class="describe">
            <view class="title">{{ item.title }}</view>
            <view class="priceBox">
              <view class="price"> ￥{{ item.price }} </view>
              <view class="money">
                分佣价格
                <text class="value"> ￥{{ item.rebatePrice }} </text>
              </view>
            </view>
            <view class="location">
              <image class="icon" src="@/assets/images/address_icon.svg" mode="widthFix" />
              <text class="text">{{ item.location }}</text>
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
          <view class="share btn" @click.stop="toggleRecords(item)">
            <view class="icon">
              <image class="img" src="@/assets/images/time.svg" mode="widthFix" />
            </view>
            分享记录
          </view>
        </view>
      </view>
      <view style="width: 100%; text-align: center">{{ finished ? '已加载全部' : '正在加载中...' }}</view>
    </view>
    <view class="empty" v-else>
      <image :src="emptyImg" />
      <view>还没有分享任何东西</view>
    </view>
    <view>
      <uni-popup type="center" ref="popup" :safe-area="false">
        <view class="popup-content">
          <view class="popup-title">活动海报</view>
          <view class="popup-qrcode">
            <image :src="qrCodeUrl" mode="widthFix" class="qrcode" v-if="qrCodeUrl" />
          </view>
          <view class="close" @click="popup.close()">
            <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
          </view>
          <view class="popup-share">
            <button class="share-item" @click="saveToLocal">保存到本地</button>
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

    <uni-popup ref="shareRecordPopup" type="bottom" :safe-area="false">
      <view class="shareRecord">
        <view class="title">分享记录</view>
        <view class="close" @click="sharePopup.close()">
          <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
        </view>
        <view class="describe">
          <view class="item"> 分享{{ sharePopupData.shareQuantity }}次 </view>
          <view class="item"> 成交{{ sharePopupData.dealQuantity }}次 </view>
          <view class="item"> 分享佣金￥{{ sharePopupData.rebatePrice }} </view>
        </view>
        <view class="list">
          <view class="item" v-for="item in sharePopupData.shareRecords" :key="item.customerId">
            <view class="info">
              <view class="avatar">
                <image class="img" :src="item.customerAvatarUrl" mode="aspectFill" v-if="item.customerAvatarUrl" />
                <view class="avatarEmpty" v-else-if="item.customerName">{{ item.customerName[0] }}</view>
              </view>
              <view class="name">{{ item.customerName[0] }}</view>
            </view>
            <view class="time">{{ item.latestViewTime }}</view>
            <view :class="['status', { buy: item.transacted }]">{{
              item.transacted === true ? '已购买' : '未购买'
            }}</view>
          </view>
        </view>
      </view>
    </uni-popup>

    <!-- <ShareToolsPopup :shareToolsPopupFlag="shareToolsPopupFlag" :shareData="shareData"
      @close="shareToolsPopupFlag = false"></ShareToolsPopup> -->
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad, onPullDownRefresh, onReachBottom, onShow } from '@dcloudio/uni-app'
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { distributionShareRecordHandle, getActivityQRCodeHandle, getActivityRecordsHandle } from '@/api/activity'
import { useLocationStore } from '@/stores'
import emptyImg from '../static/images/share-empty.png'
const { getLocation } = useLocationStore()
const sharePopupData = ref<any>({}) //分享弹窗需要的数据
const currentCity = ref<string | null | undefined>('')
const searchKey = ref('')
const activityList = ref<any[]>([])
const currentCityId = ref<number>(0)

const saveToLocal = () => {
  uni.downloadFile({
    url: qrCodeUrl.value,
    success: (res) => {
      console.log(res, '00000000000')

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
const qrCodeUrl = ref<any>(null)
const searchList = () => {
  getActivityList(true)
}
const shareData = ref({
  title: '',
  imageUrl: '',
  shareRecordId: '',
  activityId: 0,
})
onShareAppMessage(() => {
  const params = {
    title: shareData.value.title,
    path:
      '/pages/activity/group/index?activityId=' +
      shareData.value.activityId +
      '&shareRecordId=' +
      shareData.value.shareRecordId,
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

const currentPage = ref(1)
const finished = ref(false)

// 获取活动列表
const getActivityList = async (flag = false) => {
  uni.showLoading()
  if (flag) {
    currentPage.value = 1
    finished.value = false
    activityList.value = []
  }
  const res: any = await distributionShareRecordHandle({
    cityId: currentCityId.value,
    pageIndex: currentPage.value,
    pageSize: 10,
  })
  uni.hideLoading()
  if (res.code === 2000) {
    activityList.value = res.data.items.map((item: any) => {
      return {
        id: item.activityId,
        title: item.activityTitle,
        image: item.activityCoverPictureUrl,
        price: item.activityPrice,
        location: '淮北市',
        showRecords: false,
        shareCount: item.shareQuantity || 0,
        dealCount: item.dealQuantity || 0,
        commission: item.shareRebateAmount || 0,
        activityTypeCode: item.activityTypeCode,
        rebatePrice: item.rebatePrice,
        canShared: item.canShared,
      }
    })
    finished.value = res.data.finished
  } else {
    // uni.showToast({
    //   title: res.msg,
    //   icon: 'none',
    // })
  }
}
const popup = ref<any>(null)
const sharePopup = ref<any>(null)
const shareRecordPopup = ref<any>(null)
// 获取二维码
const getQrCode = async (item: any, type = 1) => {
  if (!item.canShared) {
    return uni.showToast({
      title: '当前活动不可分享',
      icon: 'none',
    })
  }

  shareData.value.imageUrl = item.imageUrl
  shareData.value.title = item.title
  shareData.value.activityId = item.id
  const res: any = await getActivityQRCodeHandle(item.id)

  if (res.code === 2000) {
    qrCodeUrl.value = res.data.shareActivityQRCodePictureUrl
    shareData.value.shareRecordId = res.data.shareRecordId
  }
  if (type === 1) {
    popup.value.open()
  } else {
    sharePopup.value.open()
  }
}

const toDetail = (item: any) => {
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
    url: baseUrl + '?activityId=' + item.id + '&shareRecordId=' + shareData.value.shareRecordId,
  })
}
//分享弹窗
// const shareToolsPopupFlag = ref(false)

// 切换分享记录显示状态
const toggleRecords = async (item: any) => {
  sharePopupData.value = {
    ...item,
  }
  if (!item.showRecords) {
    const res: any = await getActivityRecordsHandle(item.id)
    if (res.code === 2000) {
      sharePopupData.value.shareRecords = res.data.items
    }
  }
  if (sharePopupData.value.shareRecords && sharePopupData.value.shareRecords.length > 0) {
    shareRecordPopup.value.open()
  } else {
    uni.showToast({
      title: '暂无分享记录',
      icon: 'none',
    })
  }
}

const handlerClickCity = () => {
  uni.navigateTo({
    url: '/pages/index/city-select',
  })
}

onShow(async () => {
  const { cityId, cityName } = await getLocation()
  if (cityId) {
    currentCity.value = cityName
    currentCityId.value = cityId
    getActivityList(true)
  } else {
    activityList.value = []
  }
})
onReachBottom(async () => {
  if (!finished.value) {
    currentPage.value += 1
    getActivityList()
  }
})
onPullDownRefresh(async () => {
  getActivityList(true)
  setTimeout(() => {
    uni.stopPullDownRefresh()
  }, 500)
})
onLoad((options: any) => {
  if (options.activityId) {
    uni.navigateTo({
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
  image {
    width: 220rpx;
    height: 200rpx;
    margin-bottom: 46rpx;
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

          &:not(:last-child) {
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
  padding: 40rpx 28rpx 64rpx;
  background: #fff;
  border-radius: 32rpx;
  position: relative;

  .close {
    position: absolute;
    width: 32rpx;
    top: 40rpx;
    right: 48rpx;

    .img {
      width: 100%;
      display: block;
    }
  }

  .popup-title {
    color: #0d0919;
    font-size: 34rpx;
    text-align: center;
    padding-bottom: 28rpx;
  }

  .popup-qrcode {
    width: 584rpx;
    background: #eaeaea;
    margin-top: 28rpx;
    margin-bottom: 68rpx;

    .qrcode {
      width: 100%;
      display: block;
    }
  }

  .popup-share {
    display: flex;
    justify-content: center;

    .share-item {
      width: 320rpx;
      height: 72rpx;
      border-radius: 36rpx;
      background-color: #8041e6;
      color: #fff;
      font-size: 34rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}

.popup-share {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 40rpx;
}

.popup-shares {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 5rpx;
}

.share-item {
  display: flex;
  justify-content: center;

  align-items: center;
  margin: 0;
  font-size: 24rpx;

  text {
    color: #fff;
  }
}

.share-records {
  border-top: 2rpx solid #f6f3ff;
  margin-top: 12rpx;
  padding-top: 16rpx;
  // height: 118rpx;

  .share-stats {
    display: flex;
    justify-content: space-between;
    color: #5c5869;
    font-size: 24rpx;
    // margin-bottom: 20rpx;
    position: relative;

    .li {
      &:nth-child(2) {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
      }
    }
  }

  .expand-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24rpx;
    padding: 20rpx 0 0;
    color: #5c5869;

    .uni-icons {
      margin-left: 8rpx;
    }
  }
}

.share-list {
  max-height: 0;
  overflow: hidden;
  transition: all 0.3s ease;
  background-color: #faf8fe;
  display: flex;
  flex-direction: column;
  gap: 12rpx;

  &.active {
    max-height: 100vh;
    margin-top: 12rpx;
  }

  .share-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx 28rpx;
    border-bottom: 1rpx solid #f6f3ff;
    height: 164rpx;
    border-radius: 12rpx;
    background-color: #fff;

    .user-info {
      display: flex;
      align-items: center;

      .avatar {
        width: 104rpx;
        height: 104rpx;
        border-radius: 50%;
        margin-right: 20rpx;
      }

      .user-detail {
        display: flex;
        flex-direction: column;

        .username {
          font-size: 32rpx;
          color: #333;
        }

        .time {
          font-size: 28rpx;
          color: #999;
          margin-top: 8rpx;
        }
      }
    }

    .status {
      font-size: 28rpx;
      color: #666;
    }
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

.shareRecord {
  border-radius: 16rpx 16rpx 0 0;
  background-color: #fff;
  width: 100%;
  position: relative;
  bottom: 0;
  padding: 0 20rpx;

  .close {
    width: 32rpx;
    position: absolute;
    top: 40rpx;
    right: 16rpx;

    .img {
      width: 100%;
    }
  }

  .title {
    font-size: 36rpx;
    text-align: center;
    padding: 40rpx 0 48rpx;
    color: #13111a;
  }

  .describe {
    background-color: rgb(242, 236, 253);
    border-radius: 4rpx;
    display: flex;
    justify-content: space-between;
    padding: 0 20rpx;
    height: 96rpx;
    align-items: center;

    .item {
      font-size: 28rpx;
      color: #8041e6;
    }
  }

  .list {
    margin-top: 6rpx;
    display: flex;
    flex-direction: column;
    padding-bottom: calc(62rpx + env(safe-area-inset-bottom));

    .item {
      padding: 24rpx 0;
      display: flex;
      border-bottom: 2rpx solid #f5f5f5;
      box-sizing: border-box;
      justify-content: space-between;
      align-items: center;

      .info {
        display: flex;
        align-items: center;
        gap: 12rpx;

        .avatar {
          width: 72rpx;
          height: 72rpx;

          .img {
            width: 100%;
            height: 100%;
          }

          .avatarEmpty {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background-color: #8041e6;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }

        .name {
          font-size: 28rpx;
          color: rgb(19, 17, 26);
        }
      }

      .time {
        font-size: 24rpx;
        color: #13111a;
      }

      .status {
        font-size: 24rpx;
        color: #fea347;

        &.buy {
          color: #58bf39;
        }
      }
    }
  }
}
</style>
