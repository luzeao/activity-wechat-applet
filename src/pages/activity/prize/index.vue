<template>
  <view class="container">
    <navigationBar :background="'transparent'">
      <template>
        <view class="back">
          <image class="left_icon_back" mode="widthFix" src="@/assets/images/back.svg" @click="goBack"> </image>
          <view class="title"> 活动详情 </view>
        </view>
      </template>
    </navigationBar>
    <view class="audio">
      <image
        :class="['img', { active: musicActive }]"
        src="@/assets/images/music.svg"
        mode="widthFix"
        @click="changeStateMusic"
        v-if="hasBackgroundMusic"
      >
      </image>
    </view>

    <view class="bg">
      <image class="img" src="https://oss.qieziyk.com/customer-applet/static/activity/prize_bg.svg" mode="widthFix" />
    </view>
    <!-- <view class="prize-container">
      <view class="prize-item-container" style="margin: 60rpx">
        <view class="prize-item" v-for="(prize, index) in prizeList" :key="index">
          <image v-if="currentIndex === index" src="../assets/active.png" class="bgcred"></image>
          <image v-else src="../assets/bgcred.png" class="bgcred"></image>

          <view class="prize-content" :class="index == 4 ? 'clickedclas' : ''">
            <view v-if="prize.prizeName === '点击抽奖'" @click="handleClick(prize)" class="clickedclass">
              <view class="clicked-text"> {{ '点击' }}</view>
              <view class="clicked-text"> {{ '抽奖' }}</view>
              <text class="clicked-text-2">剩余{{ remainingTimes }}次机会</text>
            </view>
            <view v-else>
              <view class="prize-item-content" v-if="!prize.comforted">
                <image style="width: 70rpx; height: 70rpx" :src="prize.prizePictureUrl"></image>
                <view class="prize-count">{{ prize.prizeName }}</view>
              </view>
              <view class="prize-item-content" v-else>
                <image style="width: 70rpx; height: 70rpx" src="../assets/smile.png"></image>
                <view class="prize-count">{{ '谢谢参与' }}</view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view> -->

    <view class="trueTable">
      <image class="tBg" src="@/assets/images/tureTable.svg" mode="widthFix" />
      <view class="tableContainer">
        <view :class="['item', { active: currentIndex === index }]" v-for="(item, index) in prizeList" :key="index">
          <template v-if="index === 4">
            <template v-if="activityInfo.activityStateCode === 4 || activityInfo.activityStateCode === 1">
              <view class="fail">{{ activityInfo.activityStateCode === 1 ? '活动以下架' : '活动已结束' }}</view>
            </template>
            <template v-else>
              <view class="action" @click="handleClick"> 点击抽奖 </view>
              <view class="chance"> 还剩 {{ remainingTimes }} 次机会 </view>
            </template>
          </template>
          <template v-else>
            <image class="good" :src="item.prizePictureUrl" mode="aspectFill" />
            <view class="describe">{{ item.prizeName }}</view>
          </template>
        </view>
      </view>
    </view>

    <!-- <view class="button-container">
      <view class="button-item" @click="toWinningPrize">
        <image src="../assets/button.png" class="button-img"></image>
        <button class="record-button">中奖记录</button>
      </view>
      <view class="button-item" @click="sharePopup.open()">
        <image src="../assets/button.png" class="button-img"></image>
        <button class="invite-button">邀请好友</button>
      </view>
    </view> -->
    <view class="actionsBtn">
      <view class="item" @click="toWinningPrize">
        <image class="icon" src="../assets/record.svg" mode="widthFix" />
        <view class="text"> 中奖记录 </view>
      </view>
      <view class="item" @click="handleShare">
        <image class="icon" src="../assets/share.svg" mode="widthFix" />
        <view class="text"> 邀请好友 </view>
      </view>
    </view>

    <!-- 滚动列表区域 -->
    <view class="record-list" ref="listContainer">
      <view class="scroll-content" :style="{ transform: `translateY(-${scrollTop}px)` }">
        <view class="record-item" v-for="(record, index) in recordList" :key="index">
          <view class="record-time">{{ record.winningTime }}</view>
          <view class="record-nickname">{{ record.customerName + '**' }}</view>
          <view class="record-prize">{{ record.prizeName }}</view>
        </view>
        <view class="record-item" v-for="(record, index) in recordList" :key="'copy-' + index">
          <view class="record-time">{{ record.winningTime }}</view>
          <view class="record-nickname">{{ record.customerName + '**' }}</view>
          <view class="record-prize">{{ record.prizeName }}</view>
        </view>
      </view>
    </view>

    <!-- 弹窗区域 -->
    <view>
      <uni-popup ref="popup" type="center" :animation="false">
        <view class="errorPopup" v-if="!winningval.winning">
          <view class="close" @click="openclose">
            <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
          </view>
          <view class="goodsImg">
            <image src="../assets/errorImg.svg" class="img" />
          </view>
          <view class="title">很遗憾，未中奖</view>
          <view class="notice"> 这次未中奖!下次好运爆棚 </view>
          <view class="button" @click="openclose"> 我知道了 </view>
        </view>
        <view class="successPopup" v-else>
          <view class="close" @click="openclose">
            <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
          </view>
          <view class="goodsImg">
            <image class="img" :src="winningval.prizePictureUrl" mode="widthFix" />
          </view>
          <view class="title">恭喜获得{{ winningval.prizeName }}奖品</view>
          <view class="notice"> 可在个人中心——中奖记录中查看 </view>
          <view class="describe" v-if="activityInfo.exchangeRemarks">
            兑奖说明：{{ activityInfo.exchangeRemarks }}
          </view>
          <view class="button" @click="openclose"> 我知道了 </view>
          <!-- <view class="popup-title">恭喜你获得{{ winningval.prizeName }}</view>
          <view class="popup-cont" style="text-align: center">
            <image :src="winningval.prizePictureUrl" class="popup-img"></image>
            <view class="popup-text">可在个人中心——中奖记录中查看</view>
          </view>
          <view class="popup-button">
            <button class="popup-button-item" @click="openclose">我知道了</button>
          </view> -->
        </view>
      </uni-popup>
    </view>

    <view
      class="beMember"
      @click="nextPage('/pages/my/platformEnter/index?channel=' + activityInfo.recommendExpertChannel)"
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
import { nextTick, reactive, ref, onMounted, onBeforeUnmount, onUnmounted } from 'vue'
import { onHide, onLoad, onShareTimeline, onShareAppMessage } from '@dcloudio/uni-app'
import {
  getGroupBuyActivityChance,
  getGroupBuyActivityPrizePoll,
  getGroupBuyActivityPrizeRecord,
  getGroupBuyActivityInvolved,
} from '@/api/group'
import { getActivePrizeDetail, getActivityBySceneHandle } from '@/api/activity'
import { checkAndGetUserInfo, checkUserState } from '@/utils/user'
import { useAccountStore } from '@/stores'
const { checkLoginState } = useAccountStore()
const activityId = ref('')
const popup = ref()
const recordList = ref<any>([])
const prizeList = ref<any>([])
const remainingTimes = ref(0)
const currentIndex = ref(-1)
const musicActive = ref(true)
const hasBackgroundMusic = ref(false)
const activityInfo = ref<any>({})
const sharePopup = ref<any>(null)
const customAuthorizeRef = ref()
const pageUrl = ref('')
const goBack = () => {
  uni.navigateBack()
}

