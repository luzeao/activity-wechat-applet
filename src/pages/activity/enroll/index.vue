<template>
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <view class="video">
        <view class="video-box" v-if="hasBackgroundMusic" @click="changeStateMusic">
          <image :class="['img', { active: musicActive }]" src="@/assets/icons/music.png"> </image>
          <view class="text">{{ musicActive ? '播放中' : '已暂停' }}</view>
        </view>
      </view>
      <view class="banner">
        <view class="end" v-if="activityBannerState.showMask">{{ activityBannerState.text }}</view>

        <swiper
          v-if="bannerPictures && bannerPictures.length > 0"
          class="swiperbox"
          :indicator-dots="true"
          :interval="3000"
          :autoplay="true"
          :circular="true"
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
          <view class="title">{{ activityInfo.activityTitle }}</view>
          <view class="enableJoin">
            <view class="text type_1" v-if="activityInfo.onlyNew">老学员不可参加</view>
            <view class="text type_2" v-else>本活动老学员可参加</view>
          </view>
          <view class="info-list">
            <view
              class="info-li flex gap-8"
              v-for="(item, key) in activityInfoList"
              :key="key"
              style="align-items: center"
            >
              <image :src="item.icon" style="width: 25rpx; height: 25rpx" />
              <view class="label" v-show="item.label">{{ item.label }}:</view>
              <view class="name" style="font-size: 24rpx; color: #332f3f">{{ item.name }}</view>
            </view>
          </view>
          <view class="tagList" v-if="isNotEmpty(activityInfo.activityTags)">
            <view class="tagItem" v-for="(item, key) in activityInfo.activityTags" :key="key">
              {{ item }}
            </view>
          </view>
        </view>
        <view class="activityDetail">
          <view class="title" style="padding: 0 30rpx">活动详情</view>
          <view class="imgList">
            <image :src="item.pictureUrl" v-for="(item, index) in imageList" :key="index" mode="widthFix" class="img" />
          </view>
        </view>
      </view>
    </view>
    <view class="footer">
      <view class="actions">
        <view class="item" @click="sharePopup.open()">
          <image src="@/assets/activity/shouye_icon.png" class="img" />
          <view class="text">分享</view>
        </view>
      </view>
      <view class="btns">
        <view
          :class="[
            'btn',
            { active: activityInfo && activityInfo.activityStateCode !== ActivityStateEnums.Ended },
            {
              disabled: getRegistrationBtnState.disabled,
            },
          ]"
          @click="handleToEnroll"
        >
          <text class="text">
            {{ getRegistrationBtnState.btnText }}
          </text>
        </view>
      </view>
    </view>

    <view
      class="beMember"
      @click="nextPage('/pages/expert/register/index?channel=' + activityInfo.recommendExpertChannel)"
      v-if="activityInfo.enableRecommendExpert"
    >
      <image class="img" src="https://oss.qieziyk.com/customer-applet/static/activity/redBag.svg" mode="widthFix" />
      <image
        class="close"
        src="@/assets/images/closeBag.svg"
        mode="widthFix"
        @click.stop="activityInfo.enableRecommendExpert = false"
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
      @on-cancel-login="handleOnClosed"
      @on-cancel-authorize="handleOnClosed"
      @on-login-failed="handleOnClosed"
      @on-authorize-failed="handleOnClosed"
      @onClosed="handleOnClosed"
    />
  </view>
</template>

