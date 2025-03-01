<template>
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <view style="position: relative; height: 488rpx">
        <view class="video">
          <image
            :class="['img', { active: musicActive }]"
            src="@/assets/images/music.svg"
            mode="widthFix"
            @click="changeStateMusic"
            v-if="hasBackgroundMusic"
          >
          </image>
        </view>
        <swiper class="swiperbox" :indicator-dots="true" circular :autoplay="true" :interval="3000" :duration="3000">
          <swiper-item v-for="(item, index) in bannerPictures" :key="index">
            <image :src="item.pictureUrl" alt="" style="width: 100%; height: 100%" mode="aspectFit"></image>
          </swiper-item>
        </swiper>
        <view class="banner">
          <view class="banner-tag flex items-center justify-between">
            <view style="padding-left: 32rpx">
              <view class="price-group flex gap-8" style="margin-bottom: 16rpx">
                <view style="font-size: 36rpx; color: white">￥{{ details.activityPrice }}</view>
                <view
                  style="
                    color: #bab7d4;
                    font-size: 24rpx;
                    padding-top: 6rpx;
                    padding-left: 6rpx;
                    text-decoration: line-through;
                  "
                >
                  ￥{{ details.originalPrice }}</view
                >
              </view>
              <view
                style="
                  background: #e31a36;
                  width: 150rpx;
                  height: 40rpx;
                  font-size: 28rpx;
                  border-radius: 4rpx 4rpx 4rpx 4rpx;
                  text-align: center;
                "
              >
                {{ details.requiredQuantity }}人成团
              </view>
            </view>

            <view style="padding-right: 32rpx" v-if="details.enabledActivityCountdown">
              <template v-if="newTime.time >= 0">
                <view style="margin-bottom: 16rpx; color: #dfdcf6; font-size: 24rpx">距离活动结束</view>
                <view class="flex justify-around">
                  <view class="time-box">{{ newTime.day }} </view>
                  <span style="font-size: 24rpx; padding: 2px 8rpx">天</span>

                  <view class="time-box">{{ String(newTime.hours).padStart(2, '0') }}</view>
                  :
                  <view class="time-box">{{ String(newTime.minutes).padStart(2, '0') }}</view>
                  :
                  <view class="time-box">{{ String(newTime.seconds).padStart(2, '0') }}</view>
                </view>
              </template>
            </view>
          </view>
        </view>
      </view>

      <view class="content">
        <view class="details">
          <view class="details-top">
            <view class="flex">
              <view class="flex-1 title">{{ details.activityTitle }}</view>
              <!-- <img @click="showShare" src="../assets/shouye_icon.png" alt="" style="width: 48rpx; height: 48rpx" /> -->
            </view>

            <view class="enableJoin">
              <view class="text type_1" v-if="details.onlyNew === true">老学员不可参加</view>
              <view class="text type_2" v-else>本活动老学员可参加</view>
            </view>

            <view class="tag-list flex gap-8" v-if="details.activityTags?.length">
              <view class="tag-li" v-for="(item, key) in details.activityTags" :key="key">
                {{ item }}
              </view>
              <!-- <view v-else>
                <view class="tag-list">暂无标签</view>
              </view> -->
            </view>
            <view class="info-list" style="font-size: 12px">
              <image
                src="../assets/dizhi_icon.png"
                mode="widthFix"
                style="margin-right: 5rpx; width: 24rpx; height: 24rpx"
              >
              </image>
              <view class="name">{{ details.activityAddress }}</view>
            </view>
          </view>

          <view class="join-group" style="padding: 16rpx 0" v-if="joinsList.length > 0">
            <view
              class="top flex items-center justify-between"
              style="height: 50rpx; font-size: 14px; margin-bottom: 40rpx"
            >
              <view class="flex-1">这些人已拼，快快参与吧</view>
              <view class="flex-2"
                >查看全部
                <uni-icons type="right" size="12"></uni-icons>
              </view>
            </view>
            <view class="join-list">
              <view
                class="join-li flex items-center justify-between"
                :style="{
                  height: '52rpx',
                  marginBottom: joinsList.length > 1 && key !== joinsList.length - 1 ? '52rpx' : '0',
                }"
                v-for="(item, key) in joinsList"
                :key="key"
              >
                <view>
                  <view class="flex gap-8 classwidth">
                    <image
                      :src="item?.involvedCustomerItems?.[0]?.customerAvatar || header"
                      mode="widthFix"
                      style="width: 52rpx; height: 52rpx; border-radius: 50%"
                    ></image>
                    <image
                      v-if="item?.involvedCustomerItems?.[1]"
                      :src="item?.involvedCustomerItems[1].customerAvatar || header"
                      mode="widthFix"
                      style="width: 52rpx; height: 52rpx; border-radius: 50%"
                    ></image>
                    <view class="names-container">
                      <text v-for="(i, key) in item?.involvedCustomerItems || []" :key="key">
                        {{ i?.customerName }}{{ key !== (item?.involvedCustomerItems?.length || 0) - 1 ? '、' : '' }}
                      </text>
                    </view>
                  </view>
                </view>
                <view class="flex items-center gap-8" style="font-size: 24rpx">
                  <view v-if="item.remainingQuantity < item.requiredQuantity">
                    <view class="flex justify-end">
                      <view v-if="calculateTimeLeft(item.endTime) != '已结束'" class="flex">
                        还差
                        <view style="color: red">
                          {{ item.remainingQuantity }}
                        </view>
                        人
                      </view>
                    </view>
                    <view style="font-size: 20rpx">{{ calculateTimeLeft(item.endTime) }}</view>
                  </view>
                  <view
                    @click="handleClick('2', details.activityQuota, item.recordId, item.remainingQuantity)"
                    style="height: 100%; background: red; color: white; padding: 8rpx 16rpx; text-align: center"
                    v-if="calculateTimeLeft(item.endTime) != '已结束'"
                  >
                    直接拼
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>

        <view class="image-list">
          <view class="title" style="font-size: 32rpx; padding-bottom: 32rpx">活动详情</view>
          <view class="image-li" v-for="(item, index) in pictures" :key="index">
            <image :src="item.pictureUrl" alt="" mode="widthFix" class="img" />
          </view>
        </view>
      </view>
    </view>

    <view class="footer flex justify-between items-center" style="padding: 16rpx">
      <view class="actions-left flex">
        <view class="icon-group flex flex-col" @click="goHome">
          <img src="../assets/shouyeicon.png" alt="" class="img" />

          <view>首页</view>
        </view>
        <view class="icon-group flex flex-col" @click="showShare">
          <img src="../assets/shouye_icon.png" alt="" class="img" />
          <view>分享</view>
        </view>
      </view>
      <view class="flex flex-1">
        <view class="btn left" @click="handleClick('3', details.originalPrice, '', details.requiredQuantity)">
          原价购买(￥{{ details.originalPrice }})
        </view>
        <view class="btn right" @click="handleClick('1', details.activityPrice, '', details.requiredQuantity)">
          立即拼单(￥{{ details.activityPrice }})
        </view>
      </view>
    </view>
    <view
      class="beMember"
      @click="nextPage('/pages/my/platformEnter/index?channel=' + details.recommendExpertChannel)"
      v-if="details.enableRecommendExpert"
    >
      达人
    </view>
    <share-popup ref="sharePopupRef" :shareData="shareData" />
  </view>
