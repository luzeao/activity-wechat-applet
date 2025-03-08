<template>
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <view class="banner">
        <view
          class="video"
          v-if="activityData && activityData.activityStateCode !== 4 && activityData.activityStateCode !== 1"
        >
          <image
            :class="['img', { active: musicActive }]"
            src="@/assets/images/music.svg"
            mode="widthFix"
            @click="changeStateMusic"
            v-if="hasBackgroundMusic"
          >
          </image>
        </view>

        <view class="end" v-else
          >活动已{{ activityData && activityData.activityStateCode === 1 ? '下架' : '结束' }}</view
        >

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
            <image :src="item?.pictureUrl" alt="" style="width: 100%; height: 488rpx; display: block" mode="aspectFill">
            </image>
          </swiper-item>
        </swiper>

        <view v-else style="height: 488rpx; width: 100%">
          <image src="@/assets/images/lack.svg" class="bgcimg" style="width: 100%; height: 100%"></image>
        </view>
      </view>

      <view class="content">
        <view class="details">
          <view class="title">{{ details.activityTitle }}</view>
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
          <view class="tagList">
            <view class="tagItem" v-for="(item, key) in details.activityTags" :key="key">
              {{ item }}
            </view>
          </view>
        </view>
        <view class="activityDetail">
          <view class="title" style="padding: 0 30rpx">活动详情</view>
          <view class="imgList" v-for="(item, index) in imageList" :key="index">
            <image :src="item.pictureUrl" mode="widthFix" class="img" />
          </view>
        </view>
      </view>
    </view>
    <view class="footer">
      <view class="actions">
        <view class="item" @click="handleToHome">
          <image src="../assets/shouyeicon.png" alt="" class="img" mode="widthFix" />
          <view class="text">首页</view>
        </view>
        <view class="item" @click="sharePopup.open()">
          <image src="../assets/shouye_icon.png" alt="" class="img" mode="widthFix" />
          <view class="text">分享</view>
        </view>
        <view class="text"> 截止至{{ details.deadlineTime }}前可以报名 </view>
      </view>
      <view class="btns">
        <view
          :class="[
            'btn',
            { active: activityData && activityData.activityStateCode !== 4 },
            {
              disabled: getStatus,
            },
          ]"
          @click="handleToEnroll"
        >
          <!-- <text v-if="activityData && !quoteFull" class="text">
            {{ details.isOptionalMerchant === true ? '立即查看' : '立即报名' }}
          </text>
          <text v-else class="text"> 名额已满 </text> -->
          <text class="text">
            <!-- {{ details.isOptionalMerchant === true ? '立即查看' : '立即报名' }} -->
            {{ getText }}
          </text>
        </view>
      </view>
    </view>

    <view
      class="beMember"
      @click="nextPage('/pages/my/platformEnter/index?channel=' + details.recommendExpertChannel)"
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
    <EChackLogin
      v-model:loginPopupFlag="loginPopupFlag"
      v-model:mobilePopupFlag="mobilePopupFlag"
      :nextPage="pageUrl"
    ></EChackLogin>
    <!-- <share-popup ref="sharePopupRef" :shareData="shareData" /> -->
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
import leader from '../assets/leader.png'
import phone from '../assets/phone.png'
import address from '../assets/address.png'
import organization from '@/assets/images/organization.svg'
import course from '@/assets/images/course.svg'
// import { useActivityStore } from '@/stores/activity'
// import { storeToRefs } from 'pinia'
import { checkAndGetUserInfo, checkUserState } from '@/utils/user'
import { computed, onUnmounted } from 'vue'
const sharePopup = ref<any>(null)
const loginPopupFlag = ref(false)
const mobilePopupFlag = ref(false)
const pageUrl = ref('')
const shareTimeLine = () => {
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
  sharePopup.value.close()
}
/**
 * 报名活动详情
 */
import { ref, reactive } from 'vue'
import { customerRegistrationState, getActivityBySceneHandle } from '@/api/activity'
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
const getStatus = computed(() => {
  if (!activityData.value) return
  const { quoteFull, closedRegistration, activityStateCode, canRegistration, allowDuplicate } = activityData.value
  console.log(quoteFull, 'getStatus')
  if (quoteFull) return true
  if (closedRegistration) return true
  if (!allowDuplicate && !canRegistration) return true
  if (activityStateCode === 1) return true
  if (activityStateCode === 4) return true
  return false
})