<script setup lang="ts">
import { onHide, onShow, onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import shijian from '@/assets/activity/shijian.png'
import time from '@/assets/activity/time.png'
import money from '@/assets/activity/money.png'
import people from '@/assets/activity/people.png'
import leader from '@/assets/activity/leader.png'
import phone from '@/assets/activity/phone.png'
import address from '@/assets/activity/address.png'
import organization from '@/assets/images/organization.svg'
import course from '@/assets/images/course.svg'
import { computed, onUnmounted, ref } from 'vue'
import { useAccountStore } from '@/stores'
import { ActivityStateEnums } from '@/types/enums.d'
import { getCustomerActivityRegistrationStateAPI, getRegistrationActivityInfoAPI } from '@/https/activity/registration'
import { getActivityBannerPictureRecordAPI, getActivityPictureRecordAPI } from '@/https/activity'
import { isEmpty, isNotEmpty, navigateToPage, objectToQueryString } from '@/utils/common'
import { RegistrationActivityInfoResponse } from '@/https/activity/registration/index.d'
import { useActivityShare } from '@/core/hooks/useActivityShare'
import { activityIdHandler, activityNotExistHandler } from '@/pages/activity/common'
import { number } from '@/uni_modules/uv-ui-tools/libs/function/test'
const { generateShareAppMessage } = useActivityShare()
const { checkLoginState, accountAuthorizeLogin } = useAccountStore()

const activityInfo = ref<RegistrationActivityInfoResponse>({}) // 活动详情
const sharePopup = ref<any>(null) // 分享弹窗显隐状态
const customAuthorizeRef = ref() // 授权弹窗
const shareRecordId = ref<number>() // 分享记录id
const musicActive = ref(false) // 背景音乐播放状态
const hasBackgroundMusic = ref(false) // 是否有背景音乐
const bannerPictures = ref<any>([]) // 轮播图
const imageList = ref<any>([]) // 详情图片

const shareTimeLine = () => {
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
  sharePopup.value.close()
}

/**
 * 获取轮播图
 * @param activityId 活动ID
 */
const handleGetBannerPictures = async (activityId: number) => {
  const { items } = await getActivityBannerPictureRecordAPI(activityId)
  bannerPictures.value = items
}

/**
 * 获取详情图片
 * @param activityId 活动ID
 */
const handleGetPictures = async (activityId: number) => {
  const { items } = await getActivityPictureRecordAPI(activityId)
  imageList.value = items
}

/**
 * 获取按钮状态以及文案
 */
const getRegistrationBtnState = computed(() => {
  // 详情数据还未加载
  if (isEmpty(activityInfo.value)) {
    return { disabled: false, btnText: '立即报名' }
  }
  const { activityStateCode, quoteFull, allowDuplicate, isOptionalMerchant, closedRegistration, canRegistration } =
    activityInfo.value
  // 判断活动状态(已结束)
  if (activityStateCode === ActivityStateEnums.Ended) {
    return { disabled: true, btnText: '活动已结束' }
  }
  // 判断活动状态(已下架)
  if (activityStateCode === ActivityStateEnums.Unpublished) {
    return { disabled: true, btnText: '活动已下架' }
  }
  // 判断名额是否已满
  if (quoteFull) {
    return { disabled: true, btnText: '名额已满' }
  }
  // 判断报名时间是否已截止
  if (closedRegistration) {
    return { disabled: true, btnText: '报名已截止' }
  }
  // 不可重复报名
  if (!allowDuplicate && !canRegistration && !isOptionalMerchant) {
    return { disabled: true, btnText: '已报名' }
  }
  return { disabled: false, btnText: isOptionalMerchant ? '立即查看' : '立即报名' }
})

/**
 * 处理授权弹窗关闭
 */
const handleOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}

/**
 * 处理授权流程走完逻辑
 */
