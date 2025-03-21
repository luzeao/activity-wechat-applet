<template>
  <CostomSharePopup ref="costomeSharePopup" />
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <CostomVideo :src="activityInfo.backgroundMusic" />
      <view style="position: relative">
        <view class="end" v-if="activityBannerState.showMask">{{ activityBannerState.text }}</view>
        <swiper class="swiperbox" :indicator-dots="true" :interval="3000" :autoplay="true" :circular="true">
          <swiper-item v-for="(item, index) in bannerPictures" :key="index">
            <image :src="item.pictureUrl" alt="" style="width: 100%; height: 488rpx" mode="aspectFit"></image>
          </swiper-item>
        </swiper>
        <view class="banner">
          <image
            class="bg"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/time_bg.svg"
            mode="widthFix"
            v-if="newTime.time >= 0"
          />
          <image
            class="bg"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/time_bg_no.svg"
            mode="widthFix"
            v-else
          />
          <view class="bannerTag">
            <view class="info">
              <view class="peopleNum"> {{ activityInfo.requiredQuantity }}人成团 </view>
              <view class="price">
                <view class="new"><text class="small">￥</text>{{ activityInfo.activityPrice }}</view>
                <view class="old"> ￥{{ activityInfo.originalPrice }} </view>
              </view>
            </view>

            <view class="countDown" v-if="activityInfo.enabledActivityCountdown">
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
          <view class="title">{{ activityInfo.activityTitle }}</view>
          <view class="enableJoin">
            <view class="text type_1" v-if="activityInfo.onlyNew">老学员不可参加</view>
            <view class="text type_2" v-else>本活动老学员可参加</view>
          </view>
          <view class="tagList" v-if="activityInfo.activityTags?.length">
            <view class="tagItem" v-for="(item, key) in activityInfo.activityTags" :key="key">
              {{ item }}
            </view>
          </view>
          <view class="address">
            <image
              class="icon"
              src="https://oss.qieziyk.com/project/customer-wechat-applet/images/address_icon.svg"
              mode="widthFix"
            />
            <view class="text">{{ activityInfo.activityAddress }}</view>
          </view>
        </view>

        <view class="join" v-if="joinsList && joinsList.length > 0">
          <view class="header">
            <view class="title">这些人已拼，快快参与吧</view>
            <view class="findMore">
              查看全部
              <image
                class="icon"
                src="https://oss.qieziyk.com/project/customer-wechat-applet/images/right.svg"
                mode="widthFix"
              />
            </view>
          </view>
          <view class="list">
            <view class="item" v-for="(item, key) in joinsList" :key="key">
              <view class="info">
                <template v-if="item.involvedCustomerItems && item.involvedCustomerItems.length > 0">
                  <view class="avatar">
                    <div
                      class="aItem"
                      v-for="(e, i) in item.involvedCustomerItems"
                      :key="i"
                      :style="{ transform: `translateX(${-17 * i}rpx)` }"
                    >
                      <CostomAvatar
                        :src="e.customerAvatar ? e.customerAvatar : e.customerName"
                        :showAvatar="e.customerAvatar"
                      />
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
                        activityInfo.activityStateCode === ActivityStateEnums.Ended ||
                        activityInfo.activityStateCode === ActivityStateEnums.Unpublished,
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
          <image src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/shouye_icon.png" class="img" />
          <view class="text">分享</view>
        </view>
      </view>
      <view class="btns">
        <view
          :class="[
            'btn',
            {
              disable:
                activityInfo.activityStateCode === ActivityStateEnums.Ended ||
                activityInfo.activityStateCode === ActivityStateEnums.Unpublished,
            },
          ]"
          @click="handleClick('3')"
          style="border-radius: 36rpx 0 0 36rpx"
        >
          <text class="text">原价购买</text>
          <text class="currency">￥</text>
          <text class="price"> {{ activityInfo.originalPrice }}</text>
        </view>
        <view
          :class="[
            'btn',
            {
              disable:
                activityInfo.activityStateCode === ActivityStateEnums.Ended ||
                activityInfo.activityStateCode === ActivityStateEnums.Unpublished,
            },
          ]"
          @click="handleClick('1')"
          style="border-radius: 0 36rpx 34rpx 0"
        >
          <text class="text">立即拼单</text>
          <text class="currency">￥</text>
          <text class="price"> {{ activityInfo.activityPrice }}</text>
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
        src="https://oss.qieziyk.com/project/customer-wechat-applet/images/closeBag.svg"
        mode="widthFix"
        @click.stop="activityInfo.enableRecommendExpert = false"
      />
    </view>

    <uni-popup ref="sharePopup" type="center">
      <view class="sharePopup">
        <view class="close" @click="sharePopup.close()">
          <image
            class="img"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/close.svg"
            mode="widthFix"
          />
        </view>
        <view class="title"> 分享至 </view>
        <view class="list">
          <button open-type="share" class="item">
            <view class="icon">
              <image
                class="img"
                src="https://oss.qieziyk.com/project/customer-wechat-applet/images/pyq.svg"
                mode="widthFix"
              />
            </view>
            <view class="text">微信</view>
          </button>
          <view class="item" @click="shareTimeLine">
            <view class="icon">
              <image
                class="img"
                src="https://oss.qieziyk.com/project/customer-wechat-applet/images/timeLine.svg"
                mode="widthFix"
              />
            </view>
            <view class="text">朋友圈</view>
          </view>
        </view>

        <view class="action">
          <view class="cancel" @click="sharePopup.close()"> 取消 </view>
        </view>
      </view>
    </uni-popup>
    <uni-popup ref="shareGroupPopup" type="center" :is-mask-click="false" v-if="isShowGroupShareData">
      <!-- groupShareData -->
      <view class="GroupPopup">
        <view class="title">
          <view class="avatar">
            <image v-if="groupShareData.avatarUrl" :src="groupShareData.avatarUrl" class="image" />
            <view v-else class="image">
              {{ groupShareData.customerName[0] }}
            </view>
          </view>
          <view class="customerName">{{ groupShareData.customerName }}</view>
          <view class="text">给你分享了活动</view>
        </view>
        <view class="image">
          <image :src="groupShareData.activityCoverPictureUrl" />
        </view>
        <view class="name-price">
          <view class="name">{{ groupShareData.activityTitle }}</view>
          <view class="price">
            <view class="old"><span style="font-size: 24rpx">￥</span>{{ groupShareData.originalPrice }}</view>
            <view class="new"><span style="font-size: 24rpx">￥</span>{{ groupShareData.activityPrice }}</view>
          </view>
        </view>
        <view class="button" @click="handleOnAuthorized('2', groupShareData.groupRecordId)">直接拼团</view>
        <view class="close" @click="shareGroupPopup.close()">
          <view class="icon">×</view>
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
import { ref, computed, onUnmounted } from 'vue'
import { onUnload, onLoad, onShareAppMessage, onShareTimeline, onShow, onHide, onBackPress } from '@dcloudio/uni-app'
import { useAccountStore } from '@/stores'
import {
  getGroupBuyingActivityGroupRecordAPI,
  getGroupBuyingActivityInfoAPI,
  getGroupBuyingActivityShareInfoAPI,
} from '@/https/activity/group.buying'
import { exitActivityViewAPI, getActivityBannerPictureRecordAPI, getActivityPictureRecordAPI } from '@/https/activity'
import { ActivityStateEnums } from '@/types/enums.d'
import {
  GroupBuyingActivityInfoResponse,
  GroupBuyingActivityShareInfoResponse,
} from '@/https/activity/group.buying/index.d'
import { activityIdHandler, activityNotExistHandler } from '../common'
import { isEmpty, objectToQueryString } from '@/utils/common'
import { useActivityShare } from '@/core/hooks/useActivityShare'
import { timeRangeBuryingPoint } from '@/utils/buryingPoint'

