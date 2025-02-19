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

    <view class="activity-list">
      <view class="activity-item" v-for="item in activityList" :key="item.id">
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
        </view>
        <view class="activity-actions">
          <view class="btn-qrcode" @click="getQrCode(item.id)">活动二维码</view>
          <view class="btn-share" @click="shareToolsPopupFlag = true">分享</view>
        </view>
      </view>
    </view>
    <view>
      <uni-popup type="center" ref="popup" :safe-area="false">
        <view class="popup-content">
          <view class="popup-title">请扫描二维码</view>
          <view class="popup-qrcode"></view>
        </view>
        <view class="popup-share">
          <button open-type="share" class="share-item" @click="shareToWechat">
            <image src="@/assets/images/pyq.svg" style="width: 100rpx; height: 100rpx" />
            <text>微信</text>
          </button>
          <button class="share-item" @click="shareTopuq">
            <image src="@/assets/images/wx.svg" style="width: 100rpx; height: 100rpx" />
            <text>朋友圈</text>
          </button>
          <button class="share-item" @click="saveToLocal">
            <image src="@/assets/images/up.svg" style="width: 100rpx; height: 100rpx" />
            <text>保存到本地</text>
          </button>
        </view>
      </uni-popup>
    </view>

    <ShareToolsPopup :shareToolsPopupFlag="shareToolsPopupFlag" @close="shareToolsPopupFlag = false"></ShareToolsPopup>
    <SharePopup ref="sharePopupRef" />
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import SharePopup from '@/components/SharePopup.vue'
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import ShareToolsPopup from '@/components/ShareToolsPopup/index.vue'

const currentCity = ref('淮北市')
const searchKey = ref('')
const activityList = ref<any[]>([
  {
    id: 1,
    title:
      '活动1活动1活动1活动1活动1活动1活动1活活动1活动1活动1活动1活动1活动1活动1活活动1活动1活动1活动1活动1活动1活动1活',
    image: 'https://www.baidu.com/img/flexible/logo/pc/result.png',
    price: 100,
    location: '淮北市',
  },
  {
    id: 2,
    title: '活动2活动1活动1活动1活动1活动1活动1活动1',
    image: 'https://www.baidu.com/img/flexible/logo/pc/result.png',
    price: 100,
    location: '淮北市',
  },
])

const saveToLocal = () => {
  uni.downloadFile({
    url: 'https://www.baidu.com/img/flexible/logo/pc/result.png',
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

const shareToWechat = () => {
  console.log('分享到微信')
  onShareAppMessage(() => {
    return {
      title: '分享到微信',
      path: '/pages/index/index',
    }
  })
}

const shareTopuq = () => {
  console.log('分享到朋友圈')
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
}

// 获取活动列表
const getActivityList = async () => {}
const popup = ref<any>(null)
// 获取二维码
const getQrCode = (id: string) => {
  popup.value.open()
}

// 分享活动
const shareActivity = (item: any) => {
  // uni.share({
  //     provider: 'weixin',
  //     scene: 'WXSceneSession',
  //     type: 0,
  //     title: item.title,
  //     success: function () {
  //         console.log('分享成功')
  //     }
  // })
}

//分享弹窗
const shareToolsPopupFlag = ref(false)

onMounted(() => {
  getActivityList()
})
</script>

<style lang="scss" scoped>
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
    height: 274rpx;
    padding: 28rpx 16rpx 10rpx 16rpx;

    .activity-item {
      margin-bottom: 20rpx;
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
          // width: 172rpx;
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
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0;
  font-size: 24rpx;

  text {
    color: #fff;
  }
}
</style>
