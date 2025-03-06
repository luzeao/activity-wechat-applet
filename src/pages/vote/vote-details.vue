<template>
  <view class="vote-details">
    <navigationBar :background="'transparent'" :fixed="true" :title="state.title"></navigationBar>
    <view class="vote-bg">
      <view class="vote-header">
        <view class="vote-name"> 跳绳比赛投票 </view>
        <!-- <view class="vote-rank">
				<image style="width: 28rpx;height: 28rpx;margin-right: 10rpx;" src="https://oss.qieziyk.com/customer-applet/voting-activity/rank_icon@2x.png"></image>
				排名奖励
			</view> -->
        <view v-if="state.voteDetails.ended" class="vote-status"> 本次活动已经结束！敬请期待… </view>
        <view class="vote-status vote-duration">
          距离本次投票结束还有：
          <view>{{ state.voteDetails.time.days }}</view
          >天 <view>{{ state.voteDetails.time.hours }}</view
          >时 <view>{{ state.voteDetails.time.minutes }}</view
          >分 <view>{{ state.voteDetails.time.seconds }}</view
          >秒
        </view>
      </view>
      <view class="vote-main">
        <view class="main-text"></view>
        <view class="main-content">
          <view v-for="(items, index) in state.voteDetails.rankList" :key="index" class="content-items">
            <view @click="goVoteDetail(items)" :class="'avater-' + (index + 1)">
              <image style="width: 160rpx; height: 160rpx; border-radius: 50%" :src="items.playerAvatarUrl"></image>
              <text v-if="index + 1 > 3">{{ index + 1 }}</text>
            </view>
            <view @click="goVoteDetail(items)">
              {{ items.playerName }}
              <text>{{ items.playerPoll }}</text>
            </view>
            <view class="btn">
              <getPhone @PhoneFinsh="participateInVoting($event, items)"></getPhone>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onHide, onLoad, onUnload } from '@dcloudio/uni-app'
import { reactive } from 'vue'
import { callbackTime } from '@/utils/common'
import { getVotingActivity, getVotingRankData, involvedVoting } from '@/api/activity'

let timer = null
const state = reactive({
  title: '',
  queryData: {},
  voteDetails: {
    rankList: [],
    time: {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    },
  },
}) as any

onLoad((query: any) => {
  state.queryData = query
  init()
})

onUnload(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
onHide(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})

// 初始化
const init = async () => {
  const voteRes = (await getVotingActivity(state.queryData?.id)) as any
  const rankRes = (await getVotingRankData(state.queryData?.id)) as any
  if (voteRes.code === 2000) {
    state.voteDetails =
      {
        ...voteRes.data,
        rankList: rankRes.data?.items || [],
        time: callbackTime(voteRes.data?.endTime),
      } || {}
    state.title = voteRes.data?.activityName
    updateTime()
  } else {
    uni.showToast({
      title: voteRes?.msg,
      icon: 'error',
    })
  }
}

// 投票详情
const goVoteDetail = (record: any) => {
  uni.navigateTo({
    url: `/pages/vote/detail?id=${state.queryData.id}&playerId=${record.playerId}`,
  })
}

// 更新时间
const updateTime = () => {
  timer = setInterval(() => {
    state.voteDetails.time = callbackTime(state.voteDetails?.endTime)
  }, 1000)
}

// 参与投票
const participateInVoting = async (checkLogin: boolean, record: any) => {
  if (!checkLogin) return
  const invoRes = await involvedVoting({ activityId: state.queryData?.id, playerId: record?.playerId })
  if (invoRes.code === 2000) {
    uni.showToast({
      title: '投票成功',
    })
    init()
  } else {
    uni.showToast({
      title: invoRes.msg,
      icon: 'none',
    })
  }
}
</script>