const handleOnAuthorized = async () => {
  handleOnClosed()
  const { allowDuplicate, isOptionalMerchant, activityId } = activityInfo.value
  // 重复报名如果是多选商家，判断放到下面，如果不是多选继续在这里判断
  if (!allowDuplicate && !isOptionalMerchant) {
    const { data } = await getCustomerActivityRegistrationStateAPI(activityId)
    if (data) {
      uni.showToast({
        title: '该活动限购一次,您已购买过该活动,不可重复购买!',
        icon: 'none',
      })
      activityInfo.value.canRegistration = false
      return
    }
  }
  if (isOptionalMerchant) {
    const { activityId: id, endActivityDate, optionalMerchantQuantity, cityId } = activityInfo.value
    const params = {
      activityId: id,
      shareRecordId: pageShareRecordId.value,
      endActivityDate: endActivityDate,
      courseNum: optionalMerchantQuantity,
      cityId,
      allowDuplicate,
    }

    navigateToPage('/pages/activity/enroll/selectOrganization', params)
    return
  } else {
    uni.setStorageSync('activityOrderConfirmInfo', JSON.stringify({ ...activityInfo.value, activityType: 2 }))
    const url = '/pages/activity/orderConfirm/index'
    uni.navigateTo({
      url,
    })
  }
}

/**
 * 处理点击按钮的逻辑
 */
const handleToEnroll = async () => {
  const { disabled, btnText } = getRegistrationBtnState.value
  if (disabled && btnText === '已报名') {
    uni.showToast({
      title: '该活动限购一次,您已购买过该活动,不可重复购买!',
      icon: 'none',
    })
    return
  }
  if (disabled) return

  const { isLogin, isMobile } = await checkLoginState()

  if (!isLogin) {
    customAuthorizeRef.value.showLoginPopup(true)
    return Promise.resolve()
  }

  if (!isMobile) {
    customAuthorizeRef.value.showAuthorizePopup()
    return Promise.resolve()
  }

  handleOnAuthorized()
}

/**
 * 分享到好友
 */
onShareAppMessage(async () => {
  const { activityId } = activityInfo.value
  const { title, path, imageUrl } = await generateShareAppMessage(activityId)
  return {
    title,
    path,
    imageUrl,
  }
})

/**
 * 分享到朋友圈
 */
onShareTimeline(() => {
  const { activityId, activityTitle, activitySharePicture } = activityInfo.value
  const query = objectToQueryString({ activityId, shareRecordId: pageShareRecordId.value })
  return {
    title: activityTitle,
    query,
    imageUrl: activitySharePicture,
  }
})

let audio: any = {}

/**
 * 初始化音乐播放器
 * @param src 音乐地址
 */
const initAudio = (src: string) => {
  audio = uni.createInnerAudioContext()
  audio.autoplay = true
  audio.src = src
  audio.onPlay(() => {})
  audio.onError((res: any) => {})
  musicActive.value = true
}

/**
 * 切换音乐播放状态
 */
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

/**
 * 释放音乐播放器资源
 */
const disposeAudio = () => {
  if (audio && hasBackgroundMusic.value) {
    audio.stop()
    audio.destroy()
    audio = null
    musicActive.value = false
  }
}

/**
 * 跳转页面
 * @param url 路由地址
 */
const nextPage = (url: string) => {
  uni.navigateTo({
    url,
  })
}

/**
 * 获取活动详情
 * @param activityId 活动编号ID
 * @param shareRecordId 分享记录id
 */
const loadActivityInfo = async (activityId: number, shareRecordId: number) => {
  try {
    uni.showLoading({
      title: '加载中...',
    })
    const data = await getRegistrationActivityInfoAPI(activityId, shareRecordId)
    if (isEmpty(data)) {
      return activityNotExistHandler()
    }
    isFirstLoading.value = false
    activityInfo.value = data
    wx.setNavigationBarTitle({
      title: data.activityTitle,
    })
    handleGetBannerPictures(activityId)
    handleGetPictures(activityId)
    if (data.backgroundMusic) {
      initAudio(data.backgroundMusic)
      hasBackgroundMusic.value = true
    }
    uni.hideLoading()
  } catch (err) {
    uni.hideLoading()
  }
}

/**
 * 获取活动banner遮罩展示及文案
 */
