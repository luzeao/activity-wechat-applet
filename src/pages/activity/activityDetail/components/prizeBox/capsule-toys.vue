<template>
  <view class="prize-content" :style="{ height: height }">
    <image src="@/assets/activity/capsule-toys/capsule-toys-bg.png" class="back" />
    <!-- 规则轮播 -->
    <view class="prize-rule-swiper-box">
      <TextSwiper :list="prizeData.prizeInfo" jc="center">
        <template #item="{ item: prize }">
          <view class="prize-text">{{ prize }}</view>
        </template>
      </TextSwiper>
    </view>
    <!-- 抽奖区域 -->
    <view class="prize-content-box" ref="prizeBoxRef">
      <view
        v-for="(item, index) in ballsData"
        :key="index"
        class="ball-item"
        :style="{
          left: item.x + 'rpx',
          top: item.y + 'rpx',
          width: item.size + 'rpx',
          height: item.size + 'rpx',
        }"
      >
        <image :src="item.image" style="width: 100%; height: 100%" />
      </view>
    </view>
    <!-- 中奖记录 -->
    <view class="prize-winning-record-box">
      <PrizeWinningRecord
        style="height: 100%"
        width="400rpx"
        fontSize="30rpx"
        :winningRecord="prizeData.winningRecord"
      />
    </view>
    <view class="start" @click="clickHanllder"></view>
    <!-- 中奖记录 -->
    <view class="winning-record">
      <TextSwiper :list="prizeData.winningRecord" :multiple="4">
        <template #item="{ item: prizeinfo }">
          <view class="prize-winning-record-text">{{ prizeinfo.customerName }} 抽中 {{ prizeinfo.prizeName }}</view>
        </template>
      </TextSwiper>
    </view>
  </view>
</template>

<script lang="ts" setup>
import TextSwiper from '../text-swiper/index.vue'
import PrizeWinningRecord from './components/prize-winning-record/index.vue'
import ball1 from '@/assets/activity/capsule-toys/ball-1.png'
import ball2 from '@/assets/activity/capsule-toys/ball-2.png'
import ball3 from '@/assets/activity/capsule-toys/ball-3.png'
import ball4 from '@/assets/activity/capsule-toys/ball-4.png'
import ball5 from '@/assets/activity/capsule-toys/ball-5.png'
import ball6 from '@/assets/activity/capsule-toys/ball-6.png'
import ball7 from '@/assets/activity/capsule-toys/ball-7.png'
import { onMounted, onUnmounted, ref, watch, nextTick } from 'vue'

const props = defineProps<{
  prizeData: {
    prizeInfo: string[]
    winningRecord: {
      customerName: string
      prizeName: string
    }[]
    prizeRecord: {
      name: string
      image: string
    }[]
  }
  clickFlag: boolean
  height: string
}>()

// 调用父组件事件
const emit = defineEmits(['handlerPrize', 'update:clickFlag'])
const ballImages = [ball1, ball2, ball3, ball4, ball5, ball6, ball7]
const prizeBoxRef = ref<HTMLElement | null>(null)
const boxWidth = ref(0)
const boxHeight = ref(0)

// 扭蛋数据
interface BallData {
  image: string
  x: number
  y: number
  size: number
  vx: number
  vy: number
  transition: string
  settled: boolean
}

const ballsData = ref<BallData[]>([])
const animationTimerId = ref<number | null>(null)
const isAnimating = ref(false)
const isRandomMoving = ref(false)

// 获取随机值的辅助函数
const getRandomValue = (min: number, max: number) => {
  return Math.random() * (max - min) + min
}

// 初始化扭蛋数据
const initBallsData = () => {
  const balls: BallData[] = []
  const sizeRange = 70 // 162 - 92 = 70

  for (let i = 0; i < ballImages.length; i++) {
    // 均匀分布扭蛋大小 (92rpx到162rpx)
    const sizeStep = sizeRange / (ballImages.length - 1)
    // 计算大小 - 均匀分布，并添加小随机变化
    const baseSize = 92 + i * sizeStep
    const randomOffset = getRandomValue(-5, 5)
    const size = Math.min(Math.max(baseSize + randomOffset, 92), 162)

    // 初始位置设为固定值，确保能看到
    balls.push({
      image: ballImages[i],
      x: 50 + i * 60, // 水平均匀分布
      y: -100, // 初始在盒子上方
      size,
      vx: 0,
      vy: getRandomValue(1, 3),
      transition: 'none',
      settled: false,
    })
  }

  ballsData.value = balls
}

