<template>
  <view class="group-activity">
    <view class="group-activity-header">
      <view class="city-select">
        <text>{{ currentCity }}</text>
      </view>
      <view class="search-box">
        <uni-icons type="search" size="24" color="#8B6EF9"></uni-icons>
        <input type="text" v-model="searchKey" placeholder="活动名称" />
      </view>
    </view>

    <view class="activity-list" v-if="activityList.length > 0">
      <view class="activityItemContainer" v-for="item in filterData" :key="item.id">
        <view class="activity-item" @click="toDetail(item)">
          <view class="activity-content">
            <view class="activity-img-box">
              <image class="activity-img" :src="item.image" style="width: 132rpx; height: 132rpx; margin-right: 20rpx">
              </image>
            </view>
            <view class="activity-content-info">
              <view class="activity-title">{{ item.title }}</view>
              <view class="activity-info">
                <view>
                  <view class="price">
                    <text class="symbol">¥</text>
                    <text class="number">{{ item.price }}</text>
                  </view>
                  <view class="location">
                    <image src="@/assets/icons/dizhi_icon.svg" style="width: 20rpx; height: 20rpx; margin-right: 10rpx">
                    </image>
                    <text style="font-size: 20rpx">{{ item.location }}</text>
                  </view>
                </view>
                <view>
                  <view class="prices">
                    <text class="symbol">¥</text>
                    <text class="number">{{ item.price }}</text>
                  </view>
                  <view class="location">
                    <text style="color: #5c5869">{{ '分佣价格' }}</text>
                  </view>
                </view>
              </view>
            </view>
            <view> </view>
          </view>
          <view class="activity-actions">
            <view class="btn-qrcode" @click.stop="getQrCode(item)">活动二维码</view>
            <view class="btn-share" @click.stop="getQrCode(item, 2)">分享</view>
          </view>
          <view class="share-records">
            <view class="share-stats">
              <text class="li">分享{{ item.shareCount }}次</text>
              <text class="li">成交{{ item.dealCount }}次</text>
              <text class="li">分享佣金 ¥{{ item.commission }}</text>
            </view>
            <view class="expand-btn" @click.stop="toggleRecords(item)">
              {{ item.showRecords ? '收起分享记录' : '展开查看分享记录' }}
              <uni-icons :type="item.showRecords ? 'top' : 'bottom'" size="12"></uni-icons>
            </view>
          </view>

          <!-- <view class="share-list" v-if="item.showRecords"> -->
        </view>
        <view :class="['share-list', { active: item.showRecords }]">
          <view class="share-item" v-for="record in item.shareRecords" :key="record.id">
            <view class="user-info">
              <image :src="record.avatar" class="avatar" />
              <view class="user-detail">
                <text class="username">{{ record.username }}</text>
                <text class="time">{{ record.time }}</text>
              </view>
            </view>
            <text class="status">{{ record.status }}</text>
          </view>
        </view>
      </view>
    </view>
    <view class="empty" v-else>  暂无分享记录~</view>
    <view>
      <uni-popup type="center" ref="popup" :safe-area="false">
        <view class="popup-content">
          <view class="popup-title">请扫描二维码</view>
          <view class="popup-qrcode">
            <img :src="qrCodeUrl" alt="" class="qrcode" v-if="qrCodeUrl" />
          </view>
        </view>
        <view class="popup-share">
          <button open-type="share" class="share-item" style="flex-direction: column">
            <image src="@/assets/images/pyq.svg" style="width: 100rpx; height: 100rpx" />
            <text>微信</text>
          </button>
          <button class="share-item" @click="shareTopuq" style="flex-direction: column">
            <image src="@/assets/images/wx.svg" style="width: 100rpx; height: 100rpx" />
            <text>朋友圈</text>
          </button>
          <button class="share-item" @click="saveToLocal" style="flex-direction: column">
            <image src="@/assets/images/up.svg" style="width: 100rpx; height: 100rpx" />
            <text>保存到本地</text>
          </button>
        </view>
      </uni-popup>
    </view>
    <ShareToolsPopup
      :shareToolsPopupFlag="shareToolsPopupFlag"
      :shareData="shareData"
      @close="shareToolsPopupFlag = false"
    ></ShareToolsPopup>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import ShareToolsPopup from '@/components/ShareToolsPopup/index.vue'
import {
  apiHomeCityPoint,
  distributionShareRecordHandle,
  getActivityQRCodeHandle,
  getActivityRecordsHandle,
} from '@/api/activity'

const currentCity = ref('')
const searchKey = ref('')
const activityList = ref<any[]>([])

const filterData = computed(() => {
  if (searchKey.value) {
    return activityList.value.filter((item) => {
      return item.title.includes(searchKey.value)
    })
  } else {
    return activityList.value
  }
})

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
const shareTopuq = () => {
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
}

