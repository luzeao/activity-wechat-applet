<template>
  <view class="prize-content">
    <!-- 规则轮播 -->
    <view class="prize-rule-swiper-box">
      <TextSwiper :list="prizeData.prizeInfo" jc="center">
        <template #item="{ item: prize }">
          <view class="prize-text">{{ prize }}</view>
        </template>
      </TextSwiper>
    </view>
    <!-- 抽奖区域 -->
    <view class="prize-content-box">抽奖盒子</view>
    <!-- 中奖记录 -->
    <view class="prize-winning-record-box">
      <view class="prize-winning-record-icon">
        <Limage src="https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg"></Limage>
      </view>
      <view class="prize-winning-record-swiper">
        <TextSwiper :list="prizeData.winningRecord">
          <template #item="{ item: prizeinfo }">
            <view class="prize-winning-record-text">{{ prizeinfo.customerName }} 抽中 {{ prizeinfo.prizeName }}</view>
          </template>
        </TextSwiper>
      </view>
    </view>
    <!-- 奖品区域 -->
    <view class="prize-list-box">
      <view class="prize-list-title">
        <view class="prize-list-title-text"> 奖品区 ({{ prizeData.prizeRecord.length }})</view>
        <view class="prize-list-title-button"> 我的奖品 </view>
      </view>
      <view class="prize-list-swiper">
        <swiper :indicator-dots="false" autoplay circular display-multiple-items="4" :interval="2000" :duration="500">
          <swiper-item v-for="prize in prizeData.prizeRecord" :key="prize.name">
            <view class="prize-list-swiper-item-box">
              <view class="prize-list-swiper-item-image">
                <Limage :src="prize.image"></Limage>
              </view>
              <view class="prize-list-swiper-item-text">{{ prize.name }}</view>
            </view>
          </swiper-item>
        </swiper>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import TextSwiper from '../text-swiper/index.vue'
defineProps<{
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
}>()
</script>

<style lang="scss" scoped>
.prize-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  .prize-rule-swiper-box {
    width: 100%;
    height: 50rpx;
    .prize-text {
      font-size: 40rpx;
      color: #fff;
      font-weight: bolder;
    }
  }
  .prize-content-box {
    width: 100%;
    height: 400rpx;
    background-color: #ef49ad;
  }
  .prize-winning-record-box {
    width: 100%;
    height: 50rpx;
    margin-top: 20rpx;
    border-radius: 25rpx;
    background-color: rgba($color: #000000, $alpha: 0.1);
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0 20rpx;
    .prize-winning-record-icon {
      width: 40rpx;
      height: 40rpx;
      border-radius: 50%;
      margin-right: 20rpx;
      flex-shrink: 0;
    }
    .prize-winning-record-swiper {
      width: 80%;
      height: 100%;
      flex: 1;
      .prize-winning-record-text {
        width: 500rpx;
        font-size: 24rpx;
        color: #fff;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
    }
  }
  .prize-list-box {
    margin-top: 20rpx;
    width: 100%;
    .prize-list-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .prize-list-title-text {
        font-size: 40rpx;
        color: #fff;
        font-weight: bolder;
      }
      .prize-list-title-button {
        height: 50rpx;
        padding: 0 20rpx;
        border-radius: 25rpx;
        background-color: #ffdf5d;
        color: #f23c2c;
        line-height: 50rpx;
        font-weight: bold;
      }
    }
    .prize-list-swiper {
      width: 100%;
      height: 200rpx;
      margin-top: 20rpx;
      swiper {
        height: 100%;
      }

      .prize-list-swiper-item-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        .prize-list-swiper-item-image {
          width: 140rpx;
          height: 140rpx;
          border-radius: 20rpx;
          overflow: hidden;
        }
        .prize-list-swiper-item-text {
          margin-top: 20rpx;
          color: #fff;
          width: 140rpx;
          text-align: center;
          font-size: 24rpx;
          font-weight: bold;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
      }
    }
  }
}
</style>