const shareTimeLine = () => {
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
  sharePopup.value.close()
}
const shareData = reactive({
  title: '',
  path: '',
  imageUrl: '',
})
const open = () => {
  popup.value.open()
}
const openclose = () => {
  popup.value.close()
}

// 滚动相关变量
const scrollTop = ref(0)
let scrollInterval: any = null

// 抽奖相关变量
let baseTarget = 0
let targetIndex = null
let totalCount = 0
let startIndex = 0
let timer: any = null
let speed = 80
const order = [0, 1, 2, 5, 8, 7, 6, 3] // 定义奖品显示的顺序

const winningval = reactive({
  winning: false,
  prizeName: '',
  prizePictureUrl: '',
  prizeId: '',
})

onMounted(() => {
  startScrolling()
})

onBeforeUnmount(() => {
  if (scrollInterval) {
    clearInterval(scrollInterval)
  }
})
const handleLogged = (type) => {
  hanldeOnClosed()
  if (type == 1) {
    sharePopup.value.open()
  } else {
    uni.navigateTo({
      url: '/pages/my/winning-details/index',
    })
  }
}
/**
 * 点击分享
 */
const handleShare = async () => {
  const { isLogin } = await checkLoginState()
  if (!isLogin) {
    customAuthorizeRef.value.showLoginPopup()
    return Promise.resolve()
  }
  handleLogged(1)
}
/**
 * 点击中奖记录
 */
