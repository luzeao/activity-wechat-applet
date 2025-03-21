<template>
  <CostomSharePopup ref="costomeSharePopup" />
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
      </view>
    </view>

    <view class="footer">
      <view class="actions">
        <view class="item" @click="sharePopup.open()">
          <image
            src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/shouye_icon.png"
            alt=""
            class="img"
            mode="widthFix"
          />
          <view class="text">分享</view>
        </view>
      </view>
      <view class="btns">
        <view
          v-if="activityStateCode == ActivityStateEnums.Unpublished || activityStateCode == ActivityStateEnums.Ended"
          class="btn disabled"
        >
          <text class="text">
            投票活动已{{ activityStateCode == ActivityStateEnums.Unpublished ? '下架' : '结束' }}
          </text>
        </view>
        <view :class="['btn', { active: isVoteExpired }]" @click="handleVote" v-else-if="remainVotes > 0">
          <text class="text"> 立即投票（剩余{{ remainVotes }}票） </text>
        </view>
        <view :class="['btn', 'active']" @click="handleGetMoreVotes" v-else-if="remainVotes <= 0">
          <text class="text"> 获取更多票数 </text>
        </view>
      </view>
    </view>

    <!-- 投票弹窗 -->
    <uni-popup ref="popup" :safe-area="false" type="bottom" @change="popupChange">
      <view class="popup-content">
        <view class="close" @click="popup.close()">
          <image
            class="img"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/close.svg"
            mode="widthFix"
          />
        </view>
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
              <text class="big">{{ item.chanceQuantity }}</text>
              票
            </text>
            <text class="vote-price"><text class="small">￥</text> {{ item.chancePackagePrice }}</text>
          </view>
        </view>
        <view class="selected-info">
          <view class="selected-info-left">
            <text>选购票数: {{ selectedVote.chanceQuantity }}票</text>
            <text class="big">￥{{ selectedVote.chancePackagePrice }}</text>
          </view>
          <button class="confirm-btn" @click="confirmVote">支付并投票</button>
        </view>
      </view>
    </uni-popup>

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
    <CustomAuth
      ref="customAuthorizeRef"
      @on-authorized="handleOnAuthorized"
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
import { generatePathQuery, objectToQueryString, payment } from '@/utils/common'
import { ref, reactive, nextTick, computed } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { useAccountStore } from '@/stores'
import {
  getVotingActivityChancePackageRecordAPI,
  getVotingActivityCustomerChanceAPI,
  getVotingActivityPlayerInfoAPI,
  involvedActivityVotingAPI,
  purchaseVotingActivityChancePackageAPI,
} from '@/https/activity/voting'
import { ActivityStateEnums } from '@/types/enums.d'
const { checkLoginState } = useAccountStore()
const customAuthorizeRef = ref()
const sharePopup = ref<any>(null)
const activityStateCode = ref(0)
const costomeSharePopup = ref()
const shareTimeLine = () => {
  sharePopup.value.close()
  costomeSharePopup.value.showPopup()
}

const shareData = reactive({
  title: '',
  path: '',
  imageUrl: '',
})
const playerId = ref<number>()
const getVotePlayerDetail = async () => {
  playerInfo.value = await getVotingActivityPlayerInfoAPI(playerId.value)
  const { playerName } = playerInfo.value
  wx.setNavigationBarTitle({
    title: playerName,
  })
}
const activityId = ref<number>()
const remainVotes = ref(0)
const getVoteChance = async (activityId: any) => {
  const { chanceQuantity } = await getVotingActivityCustomerChanceAPI(activityId)
  remainVotes.value = chanceQuantity || 0
}
const getChancePackageRecords = async () => {
  const { items } = await getVotingActivityChancePackageRecordAPI()

  voteOptions.value = items
  nextTick(() => {
    if (voteOptions.value?.length) {
      selectedVote.value = voteOptions.value[0]
      activeSelIndex.value = 0
    }
  })
}

// 可以添加需要的数据和方法
const playerInfo = ref<any>({})
/**
 * 关闭授权的回调
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}
/**
 * 仅授权登录的回调
 */
const handleLogged = async () => {
  hanldeOnClosed()
  const params = {
    activityId: activityId.value,
    playerId: playerId.value,
  }
  const {
    data: { state },
    msg,
  } = await involvedActivityVotingAPI(params)
  if (state) {
    uni.showToast({
      title: '投票成功',
      icon: 'none',
    })
    getVoteChance(activityId.value)
    getVotePlayerDetail()
  } else {
    uni.showToast({
      title: msg || '投票失败',
      icon: 'none',
    })
  }
}

// 投票方法
const handleVote = async () => {
  if (activityStateCode.value == ActivityStateEnums.Unpublished || activityStateCode.value == ActivityStateEnums.Ended)
    return
  const { isLogin } = await checkLoginState()
  if (!isLogin) {
    customAuthorizeRef.value.showLoginPopup()
    return Promise.resolve()
  }
  handleLogged()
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
  activeSelIndex.value = index
  selectedVote.value = option
}
/**
 * 全部授权成功的回调
 */
