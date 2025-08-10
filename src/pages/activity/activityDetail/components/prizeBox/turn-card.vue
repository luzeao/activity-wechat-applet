<template>
  <view class="prize-content">
    <image src="@/assets/activity/turn-card/turn-card-bg.png" class="back" />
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
      <view
        v-for="item in 6"
        :key="item"
        @click="clickHanllder(item)"
        :class="['item-box', { activity: current === item && clickFlag }]"
      >
        <image src="@/assets/activity/turn-card/turn-card-item.png" />
      </view>
    </view>
    <!-- 中奖记录 -->
    <view class="prize-winning-record-box">
      <view class="prize-winning-record-icon">
        <image src="@/assets/activity/icons/icon-speaker.png"></image>
      </view>
      <PrizeWinningRecord style="height: 100%" :winningRecord="prizeData.winningList" v-if="isNotEmpty(prizeData.winningList)" />
    </view>
    <!-- 奖品区域 -->
    <view class="prize-list-components">
      <view class="prize-list-title">
        <view class="prize-list-title-text"> 奖品区 ({{ prizeData.prizeList.length }})</view>
        <view class="prize-list-title-button" @click="showprizeRecord"> 我的奖品 </view>
      </view>
      <view class="prize-list-swiper">
        <swiper :indicator-dots="false" autoplay circular :display-multiple-items="4" :interval="2000" :duration="500">
          <swiper-item v-for="prize in prizeData.prizeList" :key="prize.prizeName">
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
import { ref, inject } from 'vue'
import { isNotEmpty } from '@/utils/common'
const props = defineProps<{
  clickFlag: boolean
  prizeData: any
}>()

// 调用父组件事件
const emit = defineEmits(['handlerPrize', 'update:clickFlag'])

const current = ref(null)
/**
 * 点击抽奖了
 */
const clickHanllder = (item: any) => {
  if (props.prizeData.chanceQuantityId > 0) {
    current.value = item
    emit('update:clickFlag', true)
    emit('handlerPrize')
  } else {
    uni.showToast({
      title: '您还没有抽奖机会哦~',
      icon: 'none',
    })
  }
}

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
    width: 456rpx;
    height: 82rpx;
    position: absolute;
    top: 170rpx;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
    border-radius: 41rpx;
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
    width: 645rpx;
    height: 470rpx;
    position: absolute;
    top: calc(188rpx + 82rpx);
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    row-gap: 26rpx;
    column-gap: 24rpx;
    .item-box {
      width: 198rpx;
      height: 220rpx;
      image {
        width: 100%;
        height: 100%;
        display: block;
      }
      &.activity {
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
    top: calc(188rpx + 82rpx + 470rpx + 71rpx);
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
      background-color: #fff;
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
      background-color: #fff;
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
}
.prize-list-components {
  width: 642rpx;
  height: 308rpx;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  padding: 24rpx 0 24rpx 30rpx;
  top: calc(188rpx + 82rpx + 470rpx + 71rpx + 65rpx + 24rpx);

  .prize-list-title {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .prize-list-title-text {
      font-size: 30rpx;
      color: #fff;
      font-weight: bolder;
    }

    .prize-list-title-button {
      height: 50rpx;
      padding: 6rpx 10rpx;
      border-radius: 8rpx 0rpx 0rpx 8rpx;
      background-color: rgba(65, 155, 244, 1);
      color: #fff;
      line-height: 50rpx;
      font-weight: bold;
      margin-right: 16rpx;
      font-size: 26rpx;
      display: flex;
      align-items: center;
    }
  }

  .prize-list-swiper {
    width: 100%;
    height: 181rpx;
    margin-top: 24rpx;
    padding-right: 24rpx;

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
        margin-top: 16rpx;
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
    transform: perspective(800px) rotateY(0deg);
  }
  50% {
    transform: perspective(800px) rotateY(90deg);
  }
  100% {
    transform: perspective(800px) rotateY(0deg);
  }
}
</style>
