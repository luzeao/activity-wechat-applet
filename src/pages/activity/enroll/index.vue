<template>
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <view class="banner" style="height: 420rpx; width: 100%">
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
        <swiper
          v-if="bannerPictures && bannerPictures.length > 0"
          class="swiperbox"
          :indicator-dots="true"
          circular
          :autoplay="true"
          :interval="3000"
          :duration="3000"
        >
          <swiper-item v-for="(item, index) in bannerPictures" :key="index">
            <image :src="item?.pictureUrl" alt="" style="width: 100%; height: 100%" mode="aspectFit"></image>
          </swiper-item>
        </swiper>

        <view v-else style="height: 420rpx; width: 100%">
          <image src="@/assets/images/lack.svg" class="bgcimg" style="width: 100%; height: 100%"></image>
        </view>
        <view class="avatar" v-if="isshow">活动已结束</view>
      </view>

      <view class="content">
        <view class="details">
          <view class="title" style="font-size: 32rpx">{{ details.activityTitle }}</view>
          <view class="enableJoin">
            <view class="text type_1" v-if="details.onlyNew === true">老学员不可参加</view>
            <view class="text type_2" v-else>本活动老学员可参加</view>
          </view>
          <view class="info-list">
            <view class="info-li flex gap-8" v-for="(item, key) in details.info" :key="key" style="align-items: center">
              <image :src="item.icon" style="width: 25rpx; height: 25rpx" />
              <view class="label" v-show="item.label">{{ item.label }}:</view>
              <view class="name" style="font-size: 24rpx; color: #332f3f">{{ item.name }}</view>
            </view>
          </view>
          <view class="tag-list flex gap-8">
            <view class="tag-li" v-for="(item, key) in details.activityTags" :key="key">
              {{ item }}
            </view>
          </view>
        </view>

        <view class="image-list">
          <view class="title" style="padding: 16rpx 0">活动详情</view>
          <view class="image-li" v-for="(item, key) in imageList" :key="key">
            <image :src="item?.pictureUrl" style="width: 100%" mode="widthFix"></image>
          </view>
        </view>
      </view>
    </view>

    <view class="footer flex justify-between">
      <view class="flex footer-left">
        <view class="actions-left flex justify-around">
          <view class="icon-group flex flex-col" @click="handleToHome">
            <img src="@/static/home.png" alt="" style="width: 48rpx; height: 48rpx" />
            <view>首页</view>
          </view>
          <!-- <view class="icon-group flex flex-col" @click="showShare">
          <img src="@/assets/images/shouye_icon.png" alt="" style="width: 41rpx; height: 43rpx" />
          <view>分享</view>
        </view> -->
        </view>
        <view class="lost-time flex" style="font-size: 20rpx; color: #5c5869">
          截止至{{ details.deadlineTime }}前可以报名
        </view>
      </view>
      <button class="btn flex items-center justify-center" @click="handleToEnroll" :disabled="isshow">立即报名</button>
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
import { onHide, onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import {
  getRegistrationActivityInfo,
  getGroupBuyActivityBannerPictures,
  getGroupBuyActivityPictures,
  // getOrderPayment,
} from '@/api/group'

import shijian from '../assets/shijian.png'
import time from '../assets/time.png'
import money from '../assets/money.png'
import people from '../assets/people.png'
// import leader from '../assets/leader.png'
import phone from '../assets/phone.png'
import address from '../assets/address.png'
import organization from '@/assets/images/organization.svg'
import course from '@/assets/images/course.svg'
// import { useActivityStore } from '@/stores/activity'
// import { storeToRefs } from 'pinia'
import { checkAndGetUserInfo } from '@/utils/user'
import SharePopup from '@/components/SharePopup.vue'
import { onUnmounted } from 'vue'
const sharePopupRef = ref()

// // 显示分享弹窗
// const showShare = () => {
//   sharePopupRef.value.open()
// }

/**
 * 报名活动详情
 */
import { ref, reactive } from 'vue'
import { getActivityBySceneHandle } from '@/api/activity'
// import { payment } from '@/utils/common'
const activityId = ref('')
const shareRecordId = ref(null)
// const activityStore = useActivityStore()

const musicActive = ref(false)
const hasBackgroundMusic = ref(false)

const bannerPictures = ref<any>([])
const handleGetBannerPictures = async (activityId: any) => {
  const res: any = await getGroupBuyActivityBannerPictures(activityId)
  bannerPictures.value = res.data.items
  console.log(res.data, 'banner图片')
}
const imageList = ref<any>([])
const handleGetPictures = async (activityId: any) => {
  const res: any = await getGroupBuyActivityPictures(activityId)
  imageList.value = res.data.items
  console.log(res.data.items, '图片')
}
const handleToHome = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}
// const { selectedMembers } = storeToRefs(activityStore)//添加成员