const handleOnAuthorized = async () => {
  hanldeOnClosed()
  const res = await purchaseVotingActivityChancePackageAPI({
    activityId: activityId.value,
    playerId: playerId.value,
    chancePackageId: selectedVote.value.chancePackageId,
  })
  const { successful, message } = res
  payment(res, '支付成功', '支付已取消', (isPaid) => {
    if (!successful) {
      uni.showToast({
        title: message,
        icon: 'none',
      })
    }
    if (isPaid) {
      // 支付成功后的业务逻辑
      uni.navigateTo({
        url: '/pages/activity/activityPaySuccess/index?activityType=3&status=1',
      })
    } else {
      // 支付失败后的业务逻辑
      uni.showToast({
        title: '支付未完成',
        icon: 'none',
      })
      uni.navigateTo({
        url: '/pages/activity/activityPaySuccess/index?activityType=3&status=2',
      })
    }
  })
  // 处理购买逻辑
  popup.value?.close()
}
const confirmVote = async () => {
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

const popupChange = (e: any) => {}

const isVoteExpired = computed(() => {
  return new Date(playerInfo.value.deadlineTime).getTime() < new Date().getTime()
})

/**
 * 分享到好友
 */
onShareAppMessage(async () => {
  const { playerName, activityId, playerId, playerAvatarUrl } = playerInfo.value
  return {
    title: playerName,
    path: generatePathQuery('/pages/activity/vote/detail', {
      playerId,
      activityId,
      activityStateCode: activityStateCode.value,
    }),
    imageUrl: playerAvatarUrl,
  }
})

/**
 * 分享到朋友圈
 */
onShareTimeline(() => {
  costomeSharePopup.value.closePopup()
  const { playerName, activityId, playerId, playerAvatarUrl } = playerInfo.value
  const query = objectToQueryString({
    playerId,
    activityId,
    activityStateCode: activityStateCode.value,
  })
  return {
    title: playerName,
    query,
    imageUrl: playerAvatarUrl,
  }
})

onLoad((options: any) => {
  activityId.value = options.activityId
  playerId.value = options.playerId
  activityStateCode.value = options.activityStateCode
  getVotePlayerDetail()
  getVoteChance(activityId.value)
})
</script>

<style lang="scss" scoped>
.vote-detail {
  min-height: 100vh;
  background: #faf8fe;
  padding: 20rpx 0;
  box-sizing: border-box;
  padding-bottom: calc(98rpx + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  gap: 20rpx;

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
    height: 360rpx;
    padding: 26rpx 30rpx 30rpx;
    box-sizing: border-box;
    text-align: center;
    background: #fff;
    border-radius: 24rpx;
    margin: 0 20rpx;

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
    padding: 20rpx;
    // background: #fff;
    padding-bottom: 180rpx;
    background-color: #fff;
    border: 48rpx 48rpx 0 0;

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
    position: fixed;
    left: 0;
    bottom: 0;
    box-sizing: border-box;
    padding: 15rpx 30rpx;
    padding-bottom: calc(15rpx + env(safe-area-inset-bottom));
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 30rpx;
    background-color: #fff;
    width: 100%;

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
        max-width: 184rpx;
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
      justify-content: flex-end;

      .btn {
        width: 346rpx;
        height: 72rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 36rpx;
        background-color: #8041e6;
        &.disabled {
          background-color: rgb(197, 197, 197);
        }

        .text {
          font-size: 28rpx;
          color: #fff;
        }
      }
    }
  }
}

.popup-content {
  background-color: #fff;
  padding: 44rpx 30rpx 40rpx;
  border-radius: 24rpx 24rpx 0 0;
  position: relative;

  .close {
    width: 32rpx;
    position: absolute;
    top: 40rpx;
    right: 30rpx;

    .img {
      width: 100%;
    }
  }

  .popup-title {
    font-size: 36rpx;
    text-align: center;
    margin-bottom: 30rpx;
  }

  .vote-options {
    max-height: 350rpx;
    overflow: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-bottom: 30rpx;
    gap: 10rpx;

    .vote-option {
      width: 340rpx;
      flex-shrink: 0;
      height: 164rpx;
      background: #f8f7fa;
      padding: 20rpx;
      border-radius: 10rpx;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .vote-count {
        display: block;
        font-size: 28rpx;
        color: #0d0919;
        margin-bottom: 10rpx;

        .big {
          font-size: 56rpx;
        }
      }

      .vote-price {
        color: #4d4b53;
        font-size: 36rpx;
        display: flex;
        align-items: flex-end;

        .small {
          font-size: 28rpx;
        }
      }

      &.selected {
        background: rgba(128, 65, 230, 0.1);
        border: 4rpx solid #8041e6;

        .vote-count {
          color: #8041e6;
        }

        .vote-price {
          color: #8041e6;
        }
      }
    }
  }

  .selected-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 0;
    font-size: 264rpx;
    color: #13111a;

    .selected-info-left {
      .big {
        font-size: 36rpx;
        color: #13111a;
      }
    }
  }

  .confirm-btn {
    width: 346rpx;
    height: 72rpx;
    line-height: 72rpx;
    background: #8041e6;
    color: #fff;
    border-radius: 36rpx;
    font-size: 28rpx;
    margin: 0;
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
</style>