const activityBannerState = computed(() => {
  if (isEmpty(activityInfo.value)) {
    return { showMask: false, text: '' }
  }
  const { activityStateCode } = activityInfo.value
  if (activityStateCode === ActivityStateEnums.Ended) {
    return { showMask: true, text: '活动已结束' }
  }
  if (activityStateCode === ActivityStateEnums.Unpublished) {
    return { showMask: true, text: '活动已下架' }
  }
  return { showMask: false, text: '' }
})

/**
 * 活动说明列表
 */
interface IDescItem {
  icon: string
  label: string
  name: string
}

const activityInfoList = computed((): IDescItem[] => {
  const {
    activityDate,
    deadlineTime,
    activityPrice,
    platformed,
    limitedQuota,
    activityQuota,
    activityDirector,
    directorPhoneNumber,
    activityAddress,
    isOptionalMerchant,
    optionalMerchantQuantity,
    merchantCourseQuantity,
  } = activityInfo.value
  const list = [
    {
      icon: shijian,
      label: '活动时间',
      name: activityDate,
    },
    {
      icon: time,
      label: '活动报名截至时间',
      name: deadlineTime,
    },
    {
      icon: money,
      label: '活动费用',
      name: '￥' + activityPrice + '元/人',
    },
    {
      icon: people,
      label: '活动人数',
      name: platformed ? '不限' : !limitedQuota ? '不限' : activityQuota + '人',
    },
    {
      icon: leader,
      label: '活动负责人',
      name: activityDirector,
    },
    {
      icon: phone,
      label: '活动负责人电话',
      name: directorPhoneNumber,
    },
    {
      icon: address,
      label: '活动地址',
      name: activityAddress,
    },
  ].filter((item) => (platformed ? item.label != '活动负责人电话' : item))
  if (isOptionalMerchant) {
    return [
      ...list.splice(0, 3),
      {
        label: '',
        icon: organization,
        name: '任选' + optionalMerchantQuantity + '家机构',
      },
      {
        label: '',
        icon: course,
        name: '每家机构提供' + merchantCourseQuantity + '节课程',
      },
    ]
  }
  return list
})

const pageActivityId = ref<number>()
const pageShareRecordId = ref<number>()
const isFirstLoading = ref<boolean>(false)
const IdType = number | null | undefined

onLoad((options: any) => {
  const { activityId, shareRecordId, scene } = options
  isFirstLoading.value = true
  refreshActivityInfo(activityId, shareRecordId, scene)
})

/**
 * 刷新活动详情
 * @param queryActivityId 请求活动编号
 * @param queryShareRecordId 请求活动分享标识
 * @param scene 场景值
 */
const refreshActivityInfo = async (
  queryActivityId?: IdType,
  queryShareRecordId: IdType,
  scene?: string | undefined | null,
) => {
  // 当前活动编号不存在 获取编号信息
  if (isEmpty(pageActivityId.value)) {
    // 当前query不存在活动编号和场景值 则活动不存在
    if (isEmpty(queryActivityId) && isEmpty(scene)) {
      return activityNotExistHandler()
    }
    const { activityId, shareRecordId } = await activityIdHandler(queryActivityId, scene)
    if (isEmpty(activityId)) {
      return activityNotExistHandler()
    }
    pageActivityId.value = activityId
    pageShareRecordId.value = queryShareRecordId || shareRecordId
  }
  accountAuthorizeLogin()
  loadActivityInfo(pageActivityId.value, pageShareRecordId.value)
}

onShow(() => {
  // 关闭分享弹窗
  sharePopup.value?.close()
  // 因第一次页面加载时会同步触发onLoad和onShow事件回调
  // isFirstLoading 判断是否是页面进入时加载数据
  if (!isFirstLoading.value) {
    refreshActivityInfo()
  }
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
  background-color: #fff;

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
        height: 44rpx;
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
      width: 100%;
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
        border-radius: 40rpx;
        font-size: 24rpx;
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
        width: 100vw;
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
.banner {
  position: relative;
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
}

.video {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  z-index: 99;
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
