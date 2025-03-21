<template>
  <view class="vote-page">
    <CostomVideo :src="activityInfo.backgroundMusic" />

    <view class="banner">
      <image
        class="img"
        src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/voteBanner.svg"
        mode="widthFix"
      />
      <view class="end" v-if="activityBannerState.showMask">{{ activityBannerState.text }}</view>
    </view>
    <!-- 投票排名区域 -->
    <view class="vote-list">
      <view class="vote-header">
        <text class="title">投票排名</text>
        <text class="remain-votes">剩余票数：{{ remainVotes }}</text>
      </view>

      <!-- 排名卡片 -->
      <view class="rank-cards">
        <view
          :class="['card', `type_${index + 1}`]"
          v-for="(item, index) in rankList"
          :key="item.playerId"
          @click="handlegodetail(item)"
        >
          <view class="cardBg">
            <image
              class="img"
              src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/first.svg"
              mode="widthFix"
              v-if="index === 0"
            />
            <image
              class="img"
              src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/second.svg"
              mode="widthFix"
              v-else-if="index === 1"
            />
            <image
              class="img"
              src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/third.svg"
              mode="widthFix"
              v-else-if="index === 2"
            />
          </view>
          <view class="noun"> 第{{ index + 1 }}名 </view>
          <view class="avatar">
            <image class="img" :src="item.playerAvatarUrl" mode="aspectFill" v-if="item.playerAvatarUrl" />
            <view class="empty" v-else-if="item.playerName">{{ item.playerName[0] }}</view>
          </view>
          <view class="name">{{ item.playerName }}</view>
          <view class="info">
            <view class="num">
              {{ item.playerSerialNumber }}
            </view>
            <view class="sum">{{ item.pollQuantity }}</view>
          </view>
          <view
            :class="[
              'btn',
              {
                active:
                  activityInfo.activityStateCode !== ActivityStateEnums.Ended &&
                  activityInfo.activityStateCode !== ActivityStateEnums.Unpublished,
              },
            ]"
            @click.stop="handleVote(item)"
          >
            投票
          </view>
        </view>
      </view>
    </view>

    <uni-popup ref="successPopup" type="center">
      <view class="successPopup">
        <view class="close" @click="successPopup.close()">
          <image
            class="img"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/close.svg"
            mode="widthFix"
          />
        </view>
        <view class="goodsImg">
          <image
            class="img"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/success.svg"
            mode="widthFix"
          />
        </view>
        <view class="title">投票成功</view>
        <view class="button" @click="successPopup.close()"> 继续投票 </view>
      </view>
    </uni-popup>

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
    <CustomAuth
      ref="customAuthorizeRef"
      @on-cancel-login="hanldeOnClosed"
      @on-cancel-authorize="hanldeOnClosed"
      @on-login-failed="hanldeOnClosed"
      @on-authorize-failed="hanldeOnClosed"
      @onClosed="hanldeOnClosed"
      @onLogged="handleLogged"
    />
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline, onShow } from '@dcloudio/uni-app'
import { useAccountStore } from '@/stores'
import {
  getVotingActivityCustomerChanceAPI,
  getVotingActivityInfoAPI,
  getVotingActivityPlayerRankingRecordAPI,
  involvedActivityVotingAPI,
} from '@/https/activity/voting'
import { isEmpty, objectToQueryString } from '@/utils/common'
import { VotingActivityInfoResponse, VotingActivityPlayerRankingRecordResponse } from '@/https/activity/voting/index.d'
import { ActivityStateEnums } from '@/types/enums.d'
import { activityIdHandler, activityNotExistHandler } from '../common'
import { useActivityShare } from '@/core/hooks/useActivityShare'

const { checkLoginState, accountAuthorizeLogin } = useAccountStore()
const { generateShareAppMessage } = useActivityShare()

const customAuthorizeRef = ref() // 授权弹窗
const successPopup = ref<any>(null) // 成功弹窗
const shareRecordId = ref<number>() // 分享记录编号
const activityInfo = ref<VotingActivityInfoResponse>({} as VotingActivityInfoResponse) // 活动详情
const rankList = ref<VotingActivityPlayerRankingRecordResponse[]>([]) // 排名列表数据
const remainVotes = ref(0) // 剩余票数

/**
 * 获取当前客户投票活动投票机会数据
 * @param activityId 活动编号
 */
