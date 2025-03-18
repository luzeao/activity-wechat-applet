<template>
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <view style="position: relative">
        <view
          class="video"
          v-if="
            details.activityStateCode !== ActivityStateEnums.Ended &&
            details.activityStateCode !== ActivityStateEnums.Unpublished
          "
        >
          <view class="video-box" v-if="hasBackgroundMusic" @click="changeStateMusic">
            <image :class="['img', { active: musicActive }]" src="@/assets/icons/music.png"> </image>
            <view class="text">{{ musicActive ? '播放中' : '已暂停' }}</view>
          </view>
        </view>
        <view class="end" v-else
          >活动已{{ details.activityStateCode === ActivityStateEnums.Unpublished ? '下架' : '结束' }}</view
        >

        <swiper class="swiperbox" :indicator-dots="true" :interval="3000" :autoplay="true" :circular="true">
          <swiper-item v-for="(item, index) in bannerPictures" :key="index">
            <image :src="item.pictureUrl" alt="" style="width: 100%; height: 488rpx" mode="aspectFit"></image>
          </swiper-item>
        </swiper>
        <view class="banner">
          <image class="bg" src="@/assets/images/time_bg.svg" mode="widthFix" v-if="newTime.time >= 0" />
          <image class="bg" src="@/assets/images/time_bg_no.svg" mode="widthFix" v-else />
          <view class="bannerTag">
            <view class="info">
              <view class="peopleNum"> {{ details.requiredQuantity }}人成团 </view>
              <view class="price">
                <view class="new"><text class="small">￥</text>{{ details.activityPrice }}</view>
                <view class="old"> ￥{{ details.originalPrice }} </view>
              </view>
            </view>

            <view class="countDown" v-if="details.enabledActivityCountdown">
              <template v-if="newTime.time >= 0">
                <view class="label">距离活动结束</view>
                <view class="value">
                  <view class="time">{{ newTime.day }} </view>
                  天
                  <view class="time">{{ String(newTime.hours).padStart(2, '0') }}</view>
                  :
                  <view class="time">{{ String(newTime.minutes).padStart(2, '0') }}</view>
                  :
                  <view class="time">{{ String(newTime.seconds).padStart(2, '0') }}</view>
                </view>
              </template>
            </view>
          </view>
        </view>
      </view>

      <view class="content">
        <view class="details">
          <view class="title">{{ details.activityTitle }}</view>
          <view class="enableJoin">
            <view class="text type_1" v-if="details.onlyNew === true">老学员不可参加</view>
            <view class="text type_2" v-else>本活动老学员可参加</view>
          </view>
          <view class="tagList" v-if="details.activityTags?.length">
            <view class="tagItem" v-for="(item, key) in details.activityTags" :key="key">
              {{ item }}
            </view>
          </view>
          <view class="address">
            <image class="icon" src="@/assets/images/address_icon.svg" mode="widthFix" />
            <view class="text">{{ details.activityAddress }}</view>
          </view>
        </view>

        <view class="join" v-if="joinsList && joinsList.length > 0">
          <view class="header">
            <view class="title">这些人已拼，快快参与吧</view>
            <view class="findMore">
              查看全部
              <image class="icon" src="@/assets/images/right.svg" mode="widthFix" />
            </view>
          </view>
          <view class="list">
            <view class="item" v-for="(item, key) in joinsList" :key="key">
              <view class="info">
                <template v-if="item.involvedCustomerItems && item.involvedCustomerItems.length > 0">
                  <view class="avatar">
                    <div class="aItem" v-for="(e, i) in item.involvedCustomerItems" :key="i">
                      <image class="img" mode="aspectFill" :src="e.customerAvatar || header" v-if="e.customerAvatar" />
                      <view class="empty" v-else-if="e.customerName">{{ e.customerName[0] }}</view>
                    </div>
                  </view>
                </template>

                <template v-if="item.involvedCustomerItems && item.involvedCustomerItems.length > 0">
                  <view class="name">
                    <view class="nItem" v-for="(e, i) in item.involvedCustomerItems" :key="i">
                      <view class="text" v-if="i < 2">{{ e.customerName }}</view>
                    </view>
                  </view>
                </template>
              </view>
              <view class="toPay">
                <view v-if="item.remainingQuantity < item.requiredQuantity" class="numAndTime">
                  <view class="num">
                    <view v-if="calculateTimeLeft(item.endTime) != '已结束'" class="flex">
                      还差
                      <view class="value">
                        {{ item.remainingQuantity }}
                      </view>
                      人
                    </view>
                  </view>
                  <view class="time">{{ calculateTimeLeft(item.endTime) }}</view>
                </view>
                <view
                  :class="[
                    'payBtn',
                    {
                      disable:
                        details.activityStateCode === ActivityStateEnums.Ended ||
                        details.activityStateCode === ActivityStateEnums.Unpublished,
                    },
                  ]"
                  @click="handleClick('2', item.recordId)"
                  v-if="calculateTimeLeft(item.endTime) != '已结束'"
                >
                  直接拼
                </view>
              </view>
            </view>
          </view>
        </view>
        <view class="activityDetail">
          <view class="title" style="padding: 0 30rpx">活动详情</view>
          <view class="imgList">
            <image :src="item.pictureUrl" v-for="(item, index) in pictures" :key="index" mode="widthFix" class="img" />
          </view>
        </view>
      </view>
    </view>

    <view class="footer">
      <view class="actions">
        <view class="item" @click="sharePopup.open()">
          <image src="@/assets/activity/shouye_icon.png" alt="" class="img" mode="widthFix" />
          <view class="text">分享</view>
        </view>
      </view>
      <view class="btns">
        <view
          :class="[
            'btn',
            {
              disable:
                details.activityStateCode === ActivityStateEnums.Ended ||
                details.activityStateCode === ActivityStateEnums.Unpublished,
            },
          ]"
          @click="handleClick('3', '')"
          style="border-radius: 36rpx 0 0 36rpx"
        >
          <text class="text">原价购买</text>
          <text class="currency">￥</text>
          <text class="price"> {{ details.originalPrice }}</text>
        </view>
        <view
          :class="[
            'btn',
            {
              disable:
                details.activityStateCode === ActivityStateEnums.Ended ||
                details.activityStateCode === ActivityStateEnums.Unpublished,
            },
          ]"
          @click="handleClick('1', '')"
          style="border-radius: 0 36rpx 34rpx 0"
        >
          <text class="text">立即拼单</text>
          <text class="currency">￥</text>
          <text class="price"> {{ details.activityPrice }}</text>
        </view>
      </view>
    </view>
    <view
      class="beMember"
      @click="nextPage('/pages/expert/register/index?channel=' + details.recommendExpertChannel)"
      v-if="details.enableRecommendExpert"
    >
      <image class="img" src="https://oss.qieziyk.com/customer-applet/static/activity/redBag.svg" mode="widthFix" />
      <image
        class="close"
        src="@/assets/images/closeBag.svg"
        mode="widthFix"
        @click.stop="details.enableRecommendExpert = false"
      />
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
    <CustomAuth
      ref="customAuthorizeRef"
      @on-authorized="handleOnAuthorized"
      @on-cancel-login="hanldeOnClosed"
      @on-cancel-authorize="hanldeOnClosed"
      @on-login-failed="hanldeOnClosed"
      @on-authorize-failed="hanldeOnClosed"
      @onClosed="hanldeOnClosed"
    />
  </view>
