<template>
  <view class="vote-detail">
    <!-- 选手信息 -->
    <view class="player-info">
      <view class="player-header">
        <view class="player-number">001号选手</view>
        <image class="avatar" src="@/assets/images/jiangbei.png" mode="aspectFill"></image>
        <view class="player-number"></view>
      </view>

      <view class="player-name">{{ playerInfo.playerName || '选手名称' }}</view>

      <view class="vote-stats">
        <view class="rank">
          <text class="number">第{{ playerInfo.ranking }}名</text>
          <text class="label">当前排名</text>
        </view>
        <view class="votes">
          <text class="number">{{ playerInfo.pollQuantity }}票</text>
          <text class="label">当前票数</text>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="footer">
      <view class="share-btn">
        <uni-icons type="redo" size="20"></uni-icons>
        <text>分享</text>
      </view>
      <view class="vote-time"> 截止2024年12月1日 17:00前可投票 </view>
      <button class="vote-btn" type="primary">立即投票（剩余5票）</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getGroupBuyActivityVotePlayerDetail } from '@/api/group'
import { onLoad } from '@dcloudio/uni-app'
onLoad((options: any) => {
  console.log('options', options)
  getVotePlayerDetail(options.playerId)
})
const getVotePlayerDetail = async (playerId: any) => {
  const res: any = await getGroupBuyActivityVotePlayerDetail(playerId)
  console.log('投票选手详情', res)
  playerInfo.value = res
}
// 可以添加需要的数据和方法
const playerInfo = ref<any>({})

// 投票方法
const handleVote = () => {
  // 处理投票逻辑
}

// 分享方法
const handleShare = () => {
  // 处理分享逻辑
}
</script>

<style lang="scss" scoped>
.vote-detail {
  min-height: 100vh;
  background: #f5f5f5;

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 30rpx;
    background: #fff;

    .title {
      font-size: 32rpx;
      font-weight: 500;
    }
  }

  .player-info {
    height: 312rpx;
    padding: 36rpx 40rpx 24rpx 40rpx;
    text-align: center;
    background: #fff;
    .player-header {
      display: flex;
      justify-content: space-between;
    }
    .player-number {
      font-size: 20rpx;
      color: #13111a;
    }

    .avatar {
      width: 128rpx;
      height: 128rpx;
      border-radius: 50%;
      margin-bottom: 12rpx;
      margin-right: 80rpx;
    }

    .player-name {
      font-size: 20rpx;
      color: #13111a;
    }

    .vote-stats {
      display: flex;
      justify-content: center;
      gap: 320rpx;

      .number {
        display: block;
        font-size: 36rpx;
        color: #8b6ef9;
        margin-bottom: 10rpx;
      }

      .label {
        font-size: 24rpx;
        color: #999;
      }
    }
  }

  .footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    padding: 20rpx 30rpx;
    background: #fff;

    .share-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 24rpx;
      color: #666;
    }

    .vote-time {
      flex: 1;
      font-size: 24rpx;
      color: #999;
      text-align: center;
    }

    .vote-btn {
      width: 300rpx;
      font-size: 28rpx;
      background: #7161ef;
    }
  }
}
</style>
