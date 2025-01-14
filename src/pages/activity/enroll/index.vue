<template>
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <view class="banner" style="height: 420rpx; width: 100%">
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
            <image :src="item.pictureUrl" alt="" style="width: 100%; height: 100%"></image>
          </swiper-item>
        </swiper>

        <view v-else style="height: 420rpx; width: 100%">
          <image src="../assets/quebgc.png" class="bgcimg" style="width: 100%; height: 100%"></image>
        </view>
        <view class="avatar" v-if="isshow"> 活动已结束 </view>
      </view>

      <view class="content">
        <view class="details">
          <view class="title" style="font-weight: bold; font-size: 32rpx">{{ details.activityTitle }}</view>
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
          <view class="title" style="padding-bottom: 16rpx">活动详情</view>
          <view class="image-li" v-for="(item, key) in imageList" :key="key"> </view>
        </view>
      </view>
    </view>

    <view class="footer flex justify-between items-center" style="padding: 16rpx">
      <view class="actions-left flex justify-around">
        <view class="icon-group flex flex-col" @click="handleToHome">
          <img src="../assets/shouyeicon.png" alt="" style="width: 48rpx; height: 48rpx" />

          <view>首页</view>
        </view>
        <view class="icon-group flex flex-col" @click="showShare">
          <img src="@/assets/images/shouye_icon.png" alt="" style="width: 48rpx; height: 48rpx" />
          <view>分享</view>
        </view>
      </view>
      <view class="lost-time flex" style="width: 280rpx; font-size: 12px; color: #7e7e7e; text-align: center">
        截止至{{ details.deadlineTime }}前可以报名
      </view>
      <button class="btn flex items-center justify-center" @click="handleToEnroll" :disabled="isshow">立即报名</button>
    </view>
    <share-popup ref="sharePopupRef" :shareData="shareData" />
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import {
  getRegistrationActivityInfo,
  getGroupBuyActivityBannerPictures,
  getGroupBuyActivityPictures,
} from '@/api/group'
import shijian from '../assets/shijian.png'
import time from '../assets/time.png'
import money from '../assets/money.png'
import people from '../assets/people.png'
import leader from '../assets/leader.png'
import phone from '../assets/phone.png'
import address from '../assets/address.png'
import { useActivityStore } from '@/stores/activity'
import { storeToRefs } from 'pinia'

import SharePopup from '@/components/SharePopup.vue'

const sharePopupRef = ref()
const shareData = {
  title: '分享标题',
  path: '/pages/index/index',
  imageUrl: '分享图片地址',
  desc: '分享描述',
}

// 显示分享弹窗
const showShare = () => {
  sharePopupRef.value.open()
}

// 处理分享事件
const onShare = ({ type, shareData }: { type: string; shareData: any }) => {
  console.log('分享类型:', type)
  console.log('分享数据:', shareData)

  // #ifdef MP-WEIXIN
  if (type === 'friend') {
    uni.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage'],
    })
  } else {
    uni.showShareMenu({
      withShareTicket: true,
      menus: ['shareTimeline'],
    })
  }
  // #endif
}

// 重要：必须使用这种方式定义分享方法
const wxShare = {
  onShareAppMessage(res) {
    return {
      title: shareData.title,
      path: shareData.path,
      imageUrl: shareData.imageUrl,
      desc: shareData.desc,
      success(res) {
        console.log('分享成功', res)
      },
      fail(res) {
        console.log('分享失败', res)
      },
    }
  },
  onShareTimeline(res) {
    return {
      title: shareData.title,
      query: 'from=timeline',
      imageUrl: shareData.imageUrl,
      success(res) {
        console.log('分享朋友圈成功', res)
      },
      fail(res) {
        console.log('分享朋友圈失败', res)
      },
    }
  },
}

// 将分享方法挂载到页面上
defineExpose(wxShare)
/**
 * 报名活动详情
 */
import { ref, reactive } from 'vue'
const activityId = ref('')
const activityStore = useActivityStore()
onLoad((options: any) => {
  console.log('onLoad', options)
  activityId.value = options.activityId
  getActivityInfo(activityId.value)
  handleGetBannerPictures(activityId.value)
  handleGetPictures(activityId.value)
})
const bannerPictures = ref([])
const handleGetBannerPictures = async (activityId: any) => {
  const res: any = await getGroupBuyActivityBannerPictures(activityId)
  bannerPictures.value = res.data.items
  console.log(res.data, 'banner图片')
}
const imageList = ref([])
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
const { selectedMembers } = storeToRefs(activityStore)
const handleToEnroll = () => {
  console.log(details.value.registrationFee, 'details.value.registrationFee')

  activityStore.setActivityInfo({
    activityId: activityId.value,
    registrationFee: details.value.registrationFee,
  })
  selectedMembers.value = []

  uni.navigateTo({
    url: '/pages/activity/enroll/registration',
  })
}
interface ActivityInfo {
  startActivityDate: string
  endActivityDate: string
  deadlineTime: string
  registrationFee: string
  activityQuota: string
  activityDirector: string
  directorPhoneNumber: string
  activityAddress: string
  activityTags: string[]
  activityTitle: string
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
}
const isshow = ref(false)
const getActivityInfo = async (activityId: string) => {
  const res = await getRegistrationActivityInfo(activityId)

  const data = res.data as ActivityInfo
  if (data.deadlineTime < new Date().toISOString() || data.endActivityDate < new Date().toISOString()) {
    isshow.value = true
  }
  details.value = {
    ...details.value,
    activityTitle: data.activityTitle,
    activityTags: data.activityTags,
    deadlineTime: data.deadlineTime,
    registrationFee: data.registrationFee,
    endActivityDate: data.endActivityDate,
    info: [
      {
        ...details.value.info[0],
        icon: shijian,
        name: data.startActivityDate,
      },
      {
        ...details.value.info[1],
        icon: time,
        name: data.deadlineTime,
      },
      {
        ...details.value.info[2],
        icon: money,
        name: '￥' + data.registrationFee + '元/人',
      },
      {
        ...details.value.info[3],
        icon: people,
        name: data.activityQuota + '人',
      },
      {
        ...details.value.info[4],
        icon: leader,
        name: data.activityDirector,
      },
      {
        ...details.value.info[5],
        icon: phone,
        name: data.directorPhoneNumber,
      },
      {
        ...details.value.info[6],
        icon: address,
        name: data.activityAddress,
      },
    ],
  }
  console.log('报名活动详情', details)
}

const details = ref<Details>({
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
</script>

<style setup lang="scss">
.activity-view {
  position: relative;
}

// 底部样式
.footer {
  height: 164rpx;

  .actions-left {
    width: 222rpx;
  }

  .icon-group {
    font-size: 12px;
  }

  .btn {
    width: 230rpx;
    height: 80rpx;
    background: #8749f5;
    color: white;
    border-radius: 5px;
  }
}

// 内容区域
.content {
  .details {
    padding: 32rpx;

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

  .image-list {
    padding: 0 16rpx;
    margin-top: 32rpx;
  }

  .image-li {
    margin-bottom: 8rpx;
    height: 412rpx;
    background: #ccc;
  }
}

.avatar {
  position: absolute;
  width: 100%;
  top: 356rpx;
  text-align: center;
  height: 64rpx;
  background: #30294b;
  opacity: 0.72;
  color: #fff;
  line-height: 64rpx;
  font-size: 20rpx;
}

#shareBtn {
  position: absolute;
  z-index: 2;
  opacity: 0;
}
</style>