let interval: any // 倒计时定时器
const sharePopup = ref<any>(null) // 点击分享弹窗
const customAuthorizeRef = ref() // 授权弹窗
const newTime = ref({ day: 0, hours: 0, minutes: 0, seconds: 0, time: 0 }) // 倒计时
const bannerPictures = ref<any>([]) // banner图片
const pictures = ref<any>([]) // 详情图片
const joinsList = ref<any>([]) // 参与列表
const activityInfo = ref<GroupBuyingActivityInfoResponse>({} as GroupBuyingActivityInfoResponse) // 活动信息
const costomeSharePopup = ref()
const shareGroupPopup = ref()
const { checkLoginState, accountAuthorizeLogin } = useAccountStore()

const shareTimeLine = () => {
  sharePopup.value.close()
  costomeSharePopup.value.showPopup()
}
/**
 * 获取详情图片
 * @param activityId 活动编号
 */
const handleGetPictures = async (activityId: number) => {
  const { items } = await getActivityPictureRecordAPI(activityId)
  pictures.value = items
}
/**
 * 获取参与列表
 * @param activityId 活动编号
 */
const handleGetJoinList = async (activityId: number) => {
  const { items } = await getGroupBuyingActivityGroupRecordAPI(activityId)
  joinsList.value = items
}
/**
 * 获取banner图片
 * @params activityId 活动编号
 */
