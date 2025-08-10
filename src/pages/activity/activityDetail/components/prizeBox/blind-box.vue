<template>
  <view class="prize-content">
    <image src="@/assets/activity/blind-box/blind-box-bg.png" class="back" />
    <!-- 中奖记录 -->
    <view class="prize-winning-record-box">
      <view class="prize-winning-record-icon">
        <image src="@/assets/activity/icons/icon-speaker.png"></image>
      </view>
      <PrizeWinningRecord
        style="height: 100%"
        width="340rpx"
        font-size="20rpx"
        :winningRecord="prizeData.winningList"
        v-if="isNotEmpty(prizeData.winningList)"
      />
    </view>

    <!-- 抽奖区域 -->
    <view class="prize-content-box">
      <view v-for="item in 9" :key="item" @click="clickHanllder">
        <view class="blind-item-box">
          <image
            src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/blind-box/blind-item-box.png"
            class="box"
          />
          <image
            src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/blind-box/prize-finger.png"
            class="finger"
            v-if="current[index] == item && !clickFlag"
          />
        </view>
      </view>
    </view>
    <!-- 规则轮播 -->
    <view class="prize-rule-swiper-box" v-if="isNotEmpty(prizeData.ruleList)">
      <TextSwiper :list="prizeData.ruleList" jc="center">
        <template #item="{ item: prize }">
          <view class="prize-text">{{ prize.ruleName }}</view>
        </template>
      </TextSwiper>
    </view>
    <!-- 奖品区域 -->
    <view class="prize-list-components">
      <view class="prize-list-title">
        <view class="prize-list-title-text"> 奖品区 ({{ prizeData.prizeList.length }})</view>
        <view class="prize-list-title-button" @click="showprizeRecord"> 我的奖品 </view>
      </view>
      <view class="prize-list-swiper">
        <swiper :indicator-dots="false" autoplay circular :display-multiple-items="4" :interval="2000" :duration="500">
          <swiper-item v-for="prize,index in prizeData.prizeList" :key="index">
            <view class="prize-list-swiper-item-box">
              <view class="prize-list-swiper-item-image">
                <Limage v-if="prize.prizeCoverPicture" :src="prize.prizeCoverPicture"></Limage>
                <image v-else src="@/assets/activity/empty/jiangpin-empty.png" style="width: 100%; height: 100%" />
              </view>
              <view class="prize-list-swiper-item-text">{{ prize.prizeName }}</view>
            </view>
          </swiper-item>
        </swiper>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import TextSwiper from '../text-swiper/index.vue'
import PrizeWinningRecord from './components/prize-winning-record/index.vue'
import PrizeList from './components/prize-list/index.vue'
import { inject, onMounted, onUnmounted, ref } from 'vue'
import { isNotEmpty } from '@/utils/common'
const props = defineProps<{
  clickFlag: boolean
  prizeData: any
}>()

// 调用父组件事件
const emit = defineEmits(['handlerPrize', 'update:clickFlag'])
const current = ref([1, 2, 3, 4, 5, 6, 7, 8, 9]) // 手得走动逻辑
/**
 * 点击抽奖了
 */
const clickHanllder = () => {
  if (props.prizeData.chanceQuantityId > 0) {
    emit('update:clickFlag', true)
    emit('handlerPrize')
  } else {
    uni.showToast({
      title: '您还没有抽奖机会哦~',
      icon: 'none',
    })
  }
}

// 动画相关变量
let index = ref(0)
let timer: number = null as unknown as number
onMounted(() => {
  timer = setInterval(() => {
    index.value += 1
    if (index.value > 3) {
      index.value = 0
    }
  }, 2000)
})
onUnmounted(() => {
  clearInterval(timer)
})

const showMyPrizePopup: any = inject('showMyPrizePopup')
const showprizeRecord = () => {
  showMyPrizePopup('1')
}
</script>

<style lang="scss" scoped>
.prize-content {
  width: 100vw;
  height: 1334rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  margin-top: 20rpx;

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
    height: 40rpx;
    position: absolute;
    top: calc(287rpx + 21rpx + 565rpx);
    left: 0;
    z-index: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    .prize-text {
      font-size: 38rpx;
      color: rgba(255, 240, 186, 1);
      font-weight: bolder;
    }
  }
  .prize-content-box {
    width: 565rpx;
    height: 556rpx;
    position: absolute;
    top: 287rpx;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    row-gap: 10rpx;
    column-gap: 17rpx;
    align-items: center;
    justify-content: center;
    padding: 39rpx 20rpx 33rpx 20rpx;
    .blind-item-box {
      width: 164rpx;
      height: 160rpx;
      position: relative;
      .box {
        border-radius: 8rpx;
        width: 100%;
        height: 100%;
      }
      .finger {
        width: 50rpx;
        height: 70rpx;
        position: absolute;
        bottom: 12rpx;
        right: 6rpx;
        animation: move 0.6s infinite ease-in-out forwards;
      }
    }
  }

  .prize-winning-record-box {
    width: 430rpx;
    height: 38rpx;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 180rpx;
    z-index: 1;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.3) 0%,
      rgba(255, 255, 255, 0) 49%,
      rgba(255, 255, 255, 0.3) 100%
    );
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0 24rpx;

    &::after {
      content: '';
      width: 10rpx;
      height: 10rpx;
      border-radius: 50%;
      background-color: rgba(10, 112, 237, 1);
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 15rpx;
    }
    &::before {
      content: '';
      width: 10rpx;
      height: 10rpx;
      border-radius: 50%;
      background-color: rgba(10, 112, 237, 1);
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      left: 15rpx;
    }
    .prize-winning-record-icon {
      width: 20rpx;
      height: 20rpx;
      margin-right: 20rpx;
      flex-shrink: 0;
      image {
        width: 100%;
        height: 100%;
      }
    }
  }
}
.prize-list-components {
  width: 678rpx;
  height: 256rpx;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: calc(287rpx + 21rpx + 565rpx + 40rpx + 148rpx);
  padding: 16rpx 24rpx;

  .prize-list-title {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .prize-list-title-text {
      font-size: 28rpx;
      color: #fff;
      font-weight: bolder;
    }

    .prize-list-title-button {
      width: 115rpx;
      height: 37rpx;
      font-size: 28rpx;
      color: #ffffff;
    }
  }

  .prize-list-swiper {
    width: 100%;
    height: 171rpx;
    margin-top: 16rpx;

    swiper {
      height: 100%;
    }

    .prize-list-swiper-item-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .prize-list-swiper-item-image {
        width: 130rpx;
        height: 130rpx;
        border-radius: 8rpx;
        overflow: hidden;
      }

      .prize-list-swiper-item-text {
        margin-top: 6rpx;
        color: #fff;
        width: 144rpx;
        text-align: center;
        font-size: 24rpx;
        font-weight: 500;
        word-break: break-all;
      }
    }
  }
}
@keyframes move {
  0% {
    bottom: 24rpx;
    right: 12rpx;
  }
  50% {
    bottom: -10rpx;
    right: -20rpx;
  }
  100% {
    bottom: 24rpx;
    right: 12rpx;
  }
}
</style>