const getVoteChance = async (activityId: number) => {
  const { chanceQuantity } = await getVotingActivityCustomerChanceAPI(activityId)
  remainVotes.value = chanceQuantity || 0
}
/**
 * 获取投票活动选手排名记录
 * @param activityId 活动编号
 */
const getVoteList = async (activityId: number) => {
  const { items } = await getVotingActivityPlayerRankingRecordAPI(activityId)
  rankList.value = items
}
/**
 * 跳转选手详情
 * @param item 选手信息
 */
const handlegodetail = (item: VotingActivityPlayerRankingRecordResponse) => {
  const { playerId, activityId } = item
  const { activityStateCode } = activityInfo.value
  uni.navigateTo({
    url: `/pages/activity/vote/detail?playerId=${playerId}&activityId=${activityId}&activityStateCode=${activityStateCode}`,
  })
}

/**
 * 取消授权处理
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}
/**
 * 登陆成功处理
 */
const handleLogged = async (playerId: number) => {
  hanldeOnClosed()
  if (remainVotes.value <= 0) {
    uni.showToast({
      title: '已无剩余票数',
      icon: 'none',
    })
    return
  }

  const {
    data: { state },
    msg,
  } = await involvedActivityVotingAPI({ activityId: activityInfo.value.activityId, playerId: playerId })
  if (state) {
    uni.showToast({
      title: '投票成功',
      icon: 'none',
    })
    successPopup.value.open()
    getVoteList(activityInfo.value.activityId)
    getVoteChance(activityInfo.value.activityId)
  } else {
    uni.showToast({
      title: msg || '投票失败',
      icon: 'none',
    })
  }
}
/**
 * 点击投票
 * @params item 选手信息
 */
const handleVote = async (item: VotingActivityPlayerRankingRecordResponse) => {
  if (
    activityInfo.value.activityStateCode == ActivityStateEnums.Ended ||
    activityInfo.value.activityStateCode == ActivityStateEnums.Unpublished
  )
    return
  const { isLogin } = await checkLoginState()
  if (!isLogin) {
    customAuthorizeRef.value.showLoginPopup()
    return Promise.resolve()
  }
  handleLogged(item.playerId)
}

/**
 * 跳转页面
 * @param url 跳转页面路径
 */
const nextPage = (url: string) => {
  uni.navigateTo({
    url,
  })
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
 * @params shareRecordId 分享记录编号
 */
const loadActivityInfo = async (activityId: number, shareRecordId: number) => {
  uni.showLoading({
    title: '加载中...',
  })
  getVoteList(activityId)
  getVoteChance(activityId)
  try {
    const data = await getVotingActivityInfoAPI(activityId)
    if (isEmpty(data)) {
      return activityNotExistHandler()
    }
    isFirstLoading.value = false
    activityInfo.value = data
    wx.setNavigationBarTitle({
      title: data.activityTitle,
    })
  } catch (err: any) {
    uni.showToast({
      title: err?.msg || '网络错误，换个网络试试',
      icon: 'none',
    })
  } finally {
    uni.hideLoading()
  }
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
  const query = objectToQueryString({ activityId, shareRecordId: shareRecordId.value })
  return {
    title: activityTitle,
    query,
    imageUrl: activitySharePicture,
  }
})

const pageActivityId = ref<number>()
const pageShareRecordId = ref<number>()
const isFirstLoading = ref<boolean>(false)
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

onLoad((options: any) => {
  const { activityId, shareRecordId, scene } = options
  isFirstLoading.value = true
  refreshActivityInfo(activityId, shareRecordId, scene)
})

onShow(() => {
  // 因第一次页面加载时会同步触发onLoad和onShow事件回调
  // isFirstLoading 判断是否是页面进入时加载数据
  if (!isFirstLoading.value) {
    refreshActivityInfo()
  }
})
</script>