const handleGetBannerPictures = async (activityId: number) => {
  const { items } = await getActivityBannerPictureRecordAPI(activityId)
  bannerPictures.value = items
}

/**
 * 处理授权弹窗关闭
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}

/**
 * 校验通过后执行
 * @params type 1:立即拼单 2:直接拼 3:原价购买
 * @params recordId 点击直接拼的记录id
 */
const handleOnAuthorized = (type: string, recordId: number) => {
  hanldeOnClosed()
  const params = {
    ...activityInfo.value,
    shareRecordId: pageShareRecordId.value,
    recordId: recordId,
    payMent: type,
    activityType: 1,
  }
  uni.setStorageSync('activityOrderConfirmInfo', JSON.stringify(params))
  uni.navigateTo({
    url: `/pages/activity/orderConfirm/index`,
  })
}
/**
 * 点击购买按钮处理
 * @params type 1:立即拼单 2:直接拼 3:原价购买
 * @params recordId 点击直接拼的记录id
 */
const handleClick = async (type: string, recordId?: number) => {
  if (
    activityInfo.value.activityStateCode === ActivityStateEnums.Ended ||
    activityInfo.value.activityStateCode === ActivityStateEnums.Unpublished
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
  handleOnAuthorized(type, recordId!)
}
/**
 * 计算直接拼团倒计时
 * @param endTime 结束时间
 */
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

/**
 * 页面跳转
 */
const nextPage = (url: string) => {
  uni.navigateTo({
    url,
  })
}

/**
 * 倒计时
 */
const timeCountBackwards = (countDown: any) => {
  const formattedEndTime = countDown.replace(/-/g, '/')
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
 * 获取活动详情
 * @params activityId 活动编号
 * @params shareRecordId 分享id
 */
const loadActivityInfo = async (activityId: number, shareRecordId: number) => {
  uni.showLoading({
    title: '加载中...',
  })
  try {
    const data = await getGroupBuyingActivityInfoAPI(activityId, shareRecordId)
    if (isEmpty(data)) {
      return activityNotExistHandler()
    }
    isFirstLoading.value = false
    activityInfo.value = data
    wx.setNavigationBarTitle({
      title: data.activityTitle,
    })

    await handleGetBannerPictures(activityId)
    handleGetPictures(activityId)
    handleGetJoinList(activityId)
    // 计算剩余时间
    if (data.enabledActivityCountdown) {
      timeCountBackwards(data.endActivityDateTime)
    }
  } catch (err: any) {
    uni.showToast({
      title: err?.msg || '网络错误，换个网络试试',
      icon: 'none',
    })
  } finally {
    uni.hideLoading()
  }
}

const pageActivityId = ref<number>()
const pageShareRecordId = ref<number>()
const isFirstLoading = ref<boolean>(false)
const pageGroupRecordId = ref<number | undefined>()
type IdType = number | null | undefined

/**
 * 刷新活动详情
 * @param queryActivityId 请求活动编号
 * @param queryShareRecordId 请求活动分享标识
 * @param scene 场景值
 */
const refreshActivityInfo = async (
  queryActivityId?: IdType,
  queryShareRecordId?: IdType,
  scene?: string | undefined | null,
) => {
  // 当前活动编号不存在 获取编号信息
  if (isEmpty(pageActivityId.value)) {
    // 当前query不存在活动编号和场景值 则活动不存在
    if (isEmpty(queryActivityId) && isEmpty(scene)) {
      return activityNotExistHandler()
    }
    const { activityId, shareRecordId } = await activityIdHandler(queryActivityId, scene!)
    if (isEmpty(activityId)) {
      return activityNotExistHandler()
    }

    pageActivityId.value = activityId as number
    pageShareRecordId.value = queryShareRecordId || shareRecordId || undefined
  }
  await accountAuthorizeLogin()
  loadActivityInfo(pageActivityId.value as number, pageShareRecordId.value as number)
}

const groupShareData = ref<GroupBuyingActivityShareInfoResponse>({} as GroupBuyingActivityShareInfoResponse)
const isShowGroupShareData = computed(() => {
  console.log(!isEmpty(groupShareData.value))

  return !isEmpty(groupShareData.value)
})
/**
 * 获取分享信息
 */
const getShareData = async (activityId: number, shareRecordId: number) => {
  if (isEmpty(activityId) || isEmpty(shareRecordId) || isEmpty(pageGroupRecordId.value)) return
  const data = await getGroupBuyingActivityShareInfoAPI({
    activityId,
    shareRecordId,
    groupRecordId: pageGroupRecordId.value as number,
  })
  if (isEmpty(data)) return
  groupShareData.value = data
  console.log('groupShareData', groupShareData.value)

  setTimeout(() => {
    shareGroupPopup.value?.open()
  }, 500)
}
onLoad(async (options: any) => {
  const { activityId, shareRecordId, scene, shareGroupRecordId } = options
  isFirstLoading.value = true
  pageGroupRecordId.value = shareGroupRecordId || undefined
  refreshActivityInfo(activityId, shareRecordId, scene)
  getShareData(activityId, shareRecordId)
})
onShow(() => {
  // 因第一次页面加载时会同步触发onLoad和onShow事件回调
  // isFirstLoading 判断是否是页面进入时加载数据
  if (!isFirstLoading.value) {
    refreshActivityInfo()
  }
})
onHide(() => {
  timeRangeBuryingPoint(activityInfo.value.viewRecordId)
})
onUnmounted(() => {
  timeRangeBuryingPoint(activityInfo.value.viewRecordId)
})
const { generateShareAppMessage } = useActivityShare()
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
  costomeSharePopup.value.closePopup()
  const { activityId, activityTitle, activitySharePicture } = activityInfo.value
  const query = objectToQueryString({ activityId, shareRecordId: pageShareRecordId.value })
  return {
    title: activityTitle,
    query,
    imageUrl: activitySharePicture,
  }
})
/**
 * 页面卸载
 */
