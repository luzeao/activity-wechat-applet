<template>
  <navigationBar :background="'transparent'" :fixed="true" :title="infoData.activityName"></navigationBar>
  <view class="vote">
    <view class="vote-top">
      <image class="vote-top-header" :src="infoData.useInfo.playerAvatarUrl"></image>
      <view class="vote-top-text">
        <view class="vote-top-title">{{ infoData.useInfo.playerName }}</view>
      </view>
      <view class="vote-info">
        <view class="vote-info-item">
          <view class="vote-info-item-num">{{ infoData.useInfo.playerRanking }}</view>
          <view class="vote-info-item-text">当前排名</view>
        </view>
        <view class="vote-info-item">
          <view class="vote-info-item-num">{{ infoData.useInfo.playerPoll }}</view>
          <view class="vote-info-item-text">当前票数</view>
        </view>
      </view>
      <view v-html="infoData.activityDetails" class="vote-info-text"></view>
      <view class="vote-info-bottom">
        <view class="vote-info-bottom-btn">
			<getPhone @PhoneFinsh="btnClick($event, 'getVote')">获取更多票数</getPhone>
		</view>
        <view class="vote-info-bottom-btn active">
			<getPhone @PhoneFinsh="btnClick($event, 'voteBtn')">
				<view class="text">投票</view>
				<view class="num-text">剩余票数：{{ infoData.number }}</view>
			</getPhone>
        </view>
      </view>
    </view>
  </view>
  <dialog-vote v-model:visible="dialogVisible" @confirm="voteENd" />
</template>
<script setup lang="ts">
import { ref } from 'vue'
import {
  getVotingRankData,
  getVotingChance,
  involvedVoting,
  purchasePackage,
  getVotingActivity,
} from '@/api/activity'
import dialogVote from '@/components/dialog/dialog-vote.vue'
import { onLoad, onPageScroll, onShow } from '@dcloudio/uni-app'
import { payment } from '@/utils/common'

const queryInfo = ref<Record<string, any>>({
  id: '',
})

const infoData = ref<Record<string, any>>({
  activityTags: [],
  userLists: [],
  useInfo: {},
  status: 'star',
})
const dialogVisible = ref(false)

onLoad((query) => {
  if (query) {
    queryInfo.value = query as Record<string, any>
    getGroupActivityInfo()
  }
})

// 投票结束
const voteENd = async (record: Record<string, any>) => {
  const params = {
	  activityId: queryInfo.value?.id,
	  chancePackageId: record.packageId,
	  playerId: queryInfo.value?.playerId
  };
  const { data, code, msg } = await purchasePackage(params) as any;
  if (code !== 2000) {
	  return uni.showToast({
	  	title:msg
	  })
  }
  payment(data, "支付成功，已投票给当前选手", '用户取消支付')
}

// 获取投票活动详情
const getGroupActivityInfo = async () => {
  try {
    const res = await getVotingActivity<Record<string, any>>(queryInfo.value.id)
	const rankRes = await getVotingRankData(queryInfo.value?.id) as any;
	const chanceRes = await getVotingChance(queryInfo.value?.id) as any;
    const { data, code } = res
    if (code == 2000) {
      data.userLists = data.userLists || []
      infoData.value = { ...data, number: chanceRes.data?.chanceQuantity, useInfo: rankRes?.data?.items?.find((items: any) => items.playerId === queryInfo.value.playerId) };
      uni.setNavigationBarTitle({
        title: data.activityName || '页面标题',
      })
    }
  } catch (e) {
    console.log(e)
  }
}

const btnClick = async (checkLogin: boolean, type: string) => {
  if (!checkLogin) return
  switch (type) {
    case 'voteBtn':
      const invoRes = await involvedVoting({ activityId: queryInfo.value.id, playerId: infoData.value.useInfo?.playerId });
      if (invoRes.code === 2000) {
      	uni.showToast({
      		title:'投票成功'
      	});
		getGroupActivityInfo();
      } else {
      	uni.showToast({
      		title:invoRes.msg,
      		icon: 'none'
      	})
      }
      break
	case 'getVote':
		dialogVisible.value = true
		break
  }
}

