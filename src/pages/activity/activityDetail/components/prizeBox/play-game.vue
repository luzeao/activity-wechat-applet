<template>
  <view class="prize-content">
    <image src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/play-game/play-game-bg.png" class="back" />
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
      <swiper
        v-for="item in clickFlag ? fastSpeed : speed"
        :key="item"
        :indicator-dots="false"
        autoplay
        circular
        vertical
        class="swiper"
        :duration="item"
        :interval="(item / 3) * 2"
        next-margin="60rpx"
        easing-function="linear"
      >
        <swiper-item v-for="info in imageList" :key="info.id">
          <view class="swiper-item">
            <image :src="info.url" />
            <view>{{ info.name }}</view>
          </view>
        </swiper-item>
      </swiper>
    </view>
    <!-- 抽奖按钮 -->
    <view class="start" @click="clickHanllder"></view>
    <!-- 中奖记录 -->
    <view class="prize-winning-record-box">
      <view class="prize-winning-record-icon">
        <Limage src="https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg"></Limage>
      </view>
      <PrizeWinningRecord style="height: 100%" :winningRecord="prizeData.winningRecord" />
    </view>
    <!-- 奖品区域 -->
    <view class="prize-list-box">
      <PrizeList :prizeRecord="prizeData.prizeRecord" />
    </view>
  </view>
</template>

<script lang="ts" setup>
import TextSwiper from '../text-swiper/index.vue'
import PrizeWinningRecord from './components/prize-winning-record/index.vue'
import PrizeList from './components/prize-list/index.vue'
import { ref } from 'vue'
defineProps<{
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
const speed = ref([2000, 2500, 3000])
const fastSpeed = ref([100, 200, 300])
/**
 * 点击抽奖了
 */
const clickHanllder = () => {
  emit('update:clickFlag', true)
  emit('handlerPrize')
}

const imageList = [
  {
    url: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    name: '洗衣液',
    id: 1,
  },
  {
    url: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/xt.png',
    name: '洗衣液',
    id: 1,
  },
  {
    url: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/kcb.png',
    name: '洗衣液',
    id: 1,
  },
  {
    url: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/gr.png',
    name: '洗衣液',
    id: 1,
  },
  {
    url: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/cy.png',
    name: '洗衣液',
    id: 1,
  },
  {
    url: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/scan.png',
    name: '洗衣液',
    id: 1,
  },
]
</script>

<style lang="scss" scoped>
.prize-content {
  width: 100vw;
  height: 1624rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  margin-bottom:26rpx;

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
    height: 73rpx;
    position: absolute;
    top: 290rpx;
    left: 0;
    z-index: 1;
    .prize-text {
      font-size: 38rpx;
      color: rgba(255, 240, 186, 1);
      font-weight: bolder;
    }
  }
  .prize-content-box {
    width: 502rpx;
    height: 260rpx;
    position: absolute;
    top: calc(290rpx + 73rpx + 64rpx);
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
    display: flex;
    padding: 0 20rpx;
    justify-content: space-evenly;
    gap: 20rpx;
    .swiper {
      width: 146rpx;
      height: 100%;
      .swiper-item {
        width: 146rpx;
        height: 180rpx;
        background-color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        padding: 20rpx;
        border-radius: 8rpx;
        image {
          width: 118rpx;
          height: 96rpx;
          display: block;
        }
        view {
          color: rgba(251, 134, 71, 1);
          font-size: 22rpx;
          word-break: break-all;
        }
      }
    }
  }
  .start {
    width: 340rpx;
    height: 115rpx;
    position: absolute;
    top: calc(290rpx + 73rpx + 64rpx + 203rpx + 260rpx);
  }

  .prize-winning-record-box {
    width: 630rpx;
    height: 65rpx;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: calc(290rpx + 73rpx + 64rpx + 374rpx + 260rpx);
    z-index: 1;
    background-color: rgba($color: #000000, $alpha: 0.1);
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0 54rpx;
    border-radius: 16rpx;
    &::after {
      content: '';
      width: 10rpx;
      height: 10rpx;
      border-radius: 50%;
      background-color: rgba(255, 219, 127, 1);
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 20rpx;
    }
    &::before {
      content: '';
      width: 10rpx;
      height: 10rpx;
      border-radius: 50%;
      background-color: rgba(255, 219, 127, 1);
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      left: 20rpx;
    }
    .prize-winning-record-icon {
      width: 40rpx;
      height: 40rpx;
      border-radius: 50%;
      margin-right: 20rpx;
      flex-shrink: 0;
    }
  }
  .prize-list-box {
    width: 690rpx;
    position: absolute;
    padding: 20rpx;
    top: calc(290rpx + 73rpx + 64rpx + 374rpx + 260rpx + 65rpx + 56rpx);
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
  }
}
@keyframes move {
  0% {
    transform: rotate(-45deg);
    transform-origin: 90% 90%;
  }
  50% {
    transform: rotate(0deg);
    transform-origin: 90% 90%;
  }
  100% {
    transform: rotate(-45deg);
    transform-origin: 90% 90%;
  }
}
</style>