const getText = computed(() => {
  if (!activityData.value) return
  const { quoteFull, closedRegistration, activityStateCode, canRegistration, allowDuplicate } = activityData.value
  console.log(quoteFull, 'getText')

  if (quoteFull) return '名额已满'
  if (closedRegistration) return '报名已截止'
  if (!allowDuplicate && !canRegistration) return '已报名'
  if (activityStateCode === 1) return '活动已下架'
  if (activityStateCode === 4) return '活动已结束'
  return details.value.isOptionalMerchant ? '立即查看' : '立即报名'
})
const courseNum = ref(0)
const handleToEnroll = async () => {
  const { quoteFull, closedRegistration, activityStateCode, canRegistration, allowDuplicate } = activityData.value
  if (quoteFull) return
  if (closedRegistration) return
  if (!allowDuplicate && !canRegistration) return
  if (activityStateCode === 1) return
  if (activityStateCode === 4) return
  // const userInfo = await checkAndGetUserInfo()
  const { isLogin, isBindMobile } = await checkUserState()
  if (!isLogin) return (loginPopupFlag.value = true)
  if (!isBindMobile) return (mobilePopupFlag.value = true)
  if (!allowDuplicate) {
    const {
      data: { data },
    } = await customerRegistrationState(activityId.value)
    if (data) {
      uni.showToast({
        title: '您已报名该活动',
        icon: 'none',
      })
      activityData.value.canRegistration = false
      return
    }
  }
  // activityStore.setActivityInfo({
  //   activityId: activityId.value,
  //   registrationFee: details.value.registrationFee,
  //   remainingQuantity: details.value.activityQuota,
  // })
  // selectedMembers.value = []

  if (details.value.isOptionalMerchant) {
    const url =
      '/pages/activity/enroll/selectOrganization?activityId=' +
      activityId.value +
      (shareRecordId.value ? `&shareRecordId=${shareRecordId.value}` : '') +
      `&endActivityDate=${details.value.endActivityDate}&courseNum=${courseNum.value}` +
      '&cityId=' +
      activityData.value.cityId

    // const userInfo = await checkAndGetUserInfo()
    const { isLogin, isBindMobile } = await checkUserState()
    if (!isLogin) return (loginPopupFlag.value = true), (pageUrl.value = url)
    if (!isBindMobile) return (mobilePopupFlag.value = true), (pageUrl.value = url)
    uni.navigateTo({
      // url: '/pages/activity/enroll/selectOrganization?activityId=' + '75300977901569' + (shareRecordId.value ? `&shareRecordId=${shareRecordId.value}` : '') + `&courseNum=2`
      url,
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
    const userInfo = await checkAndGetUserInfo()
    if (!userInfo) return (loginPopupFlag.value = true), (pageUrl.value = '/pages/activity/orderConfirm/index')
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

const activityData = ref<any>()
const quoteFull = ref<boolean>(false)
const getActivityInfo = async (activityId: string) => {
  let params: any = {
    shareRecordId: shareRecordId.value,
  }
  if (!shareRecordId.value) {
    params = {}
  }
  const res = await getRegistrationActivityInfo(activityId, params)
  const data = res.data as ActivityInfo
  activityData.value = data
  quoteFull.value = data.quoteFull
  if (data.backgroundMusic) {
    initAudio(data.backgroundMusic)
    hasBackgroundMusic.value = true
  }
  shareData.title = data.activityTitle
  shareData.path = '/pages/activity/enroll/index?activityId=' + activityId
  shareData.imageUrl = bannerPictures?.value[0]?.pictureUrl || ''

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
      name: data.platformed ? '不限' : !data.limitedQuota ? '不限' : data.activityQuota + '人',
    },
    {
      ...details.value.info?.[4],
      icon: leader,
      name: data.activityDirector,
    },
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
  ].filter((item) => (data.platformed ? item.label != '活动负责人电话' : item))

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
    shareRecordId.value = res.data.shareRecordId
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
  console.log(options, 'options')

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

// 底部样式
.footer {
  padding: 15rpx 30rpx;
  padding-bottom: calc(15rpx + env(safe-area-inset-bottom));
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30rpx;
  background-color: #fff;

  .actions {
    display: flex;
    align-items: center;
    gap: 30rpx;

    .item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4rpx;

      .img {
        width: 44rpx;
        display: block;
      }

      .text {
        font-size: 20rpx;
        color: #13111a;
      }
    }

    .describe {
      font-size: 20rpx;
      color: #5c5869;
      margin-left: 8rpx;
      max-width: 194rpx;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .btns {
    flex: 1;
    display: flex;
    align-items: center;

    .btn {
      width: 264rpx;
      height: 72rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 36rpx;
      background-color: #c5c5c5;

      .text {
        font-size: 28rpx;
        color: #fff;
      }

      &.active {
        background-color: #8041e6;
      }
      &.disabled {
        background-color: #c5c5c5 !important;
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
    background: white;
    padding: 20rpx 30rpx;

    .title {
      font-size: 32rpx;
      word-break: break-all;
      color: #0d0919;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .info-li {
      padding: 8rpx 0;

      .label {
        font-size: 24rpx;
        color: #332f3f;
      }
    }

    .tagList {
      padding: 16rpx 0 0;
      display: flex;
      flex-wrap: wrap;
      gap: 8rpx;

      .tagItem {
        padding: 0 22rpx;
        height: 48rpx;
        box-sizing: border-box;
        border-radius: 24rpx;
        background-color: rgba(128, 65, 230, 0.1);
        color: rgb(128, 65, 230);
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 24rpx;
      }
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
        width: 98%;
        display: block;
      }
    }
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
  height: 488rpx;
  width: 100%;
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