<style lang="scss">
.vote-details {
  width: 100%;
  height: 2128rpx;
  .vote-bg {
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: relative;
    background: url('https://oss.qieziyk.com/customer-applet/voting-activity/bg@2x.png') no-repeat center;
    background-size: 100% auto;
    .vote-header {
      width: calc(100% - 60rpx);
      margin-left: 30rpx;
      height: 308rpx;
      background: url('https://oss.qieziyk.com/customer-applet/voting-activity/top_titlr@2x.png') no-repeat center;
      background-size: 100% auto;
      margin-top: 156rpx;
      position: relative;
      display: inline-block;
      .vote-rank {
        position: absolute;
        width: 194rpx;
        right: -30rpx;
        top: 20rpx;
        height: 58rpx;
        border-radius: 200rpx 0 0 200rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #0431ff;
        font-size: 24rpx;
        background-color: #ffbab5;
      }
      .vote-status {
        position: absolute;
        left: -30rpx;
        bottom: 0;
        width: 654rpx;
        color: #222222;
        font-size: 26rpx;
        display: flex;
        align-items: center;
        padding-left: 30rpx;
        height: 86rpx;
        background: url('https://oss.qieziyk.com/customer-applet/voting-activity/yellow_bg@2x.png') no-repeat center;
        background-size: 100% auto;
      }
      .vote-duration {
        > view {
          width: 40rpx;
          height: 40rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4rpx;
          margin: 0 10rpx 0 0;
          color: white;
          background-color: #086cff;
        }
        > view:nth-child(n + 2) {
          margin-left: 10rpx;
        }
      }
      .vote-name {
        width: 100%;
        color: #ffffff;
        font-size: 84rpx;
        margin-top: 86rpx;
        font-weight: bold;
        text-align: center;
      }
    }
    .vote-main {
      width: calc(100% - 30rpx);
      height: 1516rpx;
      background: url('https://oss.qieziyk.com/customer-applet/voting-activity/content_bg@2x.png') no-repeat center;
      background-size: 100% auto;
      margin-top: 40rpx;
      overflow: hidden;
      .main-text {
        width: 100%;
        height: 56rpx;
        background: url('https://oss.qieziyk.com/customer-applet/voting-activity/rank_title@2x.png') no-repeat center;
        background-size: 248rpx 100%;
        margin-top: 92rpx;
      }
      .main-content {
        height: 1500rpx;
        width: calc(100% - 30rpx);
        margin-left: 30rpx;
        overflow-y: auto;
        .content-items {
          width: 334rpx;
          height: 412rpx;
          margin-top: 26rpx;
          float: left;
          > view:nth-child(1) {
            width: 212rpx;
            height: 190rpx;
            display: flex;
            align-items: center;
            justify-content: center;
            padding-left: 60rpx;
            position: relative;
            text {
              position: absolute;
              bottom: 0;
              left: 0;
              width: 60rpx;
              height: 60rpx;
              border-radius: 50%;
              background-color: #62b4ff;
              text-align: center;
              justify-content: center;
            }
          }
          .avater-1 {
            background: url('https://oss.qieziyk.com/customer-applet/voting-activity/no1@2x.png') no-repeat 60rpx center;
            background-size: 212rpx 100%;
          }
          .avater-2 {
            background: url('https://oss.qieziyk.com/customer-applet/voting-activity/no2@2x.png') no-repeat 60rpx center;
            background-size: 212rpx 100%;
          }
          .avater-3 {
            background: url('https://oss.qieziyk.com/customer-applet/voting-activity/n3@2x.png') no-repeat 60rpx center;
            background-size: 212rpx 100%;
          }
          > view:nth-child(2) {
            margin-top: 32rpx;
            color: #222222;
            font-weight: bold;
            display: flex;
            align-items: center;
            font-size: 28rpx;
            padding-left: 60rpx;
            position: relative;
            width: calc(100% - 60rpx);
            text {
              position: absolute;
              right: 60rpx;
              font-weight: 500;
              color: #999999;
              font-size: 22rpx;
            }
          }
          .btn {
            width: 220rpx;
            height: 62rpx;
            margin-left: 60rpx;
            background: url('https://oss.qieziyk.com/customer-applet/voting-activity/button@2x.png') no-repeat center;
            background-size: 248rpx 100%;
            margin-top: 34rpx;
          }
        }
      }
    }
  }
}
</style>
