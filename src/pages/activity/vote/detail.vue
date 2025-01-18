<template>
  <view class="vote-detail">
    <!-- 选手信息 -->
    <view class="player-info">
      <view class="player-header">
        <view class="player-number">{{ playerInfo.playerSerialNumber }}号选手</view>
        <image class="avatar" :src="playerInfo.playerAvatarUrl" mode="aspectFill"></image>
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
    <view class="vote-info">
      <view class="vote-info-item" v-for="item in playerInfo.pictureUrls" :key="item.id">
        <image class="vote-info-img" :src="item" mode="aspectFill"></image>
        <!-- <text class="vote-info-text">{{ item.text }}</text> -->
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="footer" v-if="!token">
      <view class="share-btn" @click="showShare">
        <img src="@/assets/images/shouye_icon.png" alt="" style="width: 48rpx; height: 48rpx" />
        <text>分享</text>
      </view>
      <view class="vote-time">
        <view>截止{{ formatDate(playerInfo.deadlineTime) }}</view>
        <view>{{ formatTime(playerInfo.deadlineTime) }} 前可投票</view>
      </view>
      <button
        class="vote-btn"
        @click="handleVote"
        :style="{ background: isVoteExpired ? '#ccc' : '#7161ef' }"
        :disabled="isVoteExpired"
      >
        立即投票（剩余{{ remainVotes }}票）
      </button>
    </view>
    <view class="footer" v-else>
      <view class="share-btn" @click="showShare">
        <img src="@/assets/images/shouye_icon.png" alt="" style="width: 48rpx; height: 48rpx" />
        <text>分享</text>
      </view>
      <view class="vote-time">
        <view>截止{{ formatDate(playerInfo.deadlineTime) }}</view>
        <view>{{ formatTime(playerInfo.deadlineTime) }} 前可投票</view>
      </view>
      <button
        v-if="remainVotes > 0"
        class="vote-btn"
        @click="handleVote"
        :style="{ background: isVoteExpired ? '#ccc' : '#7161ef' }"
        :disabled="isVoteExpired"
      >
        立即投票（剩余{{ remainVotes }}票）
      </button>
      <button v-else class="vote-btn" @click="handleGetMoreVotes">获取更多票数</button>
    </view>

    <!-- 投票弹窗 -->
    <uni-popup ref="popup" :safe-area="false" type="bottom" @change="popupChange">
      <view class="popup-content">
        <view class="popup-title">获取更多票数进行投票</view>
        <view class="vote-options">
          <view
            class="vote-option"
            :class="{ selected: index === activeSelIndex }"
            v-for="(item, index) in voteOptions"
            :key="index"
            @click="selectVoteOption(item, index)"
          >
            <text class="vote-count">
              <text style="font-size: 44rpx; color: #7161ef">{{ item.chanceQuantity }}</text>
              <text style="font-size: 24rpx; color: #13111a">票</text>
            </text>
            <text class="vote-price">售价: {{ item.chancePackagePrice }}元</text>
          </view>
        </view>
        <view class="selected-info">
          <view class="selected-info-left">
            <text>选购票数: {{ selectedVote.chanceQuantity }}票</text>
            <text>{{ selectedVote.chancePackagePrice }}元</text>
          </view>
          <button class="confirm-btn" @click="confirmVote">支付并投票</button>
        </view>
      </view>
    </uni-popup>
    <share-popup ref="sharePopupRef" :shareData="shareData" />
  </view>
</template>

<script setup lang="ts">
import { payment } from '@/utils/common'
import SharePopup from '@/components/SharePopup.vue'
import { ref, reactive, nextTick, computed } from 'vue'
import {
  getGroupBuyActivityVotePlayerDetail,
  getGroupBuyActivityChancePackagePurchase,
  getGroupBuyActivityVoteChance,
  getGroupBuyActivityVoteVoteinvolved,
  getGroupBuyActivityChancePackageRecords,
} from '@/api/group'
import { onLoad } from '@dcloudio/uni-app'
import { checkAndGetUserInfo } from '@/utils/user'
onLoad((options: any) => {
  console.log('options', options)
  getVotePlayerDetail(options.playerId)
  activityId.value = options.activityId
  playerId.value = options.playerId
  getVoteChance(activityId.value)
})
const token = ref(uni.getStorageSync('token'))
const sharePopupRef = ref()
// 显示分享弹窗
const showShare = () => {
  sharePopupRef.value.open()
}
const shareData = reactive({
  title: '',
  path: '',
  imageUrl: '',
})
const playerId = ref('')
const getVotePlayerDetail = async (playerId: any) => {
  const res: any = await getGroupBuyActivityVotePlayerDetail(playerId)
  console.log('投票选手详情', res)
  playerInfo.value = res.data
  shareData.title = res.data.playerName
  shareData.path = '/pages/activity/vote/detail?playerId=' + playerId
  shareData.imageUrl = res.data.pictureUrls[0] ? res.data.pictureUrls[0] : ''
}
const activityId = ref('')
const remainVotes = ref(0)
const getVoteChance = async (activityId: any) => {
  const res: any = await getGroupBuyActivityVoteChance(activityId)
  remainVotes.value = res.data?.chanceQuantity || 0
  console.log('投票机会', remainVotes.value)
}
const getChancePackageRecords = async () => {
  const res: any = await getGroupBuyActivityChancePackageRecords()
  console.log('投票机会包记录', res)
  voteOptions.value = res.data?.items
  nextTick(() => {
    if (voteOptions.value?.length) {
      selectedVote.value = voteOptions.value[0]
      activeSelIndex.value = 0
    }
  })
}
const formatDate = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
}