const courseNum = ref(0)
const handleToEnroll = async () => {
  const userInfo = await checkAndGetUserInfo()
  if (!userInfo) return

  // activityStore.setActivityInfo({
  //   activityId: activityId.value,
  //   registrationFee: details.value.registrationFee,
  //   remainingQuantity: details.value.activityQuota,
  // })
  // selectedMembers.value = []

  if (details.value.isOptionalMerchant) {
    uni.navigateTo({
      // url: '/pages/activity/enroll/selectOrganization?activityId=' + '75300977901569' + (shareRecordId.value ? `&shareRecordId=${shareRecordId.value}` : '') + `&courseNum=2`
      url:
        '/pages/activity/enroll/selectOrganization?activityId=' +
        activityId.value +
        (shareRecordId.value ? `&shareRecordId=${shareRecordId.value}` : '') +
        `&endActivityDate=${details.value.endActivityDate}&courseNum=${courseNum.value}`,
    })

    return
  } else {
    const params = {
      activityId: activityId.value,
      shareRecordId: shareRecordId.value,
      originalPrice: details.value.originalPrice,
      activityPrice: details.value.activityPrice,
      activityType: 2,
      platformed: details.value.platformed,
      activityTitle: details.value.activityTitle,
      agencyName: details.value.agencyName,
      agencyLogo: details.value.agencyLogo,
      storeName: details.value.storeName,
      activityAddress: details.value.activityAddress,
      onlyNew: details.value.onlyNew,
    }
    console.log(params, 'params')

    uni.setStorageSync('activityOrderConfirmInfo', JSON.stringify(params))
    uni.navigateTo({
      url: `/pages/activity/orderConfirm/index`,
    })

    // uni.navigateTo({
    //   url:
    //     '/pages/activity/orderConfirm/index?activityId=' +
    //     activityId.value +
    //     (shareRecordId.value ? `&shareRecordId=${shareRecordId.value}` : '') +
    //     '&price=' +
    //     details.value.registrationFee +
    //     '&activityType=2',
    // })
  }

  // uni.navigateTo({
  //   url: '/pages/activity/enroll/registration' + (shareRecordId.value ? `?shareRecordId=${shareRecordId.value}` : ''),
  // })
}
interface ActivityInfo {
  activityDate: string
  startActivityDate: string
  endActivityDate: string
  deadlineTime: string
  activityPrice: string
  activityQuota: string
  activityDirector: string
  directorPhoneNumber: string
  activityAddress: string
  activityTags: string[]
  activityTitle: string
  backgroundMusic: string
  optionalMerchantQuantity: number
  merchantCourseQuantity: number
  isOptionalMerchant: boolean
  enableRecommendExpert: boolean
  recommendExpertChannel: string
  limitedQuota: boolean
  quoteFull: boolean
  platformed: boolean
  originalPrice: string
  agencyName: string
  agencyLogo: string
  storeName: string
  onlyNew: boolean
}

interface DetailInfo {
  icon: string
  label: string
  name: string
}

interface Details {
  activityTitle: string
  info: DetailInfo[]
  activityTags: string[]
  deadlineTime: string
  registrationFee: string
  endActivityDate: string
  activityQuota: string
}
const shareData = reactive({
  title: '分享标题',
  path: '/pages/index/index',
  imageUrl: '分享图片地址',
})
const isshow = ref(false)
const getActivityInfo = async (activityId: string) => {
  const res = await getRegistrationActivityInfo(activityId)
  const data = res.data as ActivityInfo
  // initAudio('https://web-ext-storage.dcloud.net.cn/uni-app/ForElise.mp3')
  // hasBackgroundMusic.value = true
  if (data.backgroundMusic) {
    initAudio(data.backgroundMusic)
    hasBackgroundMusic.value = true
  }
  shareData.title = data.activityTitle
  shareData.path = '/pages/activity/enroll/index?activityId=' + activityId
  shareData.imageUrl = bannerPictures?.value[0]?.pictureUrl || ''
  if (data.deadlineTime < new Date().toISOString() || data.endActivityDate < new Date().toISOString()) {
    isshow.value = true
  }
  const baseInfo = [
    {
      ...details.value.info?.[0],
      icon: shijian,
      name: data.activityDate,
    },
    {
      ...details.value.info?.[1],
      icon: time,
      name: data.deadlineTime,
    },
    {
      ...details.value.info?.[2],
      icon: money,
      name: '￥' + data.activityPrice + '元/人',
    },
    {
      ...details.value.info?.[3],
      icon: people,
      name: data.activityQuota + '人',
    },
    // {
    //   ...details.value.info?.[4],
    //   icon: leader,
    //   name: data.activityDirector,
    // },
    {
      ...details.value.info?.[5],
      icon: phone,
      name: data.directorPhoneNumber,
    },
    {
      ...details.value.info?.[6],
      icon: address,
      name: data.activityAddress,
    },
  ]

  details.value = {
    ...details.value,
    activityTitle: data.activityTitle,
    activityTags: data.activityTags,
    deadlineTime: data.deadlineTime,
    registrationFee: data.activityPrice,
    endActivityDate: data.endActivityDate,
    activityQuota: data.activityQuota,
    isOptionalMerchant: data.isOptionalMerchant,
    enableRecommendExpert: data.enableRecommendExpert,
    recommendExpertChannel: data.recommendExpertChannel,
    limitedQuota: data.limitedQuota,
    quoteFull: data.quoteFull,
    platformed: data.platformed,
    info: baseInfo,
    originalPrice: data.originalPrice,
    activityPrice: data.activityPrice,
    agencyName: data.agencyName,
    agencyLogo: data.agencyLogo,
    storeName: data.storeName,
    activityAddress: data.activityAddress,
    onlyNew: data.onlyNew,
  }

  if (details.value.isOptionalMerchant) {
    courseNum.value = data.optionalMerchantQuantity
    details.value.info = [
      ...baseInfo.slice(0, 3),
      // {
      //   icon: leader,
      //   label: '活动负责人',
      //   name: data.activityDirector,
      // },
      {
        label: '',
        icon: organization,
        name: '任选' + data.optionalMerchantQuantity + '家机构',
      },
      {
        label: '',
        icon: course,
        name: '每家机构提供' + data.merchantCourseQuantity + '节课程',
      },
    ]
  }

  console.log('报名活动详情', details)
}