<style lang="scss">
.beMember {
  width: 120rpx;
  position: relative;
  position: fixed;
  right: 20rpx;
  top: 80vh;
  z-index: 9;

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

.banner {
  width: 100%;
  position: relative;

  .img {
    width: 100%;
    display: block;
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

  .noActive {
    width: 100%;
    height: 100%;
    position: absolute;
    left: 0;
    top: 0;
    background-color: rgba(62, 59, 65, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 72rpx;
    color: #e2e2e2;
    z-index: 2;
  }
}

.vote-page {
  min-height: 100vh;
  background-color: #8b62e2;
}

.header {
  text-align: center;
  padding: 20rpx 0;

  .title {
    font-size: 32rpx;
    font-weight: 500;
  }
}

.activity-name {
  padding: 58rpx 68rpx 0rpx 48rpx;
  height: 300rpx;
  position: relative;
  display: flex;
  justify-content: space-between;
  background: linear-gradient(209deg, rgba(203, 187, 255, 0.8) 0%, rgba(255, 255, 255, 0.02) 100%);

  .name {
    font-size: 52rpx;
    color: #2f1b7a;
    font-weight: bold;
    display: block;
  }

  .sub-name {
    font-size: 52rpx;
    color: #2f1b7a;
    margin-top: 10rpx;
    font-weight: bold;
    display: block;
  }

  .trophy {
    width: 240rpx;
    height: 240rpx;
  }
}

.vote-list {
  padding: 40rpx 30rpx;
  background: #ffffff;
  border-radius: 48rpx 48rpx 0 0;
  width: 100%;
  height: calc(100vh - 488rpx);

  .vote-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 28rpx;
    line-height: 1;
    padding-bottom: 30rpx;

    .title {
      font-size: 34rpx;
      color: #8041e6;
    }

    .remain-votes {
      font-size: 28rpx;
      color: #0d0919;
    }
  }
}

.rank-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 22rpx;
  padding: 30rpx;
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  height: calc(100% - 60rpx);
  padding-bottom: calc(30rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;

  &::-webkit-scrollbar {
    display: none;
  }

  .card {
    position: relative;
    border-radius: 24rpx;
    background-color: #f8f7fa;
    width: calc((100% - 22rpx) / 2);
    padding: 60rpx 30rpx 30rpx;
    box-sizing: border-box;

    .cardBg {
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
      z-index: 1;

      .img {
        width: 100%;
        display: block;
      }
    }

    .noun {
      position: absolute;
      z-index: 2;
      top: 0;
      left: 0;
      width: 144rpx;
      height: 48rpx;
      border-radius: 24rpx 0 24rpx 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24rpx;
      background-color: rgba(128, 65, 230, 0.1);
      color: #8041e6;
    }

    .avatar {
      width: 160rpx;
      height: 160rpx;
      margin: auto;
      border-radius: 50%;
      overflow: hidden;
      border: 2rpx solid #fff;

      position: relative;
      z-index: 2;

      .img {
        width: 100%;
        height: 100%;
      }

      .empty {
        width: 100%;
        height: 100%;
        background-color: #8041e6;
        color: #fff;
        font-size: 32rpx;
      }
    }

    .name {
      padding: 24rpx;
      text-align: center;
      font-size: 32rpx;
      color: #0d0919;
      position: relative;
      z-index: 2;
    }

    .info {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 2;
      padding-bottom: 24rpx;

      .num {
        font-size: 28rpx;
        color: #0d0919;
      }

      .sum {
        font-size: 28rpx;
        color: #0d0919;
      }
    }

    .btn {
      position: relative;
      z-index: 2;
      background-color: rgb(197, 197, 197);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 232rpx;
      height: 56rpx;
      border-radius: 28rpx;
      margin: auto;

      &.active {
        background-color: #8041e6;
      }
    }

    &.type_1 {
      .noun {
        background-color: #fdac3c;
        color: #fff;
      }
    }

    &.type_2 {
      .noun {
        background-color: #ff5aab;
        color: #fff;
      }
    }

    &.type_3 {
      .noun {
        background-color: #676aff;
        color: #fff;
      }
    }
  }
}

.number-box {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .number {
    font-size: 24rpx;
    color: #999;
  }
}

.successPopup {
  position: relative;
  background-color: #fff;
  border-radius: 32rpx;
  width: 640rpx;
  overflow: hidden;

  .close {
    width: 32rpx;
    position: absolute;
    top: 40rpx;
    right: 30rpx;

    .img {
      width: 100%;
    }
  }

  .goodsImg {
    margin: auto;
    margin-top: 120rpx;
    border-radius: 50%;
    overflow: hidden;
    width: 272rpx;

    .img {
      width: 100%;
    }
  }

  .title {
    padding-top: 48rpx;
    font-size: 34rpx;
    color: #0d0919;
    text-align: center;
    font-weight: bold;
  }

  .button {
    width: 320rpx;
    height: 72rpx;
    margin: auto;
    border-radius: 36rpx;
    background-color: #8041e6;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 64rpx;
    margin-bottom: 54rpx;
  }
}
</style>
