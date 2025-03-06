<template>
  <navigationBar :background="'transparent'" :fixed="true" :title="state.title"></navigationBar>
  <view style="font-size: 0; position: relative">
    <image
      style="width: 100%; height: 96rpx"
      src="https://oss.qieziyk.com/customer-applet/static/price/donghang2x.png"
    ></image>
    <image
      style="width: 100%; height: 1302rpx"
      src="https://oss.qieziyk.com/customer-applet/static/price/zp_bg@2x.png"
    ></image>
    <view class="active-price">
      <view class="price-bg">
        <view class="container">
          <view @transitionend="stopRun" class="prize-list" :style="bgColor + state.wrapOthreStyle">
            <view class="prize-item" v-for="(item, index) in state.prizepool" :key="index" :style="prizeStyle(index)">
              <image :src="item.prizeCoverPictureUrl" alt="" />
              <view>{{ item.prizeName }}</view>
            </view>
          </view>
          <view class="btn" @click="start"></view>
          <view @click="start" class="price-desc">
            <view>抽奖</view>
            <view>剩余{{ state.runPriceNumber }}次</view>
          </view>
        </view>
      </view>
    </view>
    <view class="price-bottom">
      <view class="price-share">
        <image
          style="height: 44rpx"
          src="https://oss.qieziyk.com/customer-applet/static/price/price_share@2x.png"
        ></image>
      </view>
      <view class="price-involved">
        <image src="https://oss.qieziyk.com/customer-applet/static/price/price_friend@2x.png"></image>
        <view class="involved-text">
          <view>邀请好友参与</view>
          <view>好友下单，增加1次抽奖机会</view>
        </view>
        <button>邀请好友</button>
      </view>
      <view class="price-record">
        <view>— 中奖记录 —</view>
        <view v-for="(items, index) in state.raffleData" :key="index" class="record-items">
          <view>{{ items.winningTime }}</view>
          <view>{{ items.customerName }} 获得 {{ items.prizeName }}</view>
        </view>
      </view>
    </view>

    <uni-popup
      name="poolPopup"
      class="dialog-box"
      ref="poolPopup"
      @change="popupChange"
      :is-mask-click="true"
      :safe-area="false"
      mask-background-color="#000000"
    >
      <image
        style="height: 226rpx"
        src="https://oss.qieziyk.com/customer-applet/static/price/price_header@2x.png"
      ></image>
      <view class="pool-popup">
        <view>恭喜您获得{{ state.prizeInfo.prizeName }}</view>
        <view>
          <image style="width: 160rpx; height: 160rpx; margin-top: 82rpx" :src="state.prizeInfo.prizePicture"></image>
        </view>
        <view>自动转入微信/凭中奖记录线下兑换</view>
        <button open-type="share">分享好手气</button>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import { reactive, computed, nextTick, onMounted, ref } from 'vue'
import { onLoad, onShareAppMessage } from '@dcloudio/uni-app'
import {
  getPrizePoolDetail,
  getPrizeraffleNumber,
  raffleActivity,
  getPrizePoolraffle,
  getActivePrizeDetail,
} from '@/api/activity'

const state = reactive({
  title: '抽奖',
  queryData: {},
  activeDetail: {},
  prizepool: [], // 奖品池
  raffleData: [], // 奖品记录
  runPriceNumber: 0,
  isRunning: false, // 是否正在抽奖
  baseRunAngle: 360 * 5, // 总共转动角度 至少5圈
  prizeId: 0, // 中奖id
  prizeInfo: {}, // 中奖弹框数据
  wrapOthreStyle: '',
}) as any
const poolPopup = ref()

onLoad((query: any) => {
  state.queryData = query
})

onMounted(() => {
  state.isRunning = false
  nextTick(() => init())
})

