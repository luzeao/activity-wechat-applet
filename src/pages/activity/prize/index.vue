<template>
  <CostomSharePopup ref="costomeSharePopup" />
  <view class="container">
    <navigationBar :background="'transparent'">
      <template>
        <view class="back">
          <image
            class="left_icon_back"
            mode="widthFix"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/back.svg"
            @click="goBack"
          >
          </image>
          <view class="title"> 活动详情 </view>
        </view>
      </template>
    </navigationBar>
    <CostomVideo :src="activityInfo.backgroundMusic" top="210" />

    <view class="bg">
      <image class="img" src="https://oss.qieziyk.com/customer-applet/static/activity/prize_bg.svg" mode="widthFix" />
    </view>

    <view class="trueTable">
      <image
        class="tBg"
        src="https://oss.qieziyk.com/project/customer-wechat-applet/images/tureTable.svg"
        mode="widthFix"
      />
      <view class="tableContainer" v-if="activityInfo">
        <view :class="['item', { active: currentIndex === index }]" v-for="(item, index) in prizeList" :key="index">
          <template v-if="index === 4">
            <template v-if="activityBannerState.showMask">
              <view class="fail">{{ activityBannerState.text }}</view>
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
    <view class="actionsBtn">
      <view class="item" @click="toWinningPrize">
        <image
          class="icon"
          src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/record.svg"
          mode="widthFix"
        />
        <view class="text"> 中奖记录 </view>
      </view>
      <view class="item" @click="handleShare">
        <image
          class="icon"
          src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/share.svg"
          mode="widthFix"
        />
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
            <image
              class="img"
              src="https://oss.qieziyk.com/project/customer-wechat-applet/images/close.svg"
              mode="widthFix"
            />
          </view>
          <view class="goodsImg">
            <image src="https://oss.qieziyk.com/project/customer-wechat-applet/activity/errorImg.svg" class="img" />
          </view>
          <view class="title">很遗憾，未中奖</view>
          <view class="notice"> 这次未中奖!下次好运爆棚 </view>
          <view class="button" @click="openclose"> 我知道了 </view>
        </view>
        <view class="successPopup" v-else>
          <view class="close" @click="openclose">
            <image
              class="img"
              src="https://oss.qieziyk.com/project/customer-wechat-applet/images/close.svg"
              mode="widthFix"
            />
          </view>
          <view class="goodsImg">
            <image class="img" :src="winningval.prizePictureUrl" mode="widthFix" />
          </view>
          <view class="title">恭喜获得{{ winningval.prizeName }}奖品</view>
          <view class="notice"> 可在个人中心——中奖记录中查看 </view>
          <view class="describe" v-if="activityInfo && activityInfo.exchangeRemarks">
            兑奖说明：{{ activityInfo.exchangeRemarks }}
          </view>
          <view class="button" @click="openclose"> 我知道了 </view>
        </view>
      </uni-popup>
    </view>

    <view
      class="beMember"
      @click="nextPage('/pages/expert/register/index?channel=' + activityInfo.recommendExpertChannel)"
      v-if="activityInfo && activityInfo.enableRecommendExpert"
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
import { nextTick, reactive, ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { onLoad, onShareTimeline, onShareAppMessage, onShow } from '@dcloudio/uni-app'
import { useAccountStore } from '@/stores'
import {
  getRaffleActivityChanceAPI,
  getRaffleActivityInfoAPI,
  getRaffleActivityPrizePoolRecordAPI,
  getRaffleActivityWinningRecordAPI,
  involvedPrizeDrawAPI,
} from '@/https/activity/raffle'
import { RaffleActivityInfoResponse } from '@/https/activity/raffle/index.d'
import { isEmpty, objectToQueryString } from '@/utils/common'
import { ActivityStateEnums } from '@/types/enums.d'
import { activityIdHandler, activityNotExistHandler } from '../common'
import { useActivityShare } from '@/core/hooks/useActivityShare'

const { checkLoginState, accountAuthorizeLogin } = useAccountStore()
const { generateShareAppMessage } = useActivityShare()

const popup = ref() // 中奖弹窗
const recordList = ref<any>([]) // 中奖记录列表
const prizeList = ref<any>([]) // 奖品列表
const remainingTimes = ref(0) // 剩余抽奖次数
const currentIndex = ref(-1) // 当前选择的奖品索引
const activityInfo = ref<RaffleActivityInfoResponse>({} as RaffleActivityInfoResponse) // 活动信息
const sharePopup = ref<any>(null) // 分享弹窗
const customAuthorizeRef = ref() // 授权弹窗
const shareRecordId = ref<number>() // 分享记录编号
const costomeSharePopup = ref()
const goBack = () => {
  uni.navigateBack()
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

const shareTimeLine = () => {
  sharePopup.value.close()
  costomeSharePopup.value.showPopup()
}

/**
 * 中奖弹窗打开
 */
const open = () => {
  popup.value.open()
}
/**
 * 中奖弹窗关闭
 */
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

// 奖品信息
const winningval = reactive({
  winning: false,
  prizeName: '',
  prizePictureUrl: '',
  prizeId: '',
})

/**
 * 点击分享或者中奖记录
 * @param type 1:分享，2：中奖记录
 */
const handleLogged = (type: number) => {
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

/**
 * 获取抽奖机会次数
 * @param activityId 抽奖活动编号
 */
const handelChance = async (activityId: number) => {
  const { chanceQuantity } = await getRaffleActivityChanceAPI(activityId)
  remainingTimes.value = chanceQuantity
}

/**
 * 获取奖品池
 * @param activityId 抽奖活动编号
 */
const handelPrizePoll = async (activityId: number) => {
  const { items } = await getRaffleActivityPrizePoolRecordAPI(activityId)
  if (items && items.length) {
    prizeList.value = items
    prizeList.value.splice(4, 0, { prizeName: '点击抽奖' })
  }
}

/**
 * 获取中奖记录
 * @param activityId 抽奖活动编号
 */
const handelPrizeRecord = async (activityId: number) => {
  const { items } = await getRaffleActivityWinningRecordAPI(activityId)
  if (items && items.length) {
    recordList.value = items
  }
}

/**
 * 获取随机数
 * @param min 最小值
 * @param max 最大值
 * @returns 随机数
 */
function getRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * 列表滚动
 */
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

/**
 * 抽奖动画
 */
function frame() {
  clearTimeout(timer)
  let currentpos = order[startIndex % order.length]
  currentIndex.value = currentpos

  // 当达到总圈数时停止
  if (startIndex >= totalCount) {
    clearTimeout(timer)
    // 随机选择一个位置停止
    const randomIndex = getRandomNumber(0, order.length - 1)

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

  const { data, successful, message } = await involvedPrizeDrawAPI(activityInfo.value.activityId)
  if (!successful) {
    uni.showToast({
      title: message,
      icon: 'none',
    })
    return
  }
  Object.assign(winningval, data)
  let prizeId = 0
  remainingTimes.value--
  handelChance(activityInfo.value.activityId)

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
 * 点击抽奖处理
 */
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
  const query = objectToQueryString({ activityId, shareRecordId: shareRecordId.value })
  return {
    title: activityTitle,
    query,
    imageUrl: activitySharePicture,
  }
})

const nextPage = (url: string) => {
  uni.navigateTo({
    url,
  })
}
const loadActivityInfo = async (activityId: number, shareRecordId: number) => {
  uni.showLoading({
    title: '加载中...',
  })
  handelChance(activityId)
  handelPrizePoll(activityId)
  handelPrizeRecord(activityId)
  try {
    const data = await getRaffleActivityInfoAPI(activityId)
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

onMounted(() => {
  startScrolling()
})

onBeforeUnmount(() => {
  if (scrollInterval) {
    clearInterval(scrollInterval)
  }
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