const formatTime = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

// 可以添加需要的数据和方法
const playerInfo = ref<any>({})

// 投票方法
const handleVote = async () => {
  const userInfo = await checkAndGetUserInfo(() => {
    getVoteChance(activityId.value)
    token.value = uni.getStorageSync('token')
  })
  if (!userInfo) return
  const params = {
    activityId: activityId.value,
    playerId: playerId.value,
  }
  console.log('投票参数', params)
  const res: any = await getGroupBuyActivityVoteVoteinvolved(params)
  console.log('投票结果', res)
  if (res.data.state) {
    uni.showToast({
      title: '投票成功',
      icon: 'none',
    })
    getVoteChance(activityId.value)
  } else {
    uni.showToast({
      title: res.msg || '投票失败',
      icon: 'none',
    })
  }

  // TODO: 调用投票接口
}
const popup = ref<any>(null)
const voteOptions = ref<any>([])
const selectedVote = ref<any>({})
const handleGetMoreVotes = () => {
  getChancePackageRecords()
  popup.value?.open()
}
const activeSelIndex = ref(0)
const selectVoteOption = (option: any, index: number) => {
  console.log('选择的投票信息:', option)
  activeSelIndex.value = index
  selectedVote.value = option
}

const confirmVote = async () => {
  const userInfo = await checkAndGetUserInfo()
  if (!userInfo) return
  const res: any = await getGroupBuyActivityChancePackagePurchase({
    activityId: activityId.value,
    playerId: playerId.value,
    chancePackageId: selectedVote.value.chancePackageId,
  })
  if (res.code === 2000) {
    payment(res.data, '支付成功', '支付已取消', (isPaid) => {
      if (isPaid) {
        // 支付成功后的业务逻辑
        uni.navigateTo({
          url: '/pages/activity/vote/successful',
        })
        console.log('用户完成支付')
      } else {
        // 支付失败后的业务逻辑
        uni.showToast({
          title: '支付未完成',
        })
        uni.navigateTo({
          url: '/pages/my/order-details/index',
        })
      }
    })
  } else {
    uni.showToast({
      title: res.msg,
    })
  }
  console.log('购买投票机会包结果', res)
  // 处理购买逻辑
  popup.value?.close()
}

const popupChange = (e: any) => {
  console.log('popup change', e)
}

const isVoteExpired = computed(() => {
  return new Date(playerInfo.value.deadlineTime).getTime() < new Date().getTime()
})
</script>

<style lang="scss" scoped>
.vote-detail {
  min-height: 100vh;
  background: #faf8fe;
  padding: 20rpx;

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

  .vote-info {
    // padding: 20rpx;
    // background: #fff;
    padding-bottom: 180rpx;

    .vote-info-item {
      margin-bottom: 20rpx;

      .vote-info-img {
        width: 100%;
        height: 412rpx;
        border-radius: 12rpx;
      }
    }
  }

  .footer {
    height: 166rpx;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    // align-items: center;
    padding: 20rpx 30rpx;
    background: #fff;

    .share-btn {
      width: 90rpx;
      display: flex;
      text-align: left;
      font-size: 24rpx;
      color: #666;
      display: flex;
      flex-direction: column;
      // align-items: center;
    }

    .vote-time {
      flex: 1;
      font-size: 20rpx;
      color: #999;
      text-align: left;
      margin-top: 10rpx;
    }

    .vote-btn {
      width: 368rpx;
      height: 72rpx;
      font-size: 28rpx;
      background: #7161ef;
      border-radius: 72rpx;
      color: #fff;
    }
  }
}

.popup-content {
  background-color: #fff;
  padding: 50rpx 64rpx;
  border-radius: 34rpx 34rpx 0 0;

  .popup-title {
    font-size: 36rpx;
    text-align: center;
    margin-bottom: 30rpx;
  }

  .vote-options {
    max-height: 350rpx;
    overflow: auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20rpx;
    margin-bottom: 30rpx;

    .vote-option {
      width: 292rpx;
      height: 164rpx;
      background: #f8f6ff;
      padding: 20rpx;
      border-radius: 10rpx;
      text-align: center;

      .vote-count {
        display: block;
        font-size: 32rpx;
        color: #7161ef;
        margin-bottom: 10rpx;
      }

      .vote-price {
        font-size: 24rpx;
        color: #666;
      }

      &.selected {
        background: #ede9ff;
        border: 2rpx solid #7161ef;
      }
    }
  }

  .selected-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 0;
    font-size: 26rpx;
    color: #333;
  }

  .confirm-btn {
    width: 315rpx;
    height: 72rpx;
    line-height: 72rpx;
    background: #7161ef;
    color: #fff;
    border-radius: 72rpx;
    font-size: 28rpx;
    margin: 0;
  }
}
</style>