</template>

<script setup lang="ts">
import header from '../assets/header.png'
import { checkAndGetUserInfo } from '@/utils/user'
import SharePopup from '@/components/SharePopup.vue'
/**
 * 拼团活动详情
 */
import { ref, reactive, onUnmounted } from 'vue'
import { onUnload, onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import {
  getGroupBuyActivityInfo,
  getGroupBuyActivityPictures,
  getGroupBuyActivityBannerPictures,
  getGroupBuyActivityGroupRecords,
  // getGroupBuyActivityRegistration,
  // getGroupBuyActivityRegistrationinvolved,
  // getGroupBuyActivityRegistrationoriginal,
} from '@/api/group'
import { getActivityBySceneHandle } from '@/api/activity'
import { useActivityStore } from '@/stores/activity'
// import { storeToRefs } from 'pinia'
// import { payment } from '@/utils/common'
// 显示分享弹窗

const shareRecordId = ref(null)

const sharePopupRef = ref()
const showShare = () => {
  sharePopupRef.value.open()
}
const useStore = useActivityStore()

const hasBackgroundMusic = ref(false)
const musicActive = ref(false)

let interval: any
const newTime = ref({ day: 0, hours: 0, minutes: 0, seconds: 0, time: 0 })
const bannerPictures = ref<any>([])
const pictures = ref([])
const joinsList = ref<any>([])
const handleGetPictures = async (activityId: any) => {
  const res: any = await getGroupBuyActivityPictures(activityId)
  pictures.value = res.data.items
  console.log(res.data.items, '图片')
}
const handleGetJoinList = async (activityId: any) => {
  const res: any = await getGroupBuyActivityGroupRecords(activityId)
  joinsList.value = res.data.items
  console.log(res.data.items, '拼团记录')
}
const handleGetBannerPictures = async (activityId: any) => {
  const res: any = await getGroupBuyActivityBannerPictures(activityId)
  bannerPictures.value = res.data.items
  console.log(res.data.items, 'banner图片')
}
const shareData = reactive({
  title: '',
  path: '',
  imageUrl: '',
})
const handleGetActivity = async (activityId: any) => {
  const res: any = await getGroupBuyActivityInfo(activityId)
  shareData.title = res.data.activityTitle
  shareData.path = '/pages/activity/group/index?activityId=' + activityId
  await handleGetBannerPictures(activityId)
  shareData.imageUrl = bannerPictures.value[0]?.pictureUrl || ''
  Object.assign(details, res.data)
  console.log(details, '拼团活动详情')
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
    console.log(time, 'time')
    //转成时分秒
    let day = Math.floor(time / (1000 * 60 * 60 * 24))
    let hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    let minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60))
    let seconds = Math.floor((time % (1000 * 60)) / 1000)
    console.log(day, hours, minutes, seconds, '时分秒')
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
const activityStore = useActivityStore()
// const { selectedMembers } = storeToRefs(activityStore)
const handleClick = async (type: string, price: number, recordId: string, remainingQuantity: number) => {
  const userInfo = await checkAndGetUserInfo()
  if (!userInfo) return

  // console.log(recordId, ' groupRecordId')
  // const activityStore = useActivityStore()
  // activityStore.setActivityInfo({
  //   activityId: activityId.value,
  //   registrationFee: price,
  //   activityType: type,
  //   groupRecordId: recordId,
  //   remainingQuantity: remainingQuantity,
  // })
  // activityStore.selectedMembers = []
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

  // uni.navigateTo({
  //   url:
  //     '/pages/activity/group/registrationGroup' + (shareRecordId.value ? `?shareRecordId=${shareRecordId.value}` : ''),
  // })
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

  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  return `还剩${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`
}

