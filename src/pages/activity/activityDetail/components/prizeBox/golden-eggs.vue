<template>
  <view class="prize-content">
    <image
      src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/golden-eggs/golden-eggs-bg.png"
      class="back"
    />
    <!-- 规则轮播 -->
    <view class="prize-rule-swiper-box" v-if="isNotEmpty(prizeData.ruleList)">
      <TextSwiper :list="prizeData.ruleList" jc="center">
        <template #item="{ item: prize }">
          <view class="prize-text">{{ prize.ruleName }}</view>
        </template>
      </TextSwiper>
    </view>
    <!-- 抽奖区域 -->
    <view class="prize-content-box">
      <view v-for="item in 6" :key="item" :class="'type' + item">
        <view class="golden-eggs-item-box" @click="clickHanllder">
          <image
            src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/golden-eggs/golden-eggs-box.png"
            class="box"
          />
          <image
            src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/golden-eggs/golden-eggs-hammer.png"
            class="hammer"
            v-if="current[index] == item && !clickFlag"
          />
        </view>
      </view>
    </view>
    <!-- 中奖记录 -->
    <view class="prize-winning-record-box">
      <view class="prize-winning-record-icon">
        <image src="@/assets/activity/icons/icon-speaker.png"></image>
      </view>
      <PrizeWinningRecord
        style="height: 100%"
        :winningRecord="prizeData.winningList"
        v-if="isNotEmpty(prizeData.winningList)"
      />
    </view>
    <!-- 奖品区域 -->
    <view class="prize-list-box">
      <PrizeList :prizeRecord="prizeData.prizeList" />
    </view>
  </view>
</template>

<script lang="ts" setup>
import TextSwiper from '../text-swiper/index.vue'
import PrizeWinningRecord from './components/prize-winning-record/index.vue'
import PrizeList from './components/prize-list/index.vue'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { isNotEmpty } from '@/utils/common'
const props = defineProps<{
  clickFlag: boolean
  prizeData: any
}>()

// 调用父组件事件
const emit = defineEmits(['handlerPrize', 'update:clickFlag'])
const current = ref([1, 2, 3, 6, 5, 4]) // 锤子得走动逻辑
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
    if (index.value > 5) {
      index.value = 0
    }
  }, 2000)
})
onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style lang="scss" scoped>
.prize-content {
  width: 100vw;
  height: 1624rpx;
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
    height: 55rpx;
    position: absolute;
    top: 340rpx;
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
    width: 690rpx;
    height: 540rpx;
    position: absolute;
    top: calc(340rpx + 110rpx + 40rpx);
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;

    .type1 {
      margin: 70rpx 10rpx 20rpx 20rpx;
    }

    .type2 {
      margin: 0 10rpx 20rpx 0;
    }

    .type3 {
      margin: 70rpx 20rpx 20rpx 0;
    }

    .type4 {
      margin: 0 10rpx 0 20rpx;
    }

    .type5 {
      margin: -30rpx 10rpx 0 0;
    }

    .type6 {
      margin: 0 20rpx 0 0;
    }

    .golden-eggs-item-box {
      width: 210rpx;
      height: 230rpx;
      position: relative;

      .box {
        width: 100%;
        height: 100%;
      }

      .hammer {
        width: 106rpx;
        height: 115rpx;
        position: absolute;
        top: -30rpx;
        left: 50%;
        animation: move 0.6s infinite ease-in-out forwards;
      }
    }
  }

  .prize-winning-record-box {
    width: 630rpx;
    height: 65rpx;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: calc(340rpx + 110rpx + 40rpx + 540rpx + 56rpx);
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
      margin-right: 20rpx;
      flex-shrink: 0;

      image {
        width: 100%;
        height: 100%;
      }
    }
  }

  .prize-list-box {
    width: 690rpx;
    position: absolute;
    padding: 20rpx;
    top: calc(340rpx + 110rpx + 40rpx + 540rpx + 56rpx + 65rpx + 58rpx);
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
