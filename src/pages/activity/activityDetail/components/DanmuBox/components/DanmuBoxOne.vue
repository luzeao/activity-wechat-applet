<template>
  <view class="danmu-container" :style="{ height: height + 'rpx' }">
    <view
      v-for="(item, index) in visibleDanmus"
      :key="item.id"
      class="danmu-item"
      :style="{
        top: item.top + 'rpx',
        animationDuration: item.duration + 's',
        animationDelay: item.delay + 's',
      }"
      @animationend="onAnimationEnd(index)"
    >
      <view class="danmu-content">
        <view class="danmu-avatar" v-if="item.avatar">
          <Limage :src="item.avatar" mode="aspectFill" type="user" />
        </view>
        <text>{{ item.text }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'

interface DanmuItem {
  text: string
  avatar?: string
}

interface VisibleDanmuItem extends DanmuItem {
  id: number
  top: number
  duration: number
  delay: number
}

const props = defineProps({
  // 弹幕盒子高度
  height: {
    type: Number,
    default: 300,
  },
  // 弹幕速度基数，越大越慢
  speed: {
    type: Number,
    default: 8,
  },
  // 弹幕轨道数量
  rows: {
    type: Number,
    default: 3,
  },
  // 同时显示的最大弹幕数
  maxVisible: {
    type: Number,
    default: 30,
  },
})

// 定义弹幕数据
const danmus = ref([
  { text: '这个活动太棒了！', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '已经报名参加了，超期待', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '这个活动值得推荐给朋友', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '价格很实惠，体验非常好', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '组织得很专业，点赞', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '老师讲得很好，收获满满', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
])

// 计算每个轨道的高度
const trackHeight = computed(() => props.height / props.rows)

// 轨道占用情况，记录每个轨道的最后一个弹幕的预计结束时间
const trackTimes = ref<number[]>(Array(props.rows).fill(0))

// 可见弹幕列表
const visibleDanmus = ref<VisibleDanmuItem[]>([])

// 当前弹幕ID计数器
let currentId = 0

// 弹幕队列索引
let danmuIndex = 0

// 当动画结束时移除弹幕
const onAnimationEnd = (index: number) => {
  visibleDanmus.value.splice(index, 1)
}

// 发送弹幕
const sendDanmu = () => {
  // 如果没有弹幕数据或已达到最大显示数量，则不再添加
  if (danmus.value.length === 0 || visibleDanmus.value.length >= props.maxVisible) return

  // 循环使用弹幕数据
  const item = danmus.value[danmuIndex % danmus.value.length]
  danmuIndex = (danmuIndex + 1) % danmus.value.length

  // 找到最早空闲的轨道
  const now = Date.now()
  let trackIndex = 0
  let minEndTime = trackTimes.value[0]

  for (let i = 1; i < trackTimes.value.length; i++) {
    if (trackTimes.value[i] < minEndTime) {
      minEndTime = trackTimes.value[i]
      trackIndex = i
    }
  }

  // 计算top位置（轨道中心位置）
  const top = trackIndex * trackHeight.value + trackHeight.value / 2 - 20

  // 计算持续时间（屏幕宽度 / 速度）
  // 不同弹幕随机一点点速度差异，避免整齐划一
  const duration = props.speed + Math.random() * 2

  // 计算延迟
  let delay = 0
  // 如果轨道上有弹幕，则需要等待一定时间再发送下一个
  if (minEndTime > now) {
    delay = (minEndTime - now) / 1000
  }

  // 更新轨道占用时间
  // 弹幕通过时间 = 当前时间 + 延迟 + 持续时间
  trackTimes.value[trackIndex] = now + delay * 1000 + duration * 1000

  // 添加到可见弹幕列表
  visibleDanmus.value.push({
    ...item,
    id: currentId++,
    top,
    duration,
    delay,
  })
}

// 定时发送弹幕
let timer: number | null = null
const startDanmu = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }

  danmuIndex = 0
  visibleDanmus.value = []
  trackTimes.value = Array(props.rows).fill(0)

  // 初始发送弹幕，随机时间出现
  for (let i = 0; i < Math.min(props.rows * 2, danmus.value.length); i++) {
    setTimeout(() => {
      sendDanmu()
    }, Math.random() * 1500) // 0-1.5秒内随机出现
  }

  // 然后随机间隔发送
  const sendWithRandomInterval = () => {
    sendDanmu()
    // 使用随机时间间隔，而不是固定间隔
    const nextInterval = 500 + Math.random() * 1000 // 500-1500ms随机间隔
    timer = setTimeout(() => {
      sendWithRandomInterval()
    }, nextInterval) as unknown as number
  }

  // 先等待初始弹幕播放一段时间后再开始随机发送
  setTimeout(() => {
    sendWithRandomInterval()
  }, 2000)
}

// 监听弹幕数据变化
watch(
  () => danmus.value,
  (newVal) => {
    if (newVal.length > 0) {
      // 重新启动弹幕
      startDanmu()
    }
  },
  { immediate: true },
)

// 生命周期
onMounted(() => {
  if (danmus.value.length > 0) {
    startDanmu()
  }
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
</script>

<style scoped lang="scss">
.danmu-container {
  position: absolute;
  width: 100vw;
  overflow: hidden;
  top: 176rpx;
  left: 0;
  z-index: 9;
}

.danmu-item {
  position: absolute;
  right: -100%;
  white-space: nowrap;
  transform: translateX(0);
  animation-name: danmu-animate;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
  will-change: transform;
  z-index: 10;
}

.danmu-content {
  display: flex;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.3);
  padding: 8rpx 16rpx;
  border-radius: 30rpx;
  color: #fff;
}

.danmu-avatar {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  margin-right: 8rpx;
  overflow: hidden;
}

@keyframes danmu-animate {
  from {
    transform: translateX(0);
    right: -100%;
  }
  to {
    transform: translateX(-100%);
    right: 100%;
  }
}
</style>
