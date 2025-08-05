<template>
  <view class="prize-list-components">
    <view class="prize-list-title">
      <view class="prize-list-title-text"> 奖品区 ({{ prizeRecord.length }})</view>
      <view class="prize-list-title-button" @click="showprizeRecord"> 我的奖品 </view>
    </view>
    <view class="prize-list-swiper">
      <swiper :indicator-dots="false" autoplay circular :display-multiple-items="4" :interval="2000" :duration="500">
        <swiper-item v-for="prize in prizeRecord" :key="prize.prizeName">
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
</template>

<script lang="ts" setup>
import { inject } from 'vue'

defineProps<{
  prizeRecord: { prizeName: string; prizeCoverPicture: string }[]
}>()

const showMyPrizePopup: any = inject('showMyPrizePopup')
const showprizeRecord = () => {
  showMyPrizePopup('1')
}
</script>

<style lang="scss" scoped>
.prize-list-components {
  width: 100%;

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
      padding: 0 20rpx;
      border-radius: 25rpx;
      background-color: rgba(255, 223, 93, 1);
      color: rgba(231, 0, 45, 1);
      line-height: 50rpx;
      font-weight: bold;
    }
  }

  .prize-list-swiper {
    width: 100%;
    height: 300rpx;
    margin-top: 32rpx;

    swiper {
      height: 100%;
    }

    .prize-list-swiper-item-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .prize-list-swiper-item-image {
        width: 138rpx;
        height: 150rpx;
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
</style>