onUnload(() => {
  // 清除定时器
  clearInterval(interval)
})
</script>

<style lang="scss" scoped>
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
          flex: 1;
          display: flex;
          align-items: center;
          gap: 18rpx;

          .avatar {
            flex-shrink: 0;
            display: flex;
            align-items: center;

            .aItem {
              width: 52rpx;
              height: 52rpx;
              border-radius: 50%;
              overflow: hidden;
              // .img {
              //   width: 52rpx;
              //   height: 52rpx;
              //   display: block;
              //   border-radius: 50%;
              // }

              // .empty {
              //   width: 52rpx;
              //   height: 52rpx;
              //   background-color: #8041e6;
              //   color: #fff;
              //   display: flex;
              //   align-content: center;
              //   justify-content: center;
              //   border-radius: 50%;
              //   font-size: 28rpx;
              //   line-height: 52rpx;
              // }
            }
          }

          .name {
            flex: 1;
            display: flex;
            align-items: center;
            gap: 4rpx;

            .nItem {
              .text {
                max-width: 95rpx;
                font-size: 28rpx;
                color: #13111a;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
            }
          }
        }

        .toPay {
          flex-shrink: 0;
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
.GroupPopup {
  width: 640rpx;
  background-color: #fff;
  padding: 30rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: 24rpx;
  position: relative;
  .title {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    .avatar {
      flex-shrink: 0;
      width: 48rpx;
      height: 48rpx;
      display: block;
      border-radius: 50%;
      background-color: rgba(128, 65, 230, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      margin-right: 20rpx;
      image {
        width: 100%;
        height: 100%;
        display: block;
      }
    }
    .customerName {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .text {
      flex-shrink: 0;
      color: rgba(77, 73, 83, 1);
    }
  }
  .image {
    width: 100%;
    height: 435rpx;
    border-radius: 16rpx;
    margin-top: 10rpx;
    overflow: hidden;
    image {
      width: 100%;
      height: 100%;
      display: block;
    }
  }
  .name-price {
    margin: 10rpx 0 26rpx 0;
    .name {
      font-size: 32rpx;
      color: #13111a;
      font-weight: bold;
    }
    .price {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 10rpx;
      .old {
        color: #ff5858;
        text-decoration-line: line-through;
      }
      .new {
        color: #8041e6;
      }
    }
  }
  .button {
    width: 100%;
    height: 96rpx;
    background-color: #8041e6;
    color: #fff;
    font-size: 36rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 48rpx;
  }
  .close {
    width: 60rpx;
    height: 60rpx;
    position: absolute;
    bottom: -120rpx;
    left: 50%;
    transform: translateX(-50%);
    .icon {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      border: 5rpx solid #fff;
      font-size: 50rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      padding-bottom: 10rpx;
      box-sizing: border-box;
    }
  }
}
</style>
