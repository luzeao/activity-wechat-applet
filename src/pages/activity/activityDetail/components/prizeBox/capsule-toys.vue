<template>
  <view class="prize-content">
    <image
      src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/capsule-toys-bg.png"
      class="back"
    />
    <!-- 规则轮播 -->
    <view class="prize-rule-swiper-box">
      <TextSwiper :list="prizeData.prizeInfo" jc="center">
        <template #item="{ item: prize }">
          <view class="prize-text">{{ prize }}</view>
        </template>
      </TextSwiper>
    </view>
    <!-- 抽奖区域 -->
    <view class="prize-content-box">
      <view
        v-for="(item, index) in ballImages"
        :key="index"
        :class="['ball-item', `type_${index}`, { animated: startPrize }]"
      >
        <image :src="item" style="width: 100%; height: 100%" />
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
    <view class="winning-box">
      <view :class="showResult ? 'move' : ''">
        <image
          src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/ball-1.png"
        />
      </view>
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
import { ref, watch } from 'vue'

const props = defineProps<{
  clickFlag: boolean
}>()

// 抽奖数据
const prizeData = ref({
  showPrize: true,
  type: 'BlindBox',
  winningRecord: [
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张四四四四四四',
      prizeName: '300元代金券',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张五五五五五五',
      prizeName: 'iphone15ProMax',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
  ],
  prizeRecord: [
    {
      name: '手机阿三大苏打阿斯顿',
      image: 'https://bkimg.cdn.bcebos.com/pic/3801213fb80e7bec54e7d237ad7eae389b504ec23d9e',
    },
    { name: '手表', image: 'https://img1.baidu.com/it/u=2631716577,1296460670&fm=253&fmt=auto&app=120&f=JPEG' },
    { name: '苹果', image: 'https://img2.baidu.com/it/u=2611478896,137965957&fm=253&fmt=auto&app=138&f=JPEG' },
    { name: '棒棒糖', image: 'https://img2.baidu.com/it/u=576980037,1655121105&fm=253&fmt=auto&app=138&f=PNG' },
    { name: '娃娃', image: 'https://img2.baidu.com/it/u=4075390137,3967712457&fm=253&fmt=auto&app=138&f=PNG' },
  ],
  prizeInfo: ['下单可抽奖1次', '满团团长可抽奖1次', '满团团员可抽奖1次', '成长团团长可抽奖一次'],
})

// 调用父组件事件
const emit = defineEmits(['handlerPrize', 'update:clickFlag'])
const ballImages = [
  'https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/ball-1.png',
  'https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/ball-2.png',
  'https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/ball-3.png',
  'https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/ball-4.png',
  'https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/ball-5.png',
  'https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/ball-6.png',
  'https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/capsule-toys/ball-7.png',
]
const showResult = ref(false)
const startPrize = ref(false)

// 点击抽奖按钮
const clickHanllder = () => {
  startPrize.value = true
  setTimeout(() => {
    startPrize.value = false
  }, 3000)
}

watch(startPrize, (newVal) => {
  if (!newVal) {
    showResult.value = true
    setTimeout(() => {
      emit('update:clickFlag', true)
      emit('handlerPrize', false)
    }, 1000)
  }
})
watch(
  () => props.clickFlag,
  (newVal) => {
    if (!newVal) {
      showResult.value = false
    }
  },
)
</script>