const activityId = ref('')

const getActivityId = async (sceneRecordId: any) => {
  const res: any = await getActivityBySceneHandle(sceneRecordId)
  if (res.code === 2000) {
    activityId.value = res.data.activityId
  }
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
  handleGetActivity(activityId.value)
  handleGetPictures(activityId.value)
  handleGetJoinList(activityId.value)
}
onLoad((options: any) => {
  const scene = decodeURIComponent(options.scene)

  const activityStore = useActivityStore()
  activityStore.setActivityInfo({
    activityId: '',
    registrationFee: 0,
    activityType: '',
    groupRecordId: '',
    remainingQuantity: 0,
  })
  if (options.shareRecordId) {
    shareRecordId.value = options.shareRecordId
  }
  init(scene, options)
  // if (options.sceneRecordId) {
  //   getActivityId(options.sceneRecordId)
  // }
  // if (options.scene) {
  //   getActivityId(options.scene)
  // }
})
onShareAppMessage((res: any) => {
  // if (res.from === 'button') {
  // }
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
  width: 88rpx;
  height: 88rpx;
  position: relative;
  border-radius: 50%;
  background-color: #8b6ef9;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  right: 20rpx;
  top: 80vh;
}

.activity-view {
  position: relative;
}

.banner {
  height: 128rpx;
  width: 750rpx;
  background: #30294b;
  opacity: 0.72;
  position: relative;
  bottom: 128rpx;

  .banner-tag {
    // position: absolute;
    // bottom: 0;
    // left: 0;
    width: 100%;
    height: 128rpx;
    // border-radius: 10px 10px 0 0;
    font-size: 14px;
    color: white;

    .time-box {
      background: red;
      padding: 2px 8rpx;
    }
  }
}

// 底部样式
.footer {
  height: 164rpx;
  gap: 54rpx;

  .actions-left {
    width: 128rpx;
    gap: 32rpx;

    .icon-group {
      .img {
        width: 48rpx;
        height: 48rpx;
      }
    }
  }

  .icon-group {
    font-size: 12px;
  }

  .btn {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    height: 80rpx;
    color: white;
    font-size: 12px;

    &.left {
      background: #8749f5;
      border-radius: 20px 0 0 20px;
    }

    &.right {
      background: red;
      border-radius: 0 20px 20px 0;
    }
  }
}

// 内容区域
.content {
  .details {
    padding: 24rpx 20rpx;

    .info-li {
      padding: 8rpx 0;
    }

    .tag-list {
      margin: 16rpx 0;
    }

    .tag-li {
      padding: 10rpx 30rpx;
      background: #e31a36;
      font-size: 20rpx;
      color: #fefeff;
      // border-radius: 5px;
    }

    .tag-list {
      // padding: 10rpx 30rpx;
      font-size: 22rpx;
      color: #000000;
      // border-radius: 5px;
    }
  }

  .image-list {
    padding: 0 16rpx;
    margin-top: 32rpx;
  }

  .image-li {
    margin-bottom: 20rpx;
    width: 100%;

    // height: 412rpx;
    // background: #ccc;
    .img {
      width: 100%;
    }
  }
}

.details-top {
  // height: 252rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  .title {
    color: #13111a;
    font-size: 32rpx;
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
}

.join-group {
  max-height: 400rpx;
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

.join-list {
  max-height: 300rpx;
  overflow: auto;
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

.video {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  z-index: 99;

  .img {
    width: 64rpx;
    display: block;

    &.active {
      animation: rotate 5s linear infinite;
    }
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