</template>

<script setup lang="ts">
import header from '@/assets/activity/header.png'
import { ref, reactive, onUnmounted } from 'vue'
import { onUnload, onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { useAccountStore } from '@/stores'
import { getGroupBuyingActivityGroupRecordAPI, getGroupBuyingActivityInfoAPI } from '@/https/activity/group.buying'
import {
  getActivityBannerPictureRecordAPI,
  getActivityPictureRecordAPI,
  getActivityQRCodeSceneInfoAPI,
} from '@/https/activity'
import { ActivityStateEnums } from '@/types/enums.d'

const sharePopup = ref<any>(null)
const shareRecordId = ref<number>()
const customAuthorizeRef = ref()
const hasBackgroundMusic = ref(false)
const musicActive = ref(false)
let interval: any
const newTime = ref({ day: 0, hours: 0, minutes: 0, seconds: 0, time: 0 })
const bannerPictures = ref<any>([])
const pictures = ref<any>([])
const joinsList = ref<any>([])
const activityId = ref<number | string>()
const { checkLoginState, accountAuthorizeLogin } = useAccountStore()

const shareTimeLine = () => {
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
  sharePopup.value.close()
}
const handleGetPictures = async (activityId: any) => {
  const { items } = await getActivityPictureRecordAPI(activityId)
  pictures.value = items
}
const handleGetJoinList = async (activityId: any) => {
  const { items } = await getGroupBuyingActivityGroupRecordAPI(activityId)
  joinsList.value = items
}
const handleGetBannerPictures = async (activityId: any) => {
  const { items } = await getActivityBannerPictureRecordAPI(activityId)
  bannerPictures.value = items
}
const shareData = reactive({
  title: '',
  path: '',
  imageUrl: '',
})
const handleGetActivity = async (activityId: any) => {
  uni.showLoading({
    title: '加载中...',
  })
  try {
    const data = await getGroupBuyingActivityInfoAPI(activityId, shareRecordId.value)
    shareData.title = data.activityTitle
    shareData.path = '/pages/activity/group/index?activityId=' + activityId
    await handleGetBannerPictures(activityId)
    shareData.imageUrl = bannerPictures.value[0]?.pictureUrl || ''
    Object.assign(details, data)
    if (details.backgroundMusic) {
      initAudio(details.backgroundMusic)
      hasBackgroundMusic.value = true
    }
    // 计算剩余时间
    if (details.enabledActivityCountdown) {
      const formattedEndTime = details.endActivityDateTime.replace(/-/g, '/')
      let endTime = new Date(formattedEndTime).getTime()
      let nowTime = new Date().getTime()
      let time = endTime - nowTime

      //转成时分秒
      let day = Math.floor(time / (1000 * 60 * 60 * 24))
      let hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      let minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60))
      let seconds = Math.floor((time % (1000 * 60)) / 1000)

      newTime.value = { day, hours, minutes, seconds, time }
      // 每秒更新一次
      interval = setInterval(() => {
        time -= 1000
        day = Math.floor(time / (1000 * 60 * 60 * 24))
        hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60))
        seconds = Math.floor((time % (1000 * 60)) / 1000)
        newTime.value = { day, hours, minutes, seconds, time }
      }, 1000)
    }
  } catch (err) {
    uni.showToast({
      title: err?.msg || '网络错误，换个网络试试',
      icon: 'none',
    })
  } finally {
    uni.hideLoading()
  }
}
onUnload(() => {
  // 清除定时器
  clearInterval(interval)
})