<style lang="scss" scoped>
.prize-content {
  width: 100vw;
  height: 1624rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  margin-bottom: 26rpx;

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
      transition: all 0.5s ease;

      &.type_0 {
        width: 92rpx;
        height: 92rpx;
        bottom: 0;
        right: 81rpx;
      }
      &.type_1 {
        width: 162rpx;
        height: 162rpx;
        right: 381rpx;
        bottom: -8rpx;
      }
      &.type_2 {
        width: 118rpx;
        height: 118rpx;
        bottom: 96rpx;
        right: 294rpx;
      }
      &.type_3 {
        width: 102rpx;
        height: 102rpx;
        bottom: 0;
        right: 281rpx;
      }
      &.type_4 {
        width: 106rpx;
        height: 106rpx;
        bottom: 102rpx;
        right: 220rpx;
      }
      &.type_5 {
        width: 108rpx;
        height: 108rpx;
        bottom: 8rpx;
        right: 173rpx;
      }
      &.type_6 {
        width: 142rpx;
        height: 142rpx;
        bottom: 91rpx;
        right: 81rpx;
      }

      &.animated {
        &.type_0 {
          animation: bounce0 0.7s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }
        &.type_1 {
          animation: bounce1 0.6s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }
        &.type_2 {
          animation: bounce2 0.7s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }
        &.type_3 {
          animation: bounce3 0.8s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }
        &.type_4 {
          animation: bounce4 0.6s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }
        &.type_5 {
          animation: bounce5 0.7s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }
        &.type_6 {
          animation: bounce6 0.6s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }
      }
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
  .winning-box {
    width: 108rpx;
    height: 78rpx;
    position: absolute;
    left: 97rpx;
    top: calc(383rpx + 358rpx + 51rpx + 62rpx + 205rpx);
    z-index: 1;
    overflow: hidden;
    .move {
      animation: move 0.8s linear forwards;
    }
    view {
      width: 70rpx;
      height: 70rpx;
      border-radius: 50%;
      overflow: hidden;
      position: absolute;
      top: -100rpx;
      left: 50%;
      transform: translateX(-50%);
      image {
        width: 100%;
        height: 100%;
      }
    }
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

@keyframes bounce0 {
  0% {
    transform: translate(15rpx, 10rpx) rotate(0deg) scale(0.98);
  }
  12% {
    transform: translate(25rpx, -30rpx) rotate(43.2deg) scale(0.97);
  }
  24% {
    transform: translate(60rpx, -20rpx) rotate(86.4deg) scale(0.94);
  }
  36% {
    transform: translate(70rpx, 15rpx) rotate(129.6deg) scale(0.98);
  }
  48% {
    transform: translate(50rpx, 50rpx) rotate(172.8deg) scale(1.02);
  }
  60% {
    transform: translate(0rpx, 65rpx) rotate(216deg) scale(1.04);
  }
  72% {
    transform: translate(-40rpx, 55rpx) rotate(259.2deg) scale(1.01);
  }
  84% {
    transform: translate(-60rpx, 25rpx) rotate(302.4deg) scale(0.98);
  }
  96% {
    transform: translate(-30rpx, 10rpx) rotate(345.6deg) scale(0.99);
  }
  100% {
    transform: translate(15rpx, 10rpx) rotate(360deg) scale(0.98);
  }
}

@keyframes bounce1 {
  0% {
    transform: translate(-10rpx, 15rpx) rotate(0deg) scale(0.99);
  }
  10% {
    transform: translate(-20rpx, 25rpx) rotate(36deg) scale(0.98);
  }
  20% {
    transform: translate(-45rpx, 40rpx) rotate(72deg) scale(0.96);
  }
  30% {
    transform: translate(-60rpx, 10rpx) rotate(108deg) scale(0.97);
  }
  40% {
    transform: translate(-50rpx, -30rpx) rotate(144deg) scale(1.01);
  }
  50% {
    transform: translate(-15rpx, -55rpx) rotate(180deg) scale(1.03);
  }
  60% {
    transform: translate(25rpx, -50rpx) rotate(216deg) scale(1.02);
  }
  70% {
    transform: translate(55rpx, -25rpx) rotate(252deg) scale(0.99);
  }
  80% {
    transform: translate(60rpx, 15rpx) rotate(288deg) scale(0.97);
  }
  90% {
    transform: translate(35rpx, 45rpx) rotate(324deg) scale(0.98);
  }
  100% {
    transform: translate(-10rpx, 15rpx) rotate(360deg) scale(0.99);
  }
}

@keyframes bounce2 {
  0% {
    transform: translate(10rpx, -15rpx) rotate(0deg) scale(0.98);
  }
  11% {
    transform: translate(25rpx, 30rpx) rotate(39.6deg) scale(0.97);
  }
  22% {
    transform: translate(55rpx, 45rpx) rotate(79.2deg) scale(0.94);
  }
  33% {
    transform: translate(45rpx, -10rpx) rotate(118.8deg) scale(0.96);
  }
  44% {
    transform: translate(10rpx, -55rpx) rotate(158.4deg) scale(1.02);
  }
  55% {
    transform: translate(-30rpx, -50rpx) rotate(198deg) scale(1.05);
  }
  66% {
    transform: translate(-60rpx, -15rpx) rotate(237.6deg) scale(1.03);
  }
  77% {
    transform: translate(-50rpx, 30rpx) rotate(277.2deg) scale(0.98);
  }
  88% {
    transform: translate(-20rpx, 55rpx) rotate(316.8deg) scale(0.96);
  }
  100% {
    transform: translate(10rpx, -15rpx) rotate(360deg) scale(0.98);
  }
}

@keyframes bounce3 {
  0% {
    transform: translate(-15rpx, 10rpx) rotate(0deg) scale(0.97);
  }
  9% {
    transform: translate(-20rpx, -30rpx) rotate(32.4deg) scale(0.99);
  }
  18% {
    transform: translate(-40rpx, -45rpx) rotate(64.8deg) scale(0.96);
  }
  27% {
    transform: translate(-20rpx, -65rpx) rotate(97.2deg) scale(0.97);
  }
  36% {
    transform: translate(15rpx, -60rpx) rotate(129.6deg) scale(1.01);
  }
  45% {
    transform: translate(45rpx, -35rpx) rotate(162deg) scale(1.03);
  }
  54% {
    transform: translate(60rpx, 0rpx) rotate(194.4deg) scale(1.01);
  }
  63% {
    transform: translate(50rpx, 35rpx) rotate(226.8deg) scale(0.98);
  }
  72% {
    transform: translate(20rpx, 60rpx) rotate(259.2deg) scale(0.96);
  }
  81% {
    transform: translate(-15rpx, 55rpx) rotate(291.6deg) scale(0.97);
  }
  90% {
    transform: translate(-40rpx, 25rpx) rotate(324deg) scale(0.99);
  }
  100% {
    transform: translate(-15rpx, 10rpx) rotate(360deg) scale(0.97);
  }
}

@keyframes bounce4 {
  0% {
    transform: translate(10rpx, 15rpx) rotate(0deg) scale(0.97);
  }
  8% {
    transform: translate(-25rpx, 20rpx) rotate(28.8deg) scale(0.98);
  }
  16% {
    transform: translate(-45rpx, 35rpx) rotate(57.6deg) scale(0.96);
  }
  24% {
    transform: translate(-55rpx, 10rpx) rotate(86.4deg) scale(0.97);
  }
  32% {
    transform: translate(-45rpx, -20rpx) rotate(115.2deg) scale(0.99);
  }
  40% {
    transform: translate(-20rpx, -45rpx) rotate(144deg) scale(1.02);
  }
  48% {
    transform: translate(10rpx, -55rpx) rotate(172.8deg) scale(1.04);
  }
  56% {
    transform: translate(40rpx, -45rpx) rotate(201.6deg) scale(1.02);
  }
  64% {
    transform: translate(60rpx, -15rpx) rotate(230.4deg) scale(0.99);
  }
  72% {
    transform: translate(55rpx, 20rpx) rotate(259.2deg) scale(0.97);
  }
  80% {
    transform: translate(35rpx, 50rpx) rotate(288deg) scale(0.96);
  }
  88% {
    transform: translate(5rpx, 60rpx) rotate(316.8deg) scale(0.98);
  }
  96% {
    transform: translate(-15rpx, 40rpx) rotate(345.6deg) scale(0.99);
  }
  100% {
    transform: translate(10rpx, 15rpx) rotate(360deg) scale(0.97);
  }
}

@keyframes bounce5 {
  0% {
    transform: translate(-10rpx, -15rpx) rotate(0deg) scale(0.96);
  }
  10% {
    transform: translate(25rpx, -20rpx) rotate(36deg) scale(0.97);
  }
  20% {
    transform: translate(45rpx, -35rpx) rotate(72deg) scale(0.95);
  }
  30% {
    transform: translate(25rpx, -60rpx) rotate(108deg) scale(0.96);
  }
  40% {
    transform: translate(-10rpx, -65rpx) rotate(144deg) scale(0.99);
  }
  50% {
    transform: translate(-40rpx, -45rpx) rotate(180deg) scale(1.02);
  }
  60% {
    transform: translate(-60rpx, -10rpx) rotate(216deg) scale(1.04);
  }
  70% {
    transform: translate(-55rpx, 30rpx) rotate(252deg) scale(1.02);
  }
  80% {
    transform: translate(-30rpx, 55rpx) rotate(288deg) scale(0.98);
  }
  90% {
    transform: translate(0rpx, 60rpx) rotate(324deg) scale(0.96);
  }
  100% {
    transform: translate(-10rpx, -15rpx) rotate(360deg) scale(0.96);
  }
}

@keyframes bounce6 {
  0% {
    transform: translate(15rpx, -10rpx) rotate(0deg) scale(0.97);
  }
  9% {
    transform: translate(-20rpx, -25rpx) rotate(32.4deg) scale(0.99);
  }
  18% {
    transform: translate(-40rpx, -40rpx) rotate(64.8deg) scale(0.97);
  }
  27% {
    transform: translate(-25rpx, -60rpx) rotate(97.2deg) scale(0.96);
  }
  36% {
    transform: translate(10rpx, -65rpx) rotate(129.6deg) scale(0.98);
  }
  45% {
    transform: translate(40rpx, -45rpx) rotate(162deg) scale(1.01);
  }
  54% {
    transform: translate(60rpx, -10rpx) rotate(194.4deg) scale(1.03);
  }
  63% {
    transform: translate(55rpx, 25rpx) rotate(226.8deg) scale(1.01);
  }
  72% {
    transform: translate(35rpx, 55rpx) rotate(259.2deg) scale(0.98);
  }
  81% {
    transform: translate(0rpx, 65rpx) rotate(291.6deg) scale(0.96);
  }
  90% {
    transform: translate(-30rpx, 50rpx) rotate(324deg) scale(0.97);
  }
  96% {
    transform: translate(-45rpx, 20rpx) rotate(345.6deg) scale(0.99);
  }
  100% {
    transform: translate(15rpx, -10rpx) rotate(360deg) scale(0.97);
  }
}
@keyframes move {
  100% {
    top: 8rpx;
  }
}
</style>