const toWinningPrize = async () => {
  const { isLogin } = await checkLoginState()
  if (!isLogin) {
    customAuthorizeRef.value.showLoginPopup()
    return Promise.resolve()
  }
  handleLogged(2)
}
const handelActivePrizeDetail = async (activityId: string) => {
  const res: any = await getActivePrizeDetail(activityId)
  Object.assign(activityInfo.value, res.data)
  if (res.data.backgroundMusic) {
    initAudio(res.data.backgroundMusic)
    hasBackgroundMusic.value = true
  }

  shareData.title = res.data.activityTitle
  shareData.path = '/pages/activity/prize/index?activityId=' + activityId
  shareData.imageUrl = res.data.activityBackgroundPictureUrl
}
// API 调用函数
const handelChance = async (activityId: string) => {
  const res: any = await getGroupBuyActivityChance(activityId)
  remainingTimes.value = res.data.chanceQuantity
}

const handelPrizePoll = async (activityId: string) => {
  const res: any = await getGroupBuyActivityPrizePoll(activityId)
  if (res && res.data.items) {
    prizeList.value = res.data.items
    prizeList.value.splice(4, 0, { prizeName: '点击抽奖' })
  }
}

const handelPrizeRecord = async (activityId: string) => {
  const res: any = await getGroupBuyActivityPrizeRecord(activityId)
  if (res && res.data.items) {
    recordList.value = res.data.items
  }
}

// 工具函数
function getRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// 滚动控制
function startScrolling() {
  scrollInterval = setInterval(() => {
    scrollTop.value += 1
    // 当滚动到第一组列表高度时，重置位置
    if (scrollTop.value >= recordList.value.length * 40) {
      // 40是每个item的大致高度
      scrollTop.value = 0
    }
  }, 50) // 每50ms滚动1px
}

// 抽奖动画
function frame() {
  clearTimeout(timer)
  let currentpos = order[startIndex % order.length]
  currentIndex.value = currentpos

  // 当达到总圈数时停止
  if (startIndex >= totalCount) {
    clearTimeout(timer)
    // 随机选择一个位置停止
    const randomIndex = getRandomNumber(0, order.length - 1)
    console.log('随机数', randomIndex)

    currentIndex.value = order[randomIndex]
    nextTick(() => {
      open()
    })
    return
  }

  startIndex++

  // 调整速度变化
  if (startIndex < totalCount * 0.3) {
    speed = Math.max(30, speed - 5) // 加速阶段
  } else if (startIndex > totalCount * 0.8) {
    speed = Math.min(300, speed + 20) // 减速阶段
  }

  timer = setTimeout(() => {
    frame()
  }, speed)
}
/**
 * 关闭授权弹窗
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}
/**
 * 全部授权成功回调
 */
const handleOnAuthorized = async () => {
  hanldeOnClosed()
  if (remainingTimes.value <= 0) {
    uni.showToast({
      title: '抽奖次数已用完',
      icon: 'none',
    })
    return
  }

  const res: any = await getGroupBuyActivityInvolved(activityId.value)
  console.log('中奖记录', res)
  Object.assign(winningval, res.data.data)
  let prizeId = 0
  remainingTimes.value--
  handelChance(activityId.value)

  prizeList.value.map((item: any, index: number) => {
    if (winningval.prizeId === item.prizeId) {
      prizeId = index
    }
  })

  targetIndex = order.findIndex((i) => i === prizeId)
  baseTarget = 10 * order.length
  totalCount = baseTarget + targetIndex
  startIndex = 0
  speed = 80
  frame()
}
/**
 * 仅授权登录成功回调
 */

