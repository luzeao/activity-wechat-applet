<template>
  <view class="container">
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
    <view class="prize-container">
      <image src="../assets/bgcbg.png" class="bgcimg"></image>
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
    </view>

    <view class="button-container">
      <view class="button-item" @click="toWinningPrize">
        <image src="../assets/button.png" class="button-img"></image>
        <button class="record-button">中奖记录</button>
      </view>
      <view class="button-item" @click="showShare">
        <image src="../assets/button.png" class="button-img"></image>
        <button class="invite-button">邀请好友</button>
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
        <view class="popup-content" v-if="!winningval.winning">
          <view class="popup-title">很遗憾，未中奖</view>
          <view class="popup-cont" style="text-align: center">
            <image src="../assets/nosmile.png" class="popup-img"></image>
            <view class="popup-text">这次未中奖，下次好运爆棚</view>
          </view>
          <view class="popup-button">
            <button class="popup-button-item" @click="openclose">继续抽奖</button>
          </view>
        </view>
        <view class="popup-content" v-else>
          <view class="popup-title">恭喜你获得{{ winningval.prizeName }}</view>
          <view class="popup-cont" style="text-align: center">
            <image :src="winningval.prizePictureUrl" class="popup-img"></image>
            <view class="popup-text">可在个人中心——中奖记录中查看</view>
          </view>
          <view class="popup-button">
            <button class="popup-button-item" @click="openclose">我知道了</button>
          </view>
        </view>
      </uni-popup>
    </view>
    <view
      class="beMember"
      @click="nextPage('/pages/my/platformEnter/index?channel=' + activityInfo.recommendExpertChannel)"
      v-if="activityInfo.enableRecommendExpert"
    >
      达人
    </view>
    <share-popup ref="sharePopupRef" :shareData="shareData" />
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
import { checkAndGetUserInfo } from '@/utils/user'
import SharePopup from '@/components/SharePopup.vue'
// 基础数据
const activityId = ref('')
const popup = ref()
const recordList = ref([])
const prizeList = ref([])
const remainingTimes = ref(0)
const currentIndex = ref(0)

const musicActive = ref(true)
const hasBackgroundMusic = ref(false)

const activityInfo = ref<any>()

// 弹窗控制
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

const toWinningPrize = () => {
  uni.navigateTo({
    url: '/pages/my/winning-details/index',
  })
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

// 点击抽奖
const handleClick = async (prize: any) => {
  const userInfo = await checkAndGetUserInfo(() => {
    handelChance(activityId.value)
  })
  if (!userInfo) return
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

const getActivityId = async (sceneRecordId: any) => {
  const res: any = await getActivityBySceneHandle(sceneRecordId)
  if (res.code === 2000) {
    activityId.value = res.data.activityId
  }
}
onShareAppMessage((res: any) => {
  // if (res.from === 'button') {
  // }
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
  // if (options.sceneRecordId) {
  //   getActivityId(options.sceneRecordId)
  // }
  // if (options.scene) {
  //   getActivityId(options.scene)
  // }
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
.beMember {
  width: 88rpx;
  height: 88rpx;
  position: relative;
  border-radius: 50%;
  background-color: #8b6ef9;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  right: 20rpx;
  top: 80vh;
}

.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(183deg, rgba(177, 120, 229, 0.51) 0%, #f39bdd 100%);
  padding: 20rpx;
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
  top: 20rpx;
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

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