// 初始化
const init = async () => {
  // 详情
  const detailRes = (await getActivePrizeDetail(state.queryData?.id)) as any
  state.activeDetail = detailRes.data
  state.title = detailRes.data?.activityName
  // 奖品池
  const prizeRes = (await getPrizePoolDetail(state.queryData?.id)) as any
  state.prizepool = prizeRes.data?.items || []
  // 剩余抽奖次数
  const numberRes = (await getPrizeraffleNumber(state.queryData?.id)) as any
  state.runPriceNumber = numberRes.data?.chanceQuantity || 0
  // 中奖记录
  const raffRes = (await getPrizePoolraffle(state.queryData?.id)) as any
  state.raffleData = raffRes.data?.items || []
  nextTick(() => {
    state.wrapOthreStyle = `${bgColor.value} transform: rotate(-${rotateAngle.value / 2}deg)`
  })
}

// 更改弹框状态
const popupChange = () => {}

const start = async () => {
  if (!state.isRunning) {
    const raffleRes = (await raffleActivity(state.queryData?.id)) as any
    state.prizeInfo = raffleRes.data?.data || {}
    if (!raffleRes.data.successful) {
      return uni.showToast({
        title: raffleRes.data?.message,
        icon: 'none',
      })
    }

    state.isRunning = true
    // 请求返回的奖品编号
    const prizeId = state.prizepool?.findIndex((items: any) => items.prizeId === state.prizeInfo.prizeId)
    state.prizeId = prizeId
    startRun()
  }
}

const startRun = () => {
  // 设置动效
  state.wrapOthreStyle = `
    ${bgColor.value}
    transform: rotate(${totalRunAngle.value}deg);
    transition: all 4s ease;
  `
}

// 平均每个奖品角度
const rotateAngle = computed(() => {
  const _degree = 360 / state.prizepool.length
  return _degree
})

// 要执行总角度数
const totalRunAngle = computed(() => {
  return state.baseRunAngle + 360 - state.prizeId * rotateAngle.value - rotateAngle.value / 2
})

// 计算绘制转盘背景
const bgColor = computed(() => {
  const _len = state.prizepool.length
  const colorList = ['#FFFFFF', '#FFF9EA']
  let colorVal = ''
  for (let i = 0; i < _len; i++) {
    colorVal += `${colorList[i % 2]} ${rotateAngle.value * i}deg ${rotateAngle.value * (i + 1)}deg,`
  }
  return `
    background: conic-gradient(${colorVal.slice(0, -1)});
  `
})

// 每个奖品布局
const prizeStyle = computed(() => {
  const _degree = rotateAngle.value
  return (i: any) => {
    return `
      width: ${2 * 270 * Math.sin(((_degree / 2) * Math.PI) / 180)}rpx;
      height: 270rpx;
      transform: rotate(${_degree * i + _degree / 2}deg);
      transform-origin: 50% 100%;
    `
  }
})

// 抽奖结束
const stopRun = (e: any) => {
  state.isRunning = false
  init()
  state.wrapOthreStyle = `
            ${bgColor.value}
            transform: rotate(${totalRunAngle.value - state.baseRunAngle}deg);
          `
  poolPopup.value?.open('center')
}

onShareAppMessage(() => {
  return {
    title: state.title,
    path: `/pages/index/detail?id=${state.queryData?.id}&activeType=${state.queryData?.activeType}`,
  }
})
</script>

