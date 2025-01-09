<template>
  <view class="container">
    <!-- <view class="header">活动详情</view> -->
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
      <view class="button-item">
        <image src="../assets/button.png" class="button-img"></image>
        <button class="record-button">中奖记录</button>
      </view>
      <view class="button-item">
        <image src="../assets/button.png" class="button-img"></image>
        <button class="invite-button">邀请好友</button>
      </view>
    </view>
    <view class="record-list" v-if="visibleRecords.length > 0">
      <view class="record-item" v-for="(record, index) in visibleRecords" :key="index">
        <view class="record-time">{{ record.winningTime }}</view>
        <view class="record-nickname">{{ record.customerName + '**' }}</view>
        <view class="record-prize">{{ record.prizeName }}</view>
      </view>
    </view>
    <view class="record-list" v-else>
      <view class="record-item">
        <view class="record-time">暂无中奖记录</view>
      </view>
    </view>
    <view>
      <uni-popup ref="popup" type="center" :animation="false">
        <view class="popup-content" v-if="!winningval.winning">
          <view class="popup-title"> 很遗憾，未中奖 </view>
          <view class="popup-cont" style="text-align: center">
            <image src="../assets/nosmile.png" class="popup-img"></image>
            <view class="popup-text"> 这次未中奖，下次好运爆棚 </view>
          </view>
          <view class="popup-button">
            <button class="popup-button-item" @click="openclose">继续抽奖</button>
          </view>
        </view>
        <view class="popup-content" v-else>
          <view class="popup-title"> 恭喜你获得{{ winningval.prizeName }} </view>
          <view class="popup-cont" style="text-align: center">
            <image :src="winningval.prizePictureUrl" class="popup-img"></image>
            <view class="popup-text"> 可在个人中心——中奖记录中查看 </view>
          </view>
          <view class="popup-button">
            <button class="popup-button-item" @click="openclose">我知道了</button>
          </view>
        </view>
      </uni-popup>
    </view>
  </view>