const details = ref<any>({
  activityTitle: '',
  info: [
    {
      icon: '',
      label: '活动时间',
      name: '',
    },
    {
      icon: '',
      label: '活动报名截至时间',
      name: '',
    },
    {
      icon: '',
      label: '活动费用',
      name: '',
    },
    {
      icon: '',
      label: '活动人数',
      name: '',
    },
    {
      icon: '',
      label: '活动负责人',
      name: '',
    },
    {
      icon: '',
      label: '活动负责人电话',
      name: '',
    },
    {
      icon: '',
      label: '',
      name: '',
    },
  ],
  activityTags: [],
  deadlineTime: '',
  registrationFee: '',
  endActivityDate: '',
})

const getActivityId = async (sceneRecordId: any) => {
  const res: any = await getActivityBySceneHandle(sceneRecordId)
  if (res.code === 2000) {
    activityId.value = res.data.activityId
  }
}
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

// const showPlayButton = ref(true);

// // 播放音频的方法
// const playAudio = () => {
//   audio.value.play();
// };

// // 处理用户触摸事件
// const handleTouchStart = () => {
//   if (!audio.value.paused) return;
//   audio.value.play().catch(() => {
//     showPlayButton.value = true;
//   });
// };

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
  getActivityInfo(activityId.value)
  handleGetBannerPictures(activityId.value)
  handleGetPictures(activityId.value)
}

onLoad((options: any) => {
  const scene = decodeURIComponent(options.scene)
  if (options.shareRecordId) {
    shareRecordId.value = options.shareRecordId
  }
  // if (options.sceneRecordId) {
  //   getActivityId(options.sceneRecordId)
  // }
  // if (options.scene) {
  //   getActivityId(options.scene)
  // }
  init(scene, options)
})

onUnmounted(() => {
  disposeAudio()
})
onHide(() => {
  disposeAudio()
})
</script>

<style scoped lang="scss">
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

// 底部样式
.footer {
  height: 166rpx;
  padding: 14rpx 20rpx 0;
  background: white;
  align-items: start;

  .footer-left {
    gap: 32rpx;
    align-items: center;
  }

  .actions-left {
  }

  .icon-group {
    font-size: 12px;
  }

  .lost-time {
    max-width: 192rpx;
  }

  .btn {
    width: 324rpx;
    height: 72rpx;
    background: $uni-color-primary;
    color: white;
    border-radius: 36rpx;
    margin: 0;
  }
}

// 内容区域
.content {
  .details {
    background: white;
    padding: 32rpx;

    .title {
      color: #13111a;
    }

    .info-li {
      padding: 8rpx 0;

      .label {
        font-size: 24rpx;
        color: #332f3f;
      }
    }

    .tag-list {
      margin-top: 16rpx;
    }

    .tag-li {
      padding: 8rpx 16rpx;
      background: red;
      font-size: 12px;
      color: white;
      border-radius: 5px;
    }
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

  .image-list {
    padding: 0 16rpx;
    margin-top: 32rpx;
    background: white;
  }

  .image-li {
    margin-bottom: 8rpx;
    // height: 412rpx;
    background: #ccc;
  }
}

.avatar {
  position: relative;
  width: 100%;
  // top: 356rpx;
  text-align: center;
  height: 64rpx;
  background: #30294b;
  opacity: 0.72;
  color: #fff;
  line-height: 64rpx;
  font-size: 20rpx;
  bottom: 64rpx;
}

#shareBtn {
  position: absolute;
  z-index: 2;
  opacity: 0;
}

.swiperbox {
  height: 420rpx;
  width: 100%;
}

.banner {
  position: relative;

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