// 检测碰撞，计算新位置
const checkCollisions = (ball: BallData, index: number) => {
  if (ball.settled) return

  const minGap = 20 // 球之间保持20rpx的间距
  const halfSize = ball.size / 2

  // 边界检测 - 使用rpx单位
  if (ball.x < halfSize) {
    ball.x = halfSize
    ball.vx = Math.abs(ball.vx) * 0.8
  } else if (ball.x + halfSize > boxWidth.value) {
    ball.x = boxWidth.value - halfSize
    ball.vx = -Math.abs(ball.vx) * 0.8
  }

  // 底部检测
  if (ball.y + halfSize > boxHeight.value) {
    ball.y = boxHeight.value - halfSize
    ball.vy = 0
    ball.vx = 0

    // 落到底部后标记为安定状态
    if (!isRandomMoving.value) {
      ball.settled = true
    }
  }

  // 与其他球碰撞检测
  for (let i = 0; i < ballsData.value.length; i++) {
    if (i !== index) {
      const otherBall = ballsData.value[i]
      const otherHalfSize = otherBall.size / 2
      const dx = otherBall.x - ball.x
      const dy = otherBall.y - ball.y
      const distance = Math.sqrt(dx * dx + dy * dy)
      const minDistance = halfSize + otherHalfSize + minGap // 加上最小间距

      // 如果两球太近
      if (distance < minDistance) {
        // 如果另一个球已经停止，且这个球在上面
        if ((otherBall.settled || (otherBall.vy === 0 && otherBall.vx === 0)) && ball.y < otherBall.y) {
          ball.vy = 0
          ball.vx = 0
          ball.y = otherBall.y - minDistance

          // 如果不是随机运动状态，则标记为安定
          if (!isRandomMoving.value) {
            ball.settled = true
          }
          return
        }

        // 如果是随机运动状态，球与球之间也要反弹
        if (isRandomMoving.value) {
          // 计算单位向量
          const nx = dx / distance
          const ny = dy / distance

          // 反弹
          const speed = 2
          ball.vx = -nx * speed
          ball.vy = -ny * speed
          otherBall.vx = nx * speed
          otherBall.vy = ny * speed
        }
      }
    }
  }
}

// 动画循环
const animate = () => {
  if (!isAnimating.value) return

  let allSettled = true // 检查所有球是否都已安定

  for (let i = 0; i < ballsData.value.length; i++) {
    const ball = ballsData.value[i]

    // 如果球已安定且不在随机运动状态，跳过
    if (ball.settled && !isRandomMoving.value) {
      continue
    }

    allSettled = false // 至少有一个球未安定

    // 重力 (只在不是随机运动状态或下落过程中添加)
    if (!isRandomMoving.value) {
      ball.vy += 0.2
    }

    // 更新位置
    ball.x += ball.vx
    ball.y += ball.vy

    // 碰撞检测
    checkCollisions(ball, i)
  }

  // 如果所有球都已安定，停止动画
  if (allSettled) {
    clearTimeout(animationTimerId.value!)
    animationTimerId.value = null
    isAnimating.value = false
    return
  }

  // 使用setTimeout替代requestAnimationFrame
  animationTimerId.value = setTimeout(() => {
    animate()
  }, 30) // 约30fps，减少闪烁
}