</template>
<script setup lang="ts">
import { nextTick, reactive, ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { onUnload, onLoad } from '@dcloudio/uni-app'
import {
  getGroupBuyActivityChance,
  getGroupBuyActivityPrizePoll,
  getGroupBuyActivityPrizeRecord,
  getGroupBuyActivityInvolved,
} from '@/api/group'
const activityId = ref('')
const popup = ref()
const open = () => {
  popup.value.open()
}
const openclose = () => {
  popup.value.close()
}

onLoad((options: any) => {
  if (options.activityId) {
    activityId.value = options.activityId
    handelChance(activityId.value)
    handelPrizePoll(activityId.value)
    handelPrizeRecord(activityId.value)
  }
})
const recordList = ref([])
const prizeList = ref([])
const remainingTimes = ref(0)
const handelChance = async (activityId: string) => {
  const res: any = await getGroupBuyActivityChance(activityId)
  console.log(res, '抽奖次数')
  remainingTimes.value = res.data.chanceQuantity
}
const handelPrizePoll = async (activityId: string) => {
  const res: any = await getGroupBuyActivityPrizePoll(activityId)
  if (res && res.data.items) {
    prizeList.value = res.data.items
    prizeList.value.splice(4, 0, { prizeName: '点击抽奖' })
    console.log(prizeList.value, ' prizeList.value')
  }
}
const handelPrizeRecord = async (activityId: string) => {
  const res: any = await getGroupBuyActivityPrizeRecord(activityId)
  console.log(res, '中奖记录')
  if (res && res.data.items) {
    recordList.value = res.data.items
  }
}

//基础圈数
let baseTarget = getRandomNumber(4, 6) * prizeList.value.length
//开奖索引
let targetIndex = null
//基础圈数+开奖索引
let totalCount = 0
//当前index
function getRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
const order = [0, 1, 2, 5, 8, 7, 6, 3] // 定义奖品显示的顺序
// 当前index
const currentIndex = ref(0)

let startIndex = 0
let timer: any = null
let speed = 80

function frame() {
  clearTimeout(timer)

  // 使用自定义顺序中的索引来更新当前的位置
  let currentpos = order[startIndex % order.length]
  currentIndex.value = currentpos

  if (startIndex == totalCount) {
    clearTimeout(timer)
    nextTick(() => {
      open()
    })
    return
  }

  startIndex++
  let percent = Math.floor((startIndex / totalCount) * 100)

  if (percent <= 50 && speed > 6) {
    speed--
  } else {
    speed += 15
  }
  console.log(speed, 'speed')

  timer = setTimeout(() => {
    frame()
  }, speed)
}
const winningval = reactive({
  winning: false,
  prizeName: '',
  prizePictureUrl: '',
  prizeId: '', //中奖编号
})
const handleClick = async (prize: any) => {
  if (remainingTimes.value <= 0) {
    uni.showToast({
      title: '抽奖次数已用完',
      icon: 'none',
    })
    return
  } else {
    const res: any = await getGroupBuyActivityInvolved(activityId.value)
    console.log(res, '参与抽奖')
    Object.assign(winningval, res.data.data)
    let prizeId = 0
    remainingTimes.value--
    handelChance(activityId.value)
    console.log(prizeList.value, 'prizeList.value')
    prizeList.value.map((item: any, index: number) => {
      if (winningval.prizeId === item.prizeId) {
        prizeId = index
        console.log(prizeId, 'prizeId')
      }
    })

    targetIndex = getRandomNumber(0, order.length - 1)
    baseTarget = getRandomNumber(4, 6) * order.length
    totalCount = prizeId * order.length - 1
    startIndex = 0
    speed = 80
    frame()
  }
}

// 设置每次滚动显示的项目数
const itemsPerScroll = 15

// 创建一个加长的记录列表以实现循环滚动
const extendedRecordList = computed(() => {
  return [...recordList.value, ...recordList.value]
})

// 当前索引
const currentIndexs = ref(0)

// 计算当前应该显示的记录
const visibleRecords = computed(() => {
  return extendedRecordList.value.slice(currentIndexs.value, currentIndexs.value + itemsPerScroll)
})

// 定义一个函数来启动滚动动画
let scrollInterval

onMounted(() => {
  startScrolling()
})

onBeforeUnmount(() => {
  stopScrolling()
})

function startScrolling() {
  scrollInterval = setInterval(() => {
    currentIndexs.value++
    if (currentIndexs.value >= extendedRecordList.value.length - itemsPerScroll) {
      currentIndexs.value = 0 // 循环回到开头
    }
  }, 1000) // 设置滚动间隔时间，这里为3秒
}

function stopScrolling() {
  clearInterval(scrollInterval)
}
</script>
<style lang="scss" scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(183deg, rgba(177, 120, 229, 0.51) 0%, #f39bdd 100%);
  padding: 20rpx;
}

.header {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 40rpx;
}

.prize-container {
  width: 710rpx;
  height: 710rpx;
  // display: grid;
  // grid-template-columns: repeat(3, 1fr);
  // gap: 7rpx;
  margin-bottom: 40rpx;
  // padding: 60rpx;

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
}

.prize-item {
  width: 192rpx;
  height: 192rpx;
  // background-color: #FF6347;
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
  // margin-bottom: 40rpx;
}

.record-button,
.invite-button {
  width: 300rpx;
  height: 66rpx;
  line-height: 66rpx;
  border-radius: 40rpx;
  font-size: 32rpx;
  z-index: 2;
  color: #fff;
}

.record-list {
  width: 100%;
  height: 570rpx;
  background-color: #fff;
  border-radius: 20rpx;
  margin-top: 20rpx;
  font-size: 22rpx;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.5s ease-in-out;
  /* 添加平滑滚动 */
}

.record-item {
  display: flex;
  justify-content: space-between;
  padding: 10rpx;
  // border-bottom: 1rpx solid #ddd;
  // min-height: 122rpx;
}

.record-list.auto-scroll {
  animation: scrollAnimation 30s linear infinite;
}

@keyframes scrollAnimation {
  0% {
    transform: translateY(0);
  }

  100% {
    transform: translateY(-50%);
    /* 调整此值以适应项目的高度 */
  }
}

.button-item {
  .button-img {
    width: 282rpx;
    height: 66rpx;
    position: absolute;
    z-index: 1;
  }
}

.clickedclass {
  .clicked-text {
    font-size: 46rpx;
  }

  .clicked-text-2 {
    font-size: 20rpx;
    color: #ffdad5;
  }
}

.prize-item-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.prize-count {
  font-size: 22rpx;
  color: #fff;
  margin-top: 10rpx;
  text-align: center;
}

.popup-content {
  width: 584rpx;
  height: 652rpx;
  background: #ffffff;
  border-radius: 24rpx 24rpx 24rpx 24rpx;
}

.popup-title {
  font-size: 36rpx;
  font-weight: bold;
  text-align: center;
  padding-top: 64rpx;
  margin-bottom: 42rpx;
}

.popup-img {
  width: 220rpx;
  height: 220rpx;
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
  border-radius: 52rpx 52rpx 52rpx 52rpx;
  height: 96rpx;
  line-height: 96rpx;
}
</style>