onPageScroll((res) => {
  uni.$emit('onPageScroll', res.scrollTop)
})
</script>

<style lang="scss">
.vote {
  position: relative;
  width: 750rpx;
  height: 456rpx;
  background: #ffffff;
  box-sizing: border-box;
  &::after {
    content: '';
    position: fixed;
    left: 0;
    top: 0;
    width: 750rpx;
    height: 456rpx;
    background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
  }
  &-top {
    position: relative;
    z-index: 99;
    background-position: 0 -110rpx;
    border-radius: 32rpx 32rpx 0rpx 0rpx;
    align-items: center;
	top: 306rpx;
	width: 100%;
	background-color: white;
    margin: 20rpx 0 0;
	display: inline-block;
    &::after {
      content: '';
      position: absolute;
      left: 0;
      top: 110rpx;
      width: 750rpx;
      height: 100%;
      background: #ffffff;
    }
    &-header {
      top: -90rpx;
	  position: absolute;
	  margin-left: -90rpx;
	  left: 50%;
      display: block;
      z-index: 3;
      width: 180rpx;
      height: 180rpx;
      border-radius: 50%;
	  background-color: white;
    }
    &-text {
      position: relative;
      z-index: 3;
	  margin-top: 100rpx;
    }
    &-title {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 36rpx;
      color: #222222;
      line-height: 50rpx;
      text-align: center;
    }
  }
  &-info {
    position: relative;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 690rpx;
    height: 190rpx;
    margin: 40rpx auto;
    border-radius: 32rpx;
    background: #f7f7f7;
    &::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      width: 2rpx;
      height: 40rpx;
      background: #dddddd;
      transform: translate(-50%, -50%);
    }
    &-item {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      &-num {
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 48rpx;
        color: #1ca2ff;
        line-height: 66rpx;
      }
      &-text {
        margin-top: 10rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 24rpx;
        color: #999999;
        line-height: 34rpx;
      }
    }
    &-text {
      position: relative;
      z-index: 3;
      display: block;
      margin: 40rpx auto 30rpx;
      width: 690rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #999999;
      line-height: 36rpx;
    }
    &-img {
      position: relative;
      z-index: 3;
      display: block;
      margin: 0 auto 30rpx;
      width: 690rpx;
      height: 460rpx;
      border-radius: 32rpx;
    }
    &-bottom {
      position: fixed;
      left: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 750rpx;
      height: 140rpx;
      background: #ffffff;
      box-shadow: 0rpx -4rpx 8rpx 0rpx #eeeeee;
      z-index: 6;
      &-share {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        width: 152rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 28rpx;
        color: #666666;
        line-height: 40rpx;
        &-img {
          width: 48rpx;
          height: 48rpx;
          margin-bottom: 10rpx;
        }
      }
      &-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        width: 330rpx;
        height: 100rpx;
        margin-left: 30rpx;
        box-sizing: border-box;
        background: #ffffff;
        border-radius: 50rpx;
        border: 2rpx solid #1ca2ff;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 32rpx;
        color: #1ca2ff;
        line-height: 44rpx;
        &.active {
          background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
          border: none;
          color: #ffffff;
        }
        &:first-child {
          margin-left: 0;
        }
        .text {
          font-family:
            PingFangSC,
            PingFang SC;
          font-weight: 500;
          font-size: 32rpx;
          line-height: 44rpx;
		  text-align: center;
        }
        .num-text {
          margin-top: 2rpx;
          font-family:
            PingFangSC,
            PingFang SC;
          font-weight: 400;
          font-size: 20rpx;
          line-height: 28rpx;
        }
      }
    }
  }
}
</style>