<style lang="scss">
.active-price {
  width: 100%;
  position: absolute;
  top: 0;
  .price-bg {
    width: 100%;
    position: relative;
    .container {
      width: 540rpx;
      height: 540rpx;
      position: absolute;
      top: 531rpx;
      left: 97rpx;
    }
    .prize-list {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      overflow: hidden;
    }
    .prize-item {
      position: absolute;
      left: 0;
      right: 0;
      top: -10rpx;
      margin: auto;
    }
    .prize-item image {
      width: 30%;
      height: 20%;
      margin: 40rpx auto 10rpx;
      display: block;
    }
    .prize-item view {
      color: #fff;
      font-size: 24rpx;
      text-align: center;
      line-height: 20px;
    }
    .btn {
      width: 160rpx;
      height: 160rpx;
      background: url('https://oss.qieziyk.com/customer-applet/raffle-activity/button@2x.png') no-repeat center / 100%
        100%;
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      margin: auto;
      cursor: pointer;
    }
    .btn::before {
      content: '';
      width: 41rpx;
      height: 39rpx;
      background: url('https://oss.qieziyk.com/customer-applet/raffle-activity/red_arrow@2x.png') no-repeat center /
        100% 100%;
      position: absolute;
      left: 0;
      right: 0;
      top: -33rpx;
      margin: auto;
    }
  }
  .price-desc {
    position: absolute;
    left: 220rpx;
    top: 220rpx;
    > view:nth-child(1) {
      font-size: 50rpx;
      color: #fff9ea;
      font-weight: bold;
    }
    > view:nth-child(2) {
      font-size: 24rpx;
      color: #fff9ea;
      margin-left: 10rpx;
    }
  }
}
.price-bottom {
  background-color: #e9392f;
}
.price-share {
  display: flex;
  height: 44rpx;
  width: auto;
  width: 100%;
  justify-content: center;
}
.price-involved {
  width: calc(100% - 60rpx);
  margin-left: 30rpx;
  border-radius: 24rpx;
  height: 158rpx;
  margin-top: 40rpx;
  background-color: #fff4f0;
  position: relative;
  image {
    position: absolute;
    width: 80rpx;
    height: 80rpx;
    top: 40rpx;
    left: 30rpx;
  }
  .involved-text {
    position: absolute;
    top: 40rpx;
    left: 140rpx;
    > view:nth-child(1) {
      color: #333333;
      font-size: 30rpx;
    }
    > view:nth-child(2) {
      color: #999999;
      font-size: 22rpx;
      margin-top: 4rpx;
    }
  }
  button {
    position: absolute;
    right: 30rpx;
    top: 48rpx;
    width: 150rpx;
    color: white;
    display: flex;
    border-radius: 30rpx;
    font-size: 28rpx;
    align-items: center;
    justify-content: center;
    height: 60rpx;
    background: linear-gradient(to right, #ff7665, #ff3509);
  }
}
.price-record {
  margin-top: 40rpx;
  height: 600rpx;
  width: calc(100% - 60rpx);
  margin-left: 30rpx;
  background-color: #fff4f0;
  border-radius: 24rpx;
  overflow: hidden;
  > view:nth-child(1) {
    color: #be3200;
    font-size: 36rpx;
    margin-top: 36rpx;
    text-align: center;
    font-weight: bold;
    margin-bottom: 8rpx;
  }
  .record-items {
    margin-top: 20rpx;
    color: #666666;
    font-size: 26rpx;
    display: flex;
    > view:nth-child(1) {
      margin: 0 30rpx;
    }
  }
}
.pool-popup {
  height: 760rpx;
  border: 16rpx solid;
  border-color: #e9392e;
  border-radius: 24rpx;
  background: linear-gradient(to bottom, #ffe6e6, #fff6ef);
  text-align: center;
  > view:nth-child(1) {
    margin-top: 60rpx;
    display: block;
    font-size: 44rpx;
    color: #9e4747;
    text-align: center;
    font-weight: bold;
  }
  > view:nth-child(2) {
    margin: 0 auto;
    margin-top: 60rpx;
    display: block;
    width: 300rpx;
    height: 300rpx;
    border: 1px solid #feafb9;
    background: #ffffff;
  }
  > view:nth-child(3) {
    color: #9b9394;
    text-align: center;
    font-size: 24rpx;
    margin-top: 30rpx;
    display: block;
    margin-bottom: 60rpx;
  }
  > button {
    width: 484rpx;
    color: white;
    background: linear-gradient(to bottom, #ff7665, #ff3509);
    border-radius: 50rpx;
  }
}
</style>