const currentPage = ref(1)
const finished = ref(true)

// 获取活动列表
const getActivityList = async () => {
  const res: any = await distributionShareRecordHandle({
    pageIndex: currentPage.value,
    pageSize: 10,
  })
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
// 获取二维码
const getQrCode = async (item: any, type = 1) => {
  if (item.canShared)
    return uni.showToast({
      title: '活动已结束',
      icon: 'none',
    })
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
    shareToolsPopupFlag.value = true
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
const shareToolsPopupFlag = ref(false)

// 切换分享记录显示状态
const toggleRecords = async (item: any) => {
  if (!item.showRecords) {
    const res: any = await getActivityRecordsHandle(item.id)
    if (res.code === 2000) {
      console.log(res)
      item.shareRecords = res.data.items.map((e: any) => {
        return {
          id: e.customerAvatarUrl,
          username: e.customerName,
          avatar: e.avatar,
          time: e.latestViewTime,
          status: e.transacted ? '已购买' : '未购买',
        }
      })
    }
  }
  item.showRecords = !item.showRecords
}

const getCity = async () => {
  const location = {
    lat: 0,
    lng: 0,
  }
  uni.getLocation({
    type: 'wgs84',
    success: (res) => {
      location.lat = res.latitude
      location.lng = res.longitude
    },
  })

  const res: any = await apiHomeCityPoint({
    ...location,
  })
  if (res.code === 2000) {
    currentCity.value = res.data.cityName
  }
}
onLoad((options: any) => {
  if (options.activityId) {
    uni.navigateTo({
      url: `/pages/activity/group/index?activityId=${options.activityId}&shareRecordId=${options.shareRecordId}`,
    })
  }
  getCity()
  getActivityList()
})
</script>

<style lang="scss" scoped>
.empty {
  padding-top: 10vh;
  text-align: center;
  font-size: 28rpx;
}
.group-activity {
  min-height: 100vh;
  background: #faf8fe;
  padding: 20rpx;

  .group-activity-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &-header {
    .city-select {
      display: flex;
      align-items: center;
      font-size: 28rpx;
      margin-right: 16rpx;
    }

    .search-box {
      flex: 1;
      display: flex;
      align-items: center;
      height: 80rpx;
      padding: 0 20rpx;
      background: #f7f7f7;
      border-radius: 40rpx;
      border: 1rpx solid #8b6ef9;

      input {
        flex: 1;
        margin-left: 10rpx;
        font-size: 28rpx;
      }
    }
  }

  .activity-list {
    // height: 274rpx;
    padding: 28rpx 16rpx 10rpx 16rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;

    .activity-item {
      padding: 20rpx;
      background: #fff;
      border-radius: 12rpx;

      .activity-img {
        width: 200rpx;
        height: 200rpx;
        border-radius: 8rpx;
      }

      .activity-content {
        display: flex;
        flex: 1;
        margin-left: 20rpx;
        padding-bottom: 12rpx;
        border-bottom: 2rpx solid #f6f3ff;

        .activity-title {
          font-size: 28rpx;
          font-weight: bold;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .activity-content-info {
          flex: 1;
        }

        .activity-info {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .price {
            color: #8b6ef9;

            .symbol {
              font-size: 32rpx;
            }

            .number {
              font-size: 32rpx;
              font-weight: bold;
            }
          }

          .prices {
            margin-top: 20rpx;
            color: #f8ca14;

            .symbol {
              font-size: 24rpx;
            }

            .number {
              font-size: 24rpx;
            }
          }

          .location {
            display: flex;
            align-items: center;
            color: #666;
            font-size: 24rpx;
          }
        }
      }

      .activity-actions {
        display: flex;
        justify-content: space-between;
        margin-top: 12rpx;

        view {
          width: 175rpx;
          height: 52rpx;
          margin-left: 20rpx;
          padding: 0 30rpx;
          line-height: 52rpx;
          font-size: 24rpx;
          border-radius: 30rpx;
          text-align: center;

          &.btn-qrcode {
            color: #fff;
            background: #8a7bff;
          }

          &.btn-share {
            color: #fff;
            background: #8a7bff;
          }
        }
      }
    }
  }
}

.popup-content {
  width: 584rpx;
  height: 700rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 56rpx 40rpx 50rpx 40rpx;
  color: #13111a;
  font-size: 36rpx;

  .popup-title {
    color: #13111a;
    font-size: 36rpx;
    text-align: center;
    font-weight: 600;
    padding-bottom: 40rpx;
  }

  .popup-qrcode {
    width: 504rpx;
    height: 504rpx;
    background: #e4e4e4;
    .qrcode {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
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
</style>