// 点击抽奖
const handleClick = async () => {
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

const getActivityId = async (sceneRecordId: any) => {
  const res: any = await getActivityBySceneHandle(sceneRecordId)
  if (res.code === 2000) {
    activityId.value = res.data.activityId
  }
}
onShareAppMessage((res: any) => {
  return {
    title: shareData.title,
    path: shareData.path,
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

// 生命周期钩子
onLoad((options: any) => {
  const scene = decodeURIComponent(options.scene)
  if (scene !== undefined && scene !== '' && scene !== null && scene !== 'undefined') {
    getActivityId(scene)
  }
  if (options.activityId) {
    activityId.value = options.activityId
    handelChance(activityId.value)
    handelPrizePoll(activityId.value)
    handelPrizeRecord(activityId.value)
    handelActivePrizeDetail(activityId.value)
  }
})
onHide(() => {
  disposeAudio()
})
onUnmounted(() => {
  disposeAudio()
})
</script>

<style lang="scss" scoped>
.back {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative; // 确保 back 元素在 backGround 上方
  z-index: 2; // 确保 back 元素在 backGround 上方
  padding: 0 30rpx;
  box-sizing: border-box;

  .left_icon_back {
    width: 24rpx;
    display: block;
  }

  .title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    height: 100%;
    font-size: 34rpx;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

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

.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
  position: relative;
  z-index: 2;

  .bg {
    position: absolute;
    z-index: -1;
    background-color: #8041e6;
    width: 100vw;
    height: 100vh;
    top: 0;
    left: 0;

    .img {
      width: 100%;
      display: block;
    }
  }

  .trueTable {
    position: relative;
    margin-top: 270rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    width: 690rpx;

    .tBg {
      position: relative;
      width: 100%;
      display: block;
      z-index: -1;
    }

    .tableContainer {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 600rpx;
      height: 600rpx;
      gap: 4rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;

      .item {
        width: calc((100% / 3) - 8rpx);
        height: calc((100% / 3) - 8rpx);
        border-radius: 32rpx;
        background-color: #fff;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16rpx;

        .good {
          width: 112rpx;
          height: 112rpx;
          background-color: #eaeaea;
          border-radius: 16rpx;
        }

        .describe {
          color: #8041e6;
          line-height: 1;
          font-size: 24rpx;
        }

        .action {
          color: rgb(254, 158, 4);
          -webkit-text-stroke: 3rpx #fff;
        }

        .fail {
          width: 100%;
          height: 100%;
          background-color: #c5c5c5;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 32rpx;
          font-size: 28rpx;
        }

        .chance {
          font-size: 24rpx;
          color: #ffffff;
        }

        &.active {
          background-color: #8041e6;

          .good {
            background-color: #8041e6;
          }

          .describe {
            color: #fff;
          }
        }

        &:nth-child(5) {
          background-image: linear-gradient(to top, rgb(170, 59, 238), rgb(253, 248, 254));
        }
      }
    }
  }

  .actionsBtn {
    padding: 36rpx 30rpx 22rpx;
    display: flex;
    gap: 22rpx;
    width: 100%;

    .item {
      display: flex;
      flex: 1;
      height: 72rpx;
      align-items: center;
      justify-content: center;
      gap: 10rpx;
      background-image: linear-gradient(to bottom, rgb(252, 234, 249), rgb(247, 204, 241));
      border-bottom: 2rpx solid #fff;
      border-right: 1rpx solid #fff;
      border-left: 1rpx solid #fff;
      border-radius: 36rpx;

      .icon {
        width: 24rpx;
        display: block;
      }

      .text {
        font-size: 28rpx;
        color: #0d0919;
      }
    }
  }
}

.prize-container {
  width: 710rpx;
  height: 710rpx;
  margin-bottom: 40rpx;

  .bgcimg {
    position: absolute;
    z-index: 1;
    width: 710rpx;
    height: 710rpx;
    left: 20rpx;
    top: 20;
  }
}

.prize-item-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7rpx;
  position: relative;
  z-index: 2;
}

.prize-item {
  width: 192rpx;
  height: 192rpx;
  border-radius: 20rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 28rpx;
  color: #fff;
  position: relative;

  .bgcred {
    position: absolute;
    z-index: 2;
    width: 205rpx;
    height: 205rpx;
    left: 0;
    top: 0;
  }
}

.prize-content {
  text-align: center;
  z-index: 3;
}

.clickedclas {
  width: 166rpx;
  height: 166rpx;
  background: linear-gradient(139deg, #eaafab 0%, #cc2713 97%, #cc2511 100%);
  border-radius: 20rpx;
  margin-left: 15rpx;
  margin-top: 13rpx;
}

.button-container {
  display: flex;
  gap: 40rpx;
  margin-bottom: 40rpx;
}

.button-item {
  position: relative;

  .button-img {
    width: 282rpx;
    height: 66rpx;
    position: absolute;
    z-index: 1;
  }
}

.record-button,
.invite-button {
  width: 300rpx;
  height: 66rpx;
  line-height: 66rpx;
  border-radius: 40rpx;
  font-size: 32rpx;
  position: relative;
  z-index: 2;
  color: #fff;
  background: transparent;
}

.record-list {
  width: 100%;
  position: relative;
  overflow: hidden;
  height: 570rpx;
  background: #fff;
  border-radius: 20rpx;
}

.scroll-content {
  transition: transform 0.05s linear;
}

.record-item {
  display: flex;
  justify-content: space-between;
  padding: 10rpx 20rpx;
  font-size: 24rpx;

  .record-nickname {
    // flex: 1;
    margin-left: 60rpx;
    text-align: center;
  }

  .record-prize {
    flex: 1;
    text-align: right;
  }
}

.clickedclass {
  .clicked-text {
    font-size: 46rpx;
    font-weight: bold;
    color: #fff;
  }

  .clicked-text-2 {
    font-size: 20rpx;
    color: #ffdad5;
    margin-top: 10rpx;
  }
}

.prize-item-content {
  display: flex;
  flex-direction: column;
  align-items: center;

  image {
    margin-bottom: 10rpx;
  }
}

.prize-count {
  font-size: 22rpx;
  color: #fff;
  text-align: center;
}

.popup-content {
  width: 584rpx;
  height: 652rpx;
  background: #ffffff;
  border-radius: 24rpx;
  overflow: hidden;
}

.popup-title {
  font-size: 36rpx;
  font-weight: bold;
  text-align: center;
  padding-top: 64rpx;
  margin-bottom: 42rpx;
}

.popup-cont {
  text-align: center;

  .popup-img {
    width: 220rpx;
    height: 220rpx;
    margin-bottom: 20rpx;
  }
}

.popup-text {
  font-size: 24rpx;
  color: #5c5869;
}

.popup-button {
  text-align: center;
  margin-top: 76rpx;
}

.popup-button-item {
  color: #ffffff;
  font-size: 24rpx;
  width: 500rpx;
  background: #8b6ef9;
  border-radius: 52rpx;
  height: 96rpx;
  line-height: 96rpx;
}

.audio {
  position: fixed;
  top: 210rpx;
  right: 20rpx;
  z-index: 99;

  .img {
    width: 64rpx;
    display: block;

    &.active {
      animation: rotate 5s linear infinite;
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
    border-radius: 16rpx;
    overflow: hidden;
    width: 232rpx;

    .img {
      width: 100%;
    }
  }

  .title {
    padding-top: 48rpx;
    font-size: 34rpx;
    color: #0d0919;
    text-align: center;
  }

  .notice {
    padding-top: 8rpx;
    color: #4d4b53;
    font-size: 26rpx;
    text-align: center;
    max-width: 544rpx;
    margin: auto;
  }

  .describe {
    padding: 48rpx 0;
    color: #4d4b53;
    font-size: 24rpx;
    max-width: 544rpx;
    margin: auto;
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
    margin-bottom: 54rpx;
  }
}

.errorPopup {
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
    border-radius: 16rpx;
    overflow: hidden;
    width: 232rpx;

    .img {
      width: 100%;
    }
  }

  .title {
    padding-top: 48rpx;
    font-size: 34rpx;
    color: #0d0919;
    text-align: center;
  }

  .notice {
    padding-top: 8rpx;
    color: #4d4b53;
    font-size: 26rpx;
    text-align: center;
    max-width: 544rpx;
    margin: auto;
  }

  .describe {
    padding: 48rpx 0;
    color: #4d4b53;
    font-size: 24rpx;
    max-width: 544rpx;
    margin: auto;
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
    margin-bottom: 54rpx;
  }
}
</style>