const details = reactive<any>({
  title: '寒假班限时活动',
  info: [
    {
      icon: '',
      label: '',
      name: '安徽省淮北市淮濉溪县恒大名都西门江汉篮球馆',
    },
  ],
  tag: [
    {
      label: '分享有礼',
    },
    {
      label: '16课时',
    },
    {
      label: '活动标签',
    },
  ],
})
/**
 * 处理授权弹窗关闭
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}

const handleOnAuthorized = (type: string, recordId: number) => {
  hanldeOnClosed()
  const params = {
    activityId: activityId.value,
    shareRecordId: shareRecordId.value,
    payMent: type,
    originalPrice: details.originalPrice,
    activityPrice: details.activityPrice,
    recordId: recordId,
    activityType: 1,
    platformed: details.platformed,
    activityTitle: details.activityTitle,
    agencyName: details.agencyName,
    agencyLogo: details.agencyLogo,
    storeName: details.storeName,
    activityAddress: details.activityAddress,
    onlyNew: details.onlyNew,
  }
  uni.setStorageSync('activityOrderConfirmInfo', JSON.stringify(params))

  uni.navigateTo({
    url: `/pages/activity/orderConfirm/index`,
  })
}
const handleClick = async (type: string, recordId: number) => {
  if (
    details.activityStateCode === ActivityStateEnums.Ended ||
    details.activityStateCode === ActivityStateEnums.Unpublished
  )
    return
  const { isLogin, isMobile } = await checkLoginState()
  if (!isLogin) {
    customAuthorizeRef.value.showLoginPopup(true)
    return Promise.resolve()
  }
  if (!isMobile) {
    customAuthorizeRef.value.showAuthorizePopup()
    return Promise.resolve()
  }
  handleOnAuthorized(type, recordId)
}
const goHome = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}
// 计算倒计时
const calculateTimeLeft = (endTime: string) => {
  // 将 "yyyy-MM-dd HH:mm:ss" 转换为 "yyyy/MM/dd HH:mm:ss"
  const formattedEndTime = endTime.replace(/-/g, '/')
  const end = new Date(formattedEndTime).getTime()
  const now = new Date().getTime()
  const diff = end - now

  if (diff <= 0) {
    return '已结束'
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  return `还剩${days.toString().padStart(2, '0')}天${hours.toString().padStart(2, '0')}小时${minutes
    .toString()
    .padStart(2, '0')}分钟${seconds.toString().padStart(2, '0')}秒`
}

const getActivityId = async (sceneRecordId: any) => {
  const { activityId: id, shareRecordId: shareId } = await getActivityQRCodeSceneInfoAPI(sceneRecordId)

  activityId.value = id
  shareRecordId.value = shareId
}

let audio: any = {}
const initAudio = (src: string) => {
  audio = uni.createInnerAudioContext()
  audio.autoplay = true
  audio.src = src
  audio.onPlay(() => {})
  audio.onError((res: any) => {})
  musicActive.value = true
}
const changeStateMusic = () => {
  if (audio) {
    if (musicActive.value) {
      musicActive.value = false
      audio.pause()
    } else {
      musicActive.value = true
      audio.play()
    }
  }
}
const disposeAudio = () => {
  if (audio && hasBackgroundMusic.value) {
    audio.stop()
    audio.destroy()
    audio = null
    musicActive.value = false
  }
}

const nextPage = (url: string) => {
  uni.navigateTo({
    url,
  })
}

const init = async (scene: string, options: any) => {
  if (scene !== 'undefined') {
    await getActivityId(scene)
  }
  if (options.activityId) {
    activityId.value = options.activityId
  }
  accountAuthorizeLogin()
  handleGetActivity(activityId.value)
  handleGetPictures(activityId.value)
  handleGetJoinList(activityId.value)
}
onLoad((options: any) => {
  const scene = decodeURIComponent(options.scene)
  if (options.shareRecordId) {
    shareRecordId.value = options.shareRecordId
  }
  init(scene, options)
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
    query: `activityId=${activityId.value}`,
    imageUrl: shareData.imageUrl || '',
  }
})
onUnmounted(() => {
  disposeAudio()
})
</script>

<style setup lang="scss">
.beMember {
  width: 120rpx;
  position: relative;
  position: fixed;
  right: 20rpx;
  top: 80vh;

  .close {
    position: absolute;
    right: 0;
    top: 0;
    width: 20rpx;
    z-index: 2;
  }

  .img {
    width: 100%;
  }
}

.activity-view {
  position: relative;
}

.banner {
  height: 128rpx;
  width: 100%;
  position: relative;
  z-index: 2;

  .bg {
    width: 100%;
    height: 100%;
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: -1;
  }

  .bannerTag {
    width: 100%;
    height: 100%;
    display: flex;
    padding: 24rpx 28rpx;
    align-items: center;
    justify-content: space-between;

    .info {
      display: flex;
      flex-direction: column;
      gap: 14rpx;

      .peopleNum {
        font-size: 24rpx;
        color: #fff;
      }

      .price {
        display: flex;
        gap: 24rpx;
        align-items: flex-end;

        .new {
          color: #fff;
          display: flex;
          align-items: flex-end;
          font-weight: bold;
          font-size: 40rpx;

          .small {
            font-size: 20rpx;
            font-weight: normal;
          }
        }

        .old {
          font-size: 24rpx;
          color: #fff;
          text-decoration: line-through;
        }
      }
    }

    .countDown {
      display: flex;
      flex-direction: column;
      gap: 16rpx;

      .label {
        font-size: 24rpx;
        color: #6634b8;
      }

      .value {
        display: flex;
        align-items: center;
        font-size: 24rpx;
        color: #8041e6;
        gap: 8rpx;

        .time {
          width: 40rpx;
          height: 44rpx;
          border-radius: 4rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24rpx;
          color: #fff;
          background-color: #8041e6;
        }
      }
    }
  }
}

// 底部样式
.footer {
  padding: 15rpx 30rpx;
  padding-bottom: calc(15rpx + env(safe-area-inset-bottom));
  display: flex;
  justify-content: space-between;
  align-items: center;

  .actions {
    height: 72rpx;
    display: flex;
    align-items: center;
    margin-right: 36rpx;
    .item {
      display: flex;
      flex-direction: column;
      align-items: center;
      .img {
        width: 44rpx;
        display: block;
      }

      .text {
        font-size: 20rpx;
        color: #13111a;
      }
    }
  }

  .btns {
    flex: 1;
    display: flex;
    align-items: center;

    .btn {
      flex: 1;
      line-height: 44rpx;
      display: flex;
      padding: 14rpx 0;
      align-items: flex-end;
      justify-content: center;

      .text {
        font-size: 20rpx;
      }

      .currency {
        font-size: 24rpx;
      }

      .price {
        font-size: 32rpx;
      }

      &:nth-child(1) {
        background-color: rgba(128, 65, 230, 0.1);
        color: rgb(128, 65, 230);
      }

      &:nth-child(2) {
        background-color: rgb(128, 65, 230);
        color: #fff;
      }

      &.disable {
        background-color: #c5c5c5;
        color: #fff;
      }
    }
  }
}

// 内容区域
.content {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  background-color: #f8f7fa;

  .details {
    background-color: #fff;
    padding: 24rpx 30rpx;

    .title {
      color: #13111a;
      font-size: 32rpx;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .enableJoin {
      padding: 12rpx 0;
      display: flex;
      align-items: center;
      gap: 18rpx;

      .text {
        font-size: 24rpx;
        line-height: 32rpx;

        &.type_1 {
          color: #e48304;
        }

        &.type_2 {
          color: #13b108;
        }
      }
    }

    .address {
      display: flex;
      gap: 8rpx;
      align-items: flex-start;

      .icon {
        width: 24rpx;
        flex-shrink: 0;
      }

      .text {
        font-size: 20rpx;
        color: rgb(77, 75, 83);
      }
    }

    .tagList {
      display: flex;
      flex-wrap: wrap;
      gap: 8rpx;

      .tagItem {
        font-size: 20rpx;
        background-color: rgba(128, 65, 230, 0.1);
        padding: 0 22rpx;
        height: 48rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24rpx;
        color: #8041e6;
        border-radius: 40rpx;
      }
    }
  }

  .join {
    padding: 24rpx 30rpx;
    background-color: #fff;

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .title {
        font-size: 32rpx;
        color: #13111a;
      }

      .findMore {
        display: flex;
        align-items: center;
        gap: 12rpx;

        .text {
          font-size: 24rpx;
          color: #898495;
        }

        .icon {
          width: 24rpx;
        }
      }
    }

    .list {
      display: flex;
      padding-top: 40rpx;
      flex-direction: column;
      gap: 50rpx;

      .item {
        display: flex;
        justify-content: space-between;

        .info {
          display: flex;
          align-items: center;
          gap: 18rpx;

          .avatar {
            display: flex;
            align-items: center;
            gap: -22rpx;

            .aItem {
              .img {
                width: 52rpx;
                height: 52rpx;
                display: block;
              }

              .empty {
                width: 52rpx;
                height: 52rpx;
                background-color: #8041e6;
                color: #fff;
                display: flex;
                align-content: center;
                justify-content: center;
                border-radius: 50%;
                font-size: 28rpx;
              }
            }
          }

          .name {
            display: flex;
            align-items: center;
            gap: 4rpx;

            .nItem {
              .text {
                font-size: 28rpx;
                color: #13111a;
              }
            }
          }
        }

        .toPay {
          display: flex;
          align-items: center;
          gap: 16rpx;

          .numAndTime {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 10rpx;

            .num {
              font-size: 20rpx;
              color: #0d0919;
            }

            .time {
              font-size: 20rpx;
              color: #13111a;
            }
          }

          .payBtn {
            width: 122rpx;
            height: 48rpx;
            background-color: #8041e6;
            border-radius: 24rpx;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-size: 20rpx;
            &.disable {
              background-color: #c5c5c5;
            }
          }
        }
      }
    }
  }

  .activityDetail {
    display: flex;
    flex-direction: column;
    gap: 24rpx;
    padding: 24rpx 0;
    background-color: #fff;

    .title {
      font-size: 32rpx;
      color: #13111a;
    }

    .imgList {
      display: flex;
      flex-direction: column;
      align-items: center;
      .img {
        width: 100vw;
        display: block;
      }
    }
  }
}

.flex-1 {
  font-size: 32rpx;
  color: #13111a;
}

.flex-2 {
  font-size: 24rpx;
  color: #13111a;
  padding-top: 12rpx;
}

.info-list {
  display: flex;
  align-items: center;
}

.swiperbox {
  height: 488rpx;
}

.classwidth {
  width: 500rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.classwidth {
  width: 400rpx;

  .names-container {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    flex: 1;
  }
}

.end {
  width: 100%;
  height: 488rpx;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  background-color: #3e3b41;
  font-size: 72rpx;
  color: #e2e2e2;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
}

.video {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  z-index: 2;

  .video-box {
    width: 100rpx;
    height: 136rpx;
    border: 1px solid #999999;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.7);
    border-radius: 14rpx;
    .img {
      width: 64rpx;
      height: 64rpx;

      &.active {
        animation: rotate 5s linear infinite;
      }
    }
    .text {
      font-size: 20rpx;
      color: #13111a;
      margin-top: 16rpx;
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

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