// 随机运动动画
const startRandomMovement = () => {
  isRandomMoving.value = true

  // 重置所有球的安定状态
  for (const ball of ballsData.value) {
    ball.settled = false
  }

  for (let i = 0; i < ballsData.value.length; i++) {
    const ball = ballsData.value[i]
    ball.vx = getRandomValue(-3, 3) // 速度
    ball.vy = getRandomValue(-3, 3) // 速度

    // 确保球在盒子内
    ball.x = Math.min(Math.max(ball.x, ball.size / 2), boxWidth.value - ball.size / 2)
    ball.y = Math.min(Math.max(ball.y, ball.size / 2), boxHeight.value - ball.size / 2)
  }

  isAnimating.value = true
  if (animationTimerId.value === null) {
    animate()
  }
}

// 停止动画，让扭蛋下落
const stopRandomMovement = () => {
  isRandomMoving.value = false

  // 重置所有扭蛋位置，准备下落
  for (const ball of ballsData.value) {
    ball.y = -ball.size
    ball.x = getRandomValue(ball.size / 2, boxWidth.value - ball.size / 2)
    ball.vx = 0
    ball.vy = getRandomValue(1, 3)
    ball.settled = false
  }

  // 使用nextTick确保DOM更新后再开始下落动画
  nextTick(() => {
    startFallingAnimation()
  })
}

// 开始下落动画
const startFallingAnimation = () => {
  isAnimating.value = true

  // 为了使DOM更新生效，延迟一帧
  setTimeout(() => {
    // 开始动画
    if (animationTimerId.value === null) {
      animate()
    }
  }, 50)
}

// 点击抽奖按钮
const clickHanllder = () => {
  emit('update:clickFlag', true)
  emit('handlerPrize')
  startRandomMovement()
}

// 监听 clickFlag 变化
watch(
  () => props.clickFlag,
  (newVal) => {
    if (!newVal) {
      stopRandomMovement()
    }
  },
)

// 获取盒子尺寸
const updateBoxSize = () => {
  // 直接使用固定值，不依赖DOM测量
  boxWidth.value = 546 // 直接使用rpx值作为计算基准
  boxHeight.value = 383

  // 初始化小球
  initBallsData()

  // 开始下落动画
  setTimeout(() => {
    startFallingAnimation()
  }, 300) // 增加延迟确保DOM已完全渲染
}

onMounted(() => {
  // 延迟获取尺寸，确保DOM已渲染
  nextTick(() => {
    updateBoxSize()
  })
})

onUnmounted(() => {
  // 清除动画
  if (animationTimerId.value !== null) {
    clearTimeout(animationTimerId.value)
  }
})
</script>

<style lang="scss" scoped>
.prize-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;

  .back {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
  }
  .prize-rule-swiper-box {
    width: 100%;
    height: 55rpx;
    position: absolute;
    top: 265rpx;
    left: 0;
    z-index: 1;
    .prize-text {
      font-size: 38rpx;
      color: rgba(255, 240, 186, 1);
      font-weight: bolder;
    }
  }

  .prize-content-box {
    width: 546rpx;
    height: 383rpx;
    position: absolute;
    top: 358rpx;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
    overflow: hidden;

    .ball-item {
      position: absolute;
      border-radius: 50%;
      transform-origin: center;
      will-change: auto;
    }
  }

  .prize-winning-record-box {
    width: 445rpx;
    height: 62rpx;
    position: absolute;
    display: flex;
    justify-content: center;
    left: 50%;
    transform: translateX(-50%);
    top: calc(383rpx + 358rpx + 51rpx);
    z-index: 1;
  }
  .start {
    width: 353.43rpx;
    height: 72rpx;
    position: absolute;
    z-index: 1;
    top: calc(383rpx + 358rpx + 51rpx + 62rpx + 209rpx);
    right: 90rpx;
  }
  .winning-record {
    width: 602rpx;
    height: 280rpx;
    position: absolute;
    z-index: 1;
    top: calc(383rpx + 358rpx + 51rpx + 62rpx + 209rpx + 72rpx + 124rpx);
    left: 50%;
    padding: 20rpx;
    transform: translateX(-50%);
    .prize-winning-record-text {
      width: 560rpx;
      height: 50rpx;
      border-bottom: 1px dashed rgba(246, 135, 130, 1);
      font-size: 24rpx;
      color: rgba(240, 65, 57, 1);
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
  }
}
</style>
