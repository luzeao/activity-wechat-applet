<template>
  <view class="vote-page">
    <!-- 活动名称区域 -->
    <view
      class="audio"
      v-if="
        activityInfo.activityStateCode !== ActivityStateEnums.Ended &&
        activityInfo.activityStateCode !== ActivityStateEnums.Unpublished
      "
    >
      <view class="video-box" v-if="hasBackgroundMusic" @click="changeStateMusic">
        <image :class="['img', { active: musicActive }]" src="@/assets/icons/music.png"> </image>
        <view class="text">{{ musicActive ? '播放中' : '已暂停' }}</view>
      </view>
    </view>

    <view class="banner">
      <image class="img" src="@/assets/activity/voteBanner.svg" mode="widthFix" />
      <view class="noActive" v-if="activityInfo.activityStateCode === ActivityStateEnums.Unpublished">
        活动已下架
      </view>
      <view class="noActive" v-if="activityInfo.activityStateCode === ActivityStateEnums.Ended"> 活动已结束 </view>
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
            <image class="img" src="@/assets/activity/first.svg" mode="widthFix" v-if="index === 0" />
            <image class="img" src="@/assets/activity/second.svg" mode="widthFix" v-else-if="index === 1" />
            <image class="img" src="@/assets/activity/third.svg" mode="widthFix" v-else-if="index === 2" />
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
          <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
        </view>
        <view class="goodsImg">
          <image class="img" src="@/assets/activity/success.svg" mode="widthFix" />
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
        src="@/assets/images/closeBag.svg"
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
import { ref, reactive, onUnmounted } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { useAccountStore } from '@/stores'
import {
  getVotingActivityCustomerChanceAPI,
  getVotingActivityInfoAPI,
  getVotingActivityPlayerRankingRecordAPI,
  involvedActivityVotingAPI,
} from '@/https/activity/voting'
import { isNotEmpty } from '@/utils/common'
import { getActivityQRCodeSceneInfoAPI } from '@/https/activity'
import { VotingActivityPlayerRankingRecordResponse } from '@/https/activity/voting/index.d'
import { ActivityStateEnums } from '@/types/enums.d'
const { checkLoginState, accountAuthorizeLogin } = useAccountStore()
const customAuthorizeRef = ref()
const activityId = ref<number>()
const successPopup = ref<any>(null)
const shareData = reactive({
  title: '',
  path: '',
  imageUrl: '',
})

const getVoteChance = async (activityId: number) => {
  const { chanceQuantity } = await getVotingActivityCustomerChanceAPI(activityId)
  remainVotes.value = chanceQuantity || 0
}
const getVoteList = async (activityId: number) => {
  const { items } = await getVotingActivityPlayerRankingRecordAPI(activityId)
  rankList.value = items
  shareData.imageUrl = rankList.value[0].playerAvatarUrl
}
const getActivityDetail = async (activityId: number) => {
  uni.showLoading({
    title: '加载中...',
  })
  try {
    activityInfo.value = await getVotingActivityInfoAPI(activityId)
    const { activityTitle, backgroundMusic } = activityInfo.value
    shareData.title = activityTitle
    if (isNotEmpty(backgroundMusic)) {
      initAudio(backgroundMusic)
      hasBackgroundMusic.value = true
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
const handlegodetail = (item: VotingActivityPlayerRankingRecordResponse) => {
  const { playerId, activityId } = item
  const { activityStateCode } = activityInfo.value
  uni.navigateTo({
    url: `/pages/activity/vote/detail?playerId=${playerId}&activityId=${activityId}&activityStateCode=${activityStateCode}`,
  })
}

// 活动详情
const activityInfo = ref<any>({})
// 排名列表数据
const rankList = ref<VotingActivityPlayerRankingRecordResponse[]>([])
// 剩余票数
const remainVotes = ref(0)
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
  } = await involvedActivityVotingAPI({ activityId: activityId.value, playerId: playerId })
  if (state) {
    uni.showToast({
      title: '投票成功',
      icon: 'none',
    })
    successPopup.value.open()
    getVoteList(activityId.value)
    getVoteChance(activityId.value)
  } else {
    uni.showToast({
      title: msg || '投票失败',
      icon: 'none',
    })
  }
}
// 投票方法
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
const getActivityId = async (sceneRecordId: string) => {
  const { activityId: id } = await getActivityQRCodeSceneInfoAPI(sceneRecordId)
  activityId.value = id
}

const musicActive = ref(true)
const hasBackgroundMusic = ref()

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

onShareAppMessage(() => {
  return {
    title: shareData.title,
    path: '/pages/activity/vote/index?activityId' + activityId.value,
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

onLoad((options: any) => {
  const scene = decodeURIComponent(options.scene)

  if (scene !== 'undefined') {
    getActivityId(scene)
  }
  if (options.activityId) {
    activityId.value = options.activityId
    accountAuthorizeLogin()
    getVoteList(activityId.value)
    getVoteChance(activityId.value)
    getActivityDetail(activityId.value)
  }
})

onUnmounted(() => {
  disposeAudio()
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

.audio {
  position: fixed;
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

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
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
