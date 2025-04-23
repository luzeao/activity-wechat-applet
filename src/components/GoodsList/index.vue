<template>
  <view class="goods-list">
    <view class="goods-item" v-for="(item, index) in goodsList" :key="index">
      <view class="goods-info">
        <view class="goods-top-left">
          <Limage :src="item.image"></Limage>
          <view class="goods-top-left-prize">
            <TextSwiper :list="item.prizeInfo" jc="center" :interval="1500" :duration="1000">
              <template #item="{ item: prize }">
                <view class="prize-text">{{ prize }}</view>
              </template>
            </TextSwiper>
          </view>
        </view>
        <view class="goods-top-right">
          <view class="goods-title">{{ item.title }}</view>
          <view class="goods-price">
            <view class="goods-price-now">
              <view class="goods-price-text"><text>拼团价</text>￥{{ item.price }}</view>
              <view class="goods-price-tag">{{ item.maxNum }}人团</view>
            </view>
            <view class="goods-price-original">原价￥{{ item.originalPrice }}</view>
          </view>
        </view>
      </view>
      <view class="goods-group-buying" v-if="isNotEmpty(item.stairsInfo)">
        <view v-if="item.showStairsInfo" class="goods-group-buying-stairs">
          <view class="group-buying-stairs-title"> 阶梯福利明细 </view>
        </view>
        <view v-else></view>
      </view>
      <view class="goods-button"></view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { isNotEmpty } from '@/utils/common'
import TextSwiper from '../text-swiper/index.vue'

defineProps<{
  goodsList: any[]
}>()
</script>

<style lang="scss" scoped>
.goods-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  .goods-item {
    width: 100%;
    height: 100%;
    margin-bottom: 20rpx;
    .goods-info {
      width: 100%;
      height: 100%;
      display: flex;
      .goods-top-left {
        width: 220rpx;
        height: 220rpx;
        position: relative;
        border-radius: 20rpx;
        overflow: hidden;
        .goods-top-left-prize {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 40rpx;
          background-color: rgba(234, 99, 70, 0.5);
          .prize-text {
            width: 100%;
            height: 100%;
            font-size: 20rpx;
          }
        }
      }
      .goods-top-right {
        flex: 1;
        margin-left: 20rpx;
        overflow: hidden;
        .goods-title {
          font-size: 32rpx;
          display: -webkit-box;
          overflow: hidden;
          text-overflow: ellipsis;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          border-bottom: 1px dashed #e6e6e6;
          margin-bottom: 20rpx;
        }
        .goods-price {
          .goods-price-now {
            display: flex;
            align-items: flex-end;
            .goods-price-text {
              color: #d90223;
              font-size: 40rpx;
              text {
                color: #d90223;
                font-size: 24rpx;
              }
            }
            .goods-price-tag {
              height: 36rpx;
              border: 1px solid #d90223;
              border-radius: 10rpx;
              padding: 0 10rpx;
              font-size: 24rpx;
              color: #d90223;
              display: flex;
              align-items: center;
              justify-content: center;
              margin-left: 20rpx;
            }
          }
          .goods-price-original {
            font-size: 24rpx;
            color: #999;
            margin-top: 10rpx;
            text-decoration: line-through;
          }
        }
      }
    }
    .goods-group-buying {
      width: 100%;
      height: 100%;
      margin: 20rpx 0;
      .goods-group-buying-stairs {
        width: 100%;
        height: 100%;
        .group-buying-stairs-title {
          color: #d90223;
          font-size: 40rpx;
        }
      }
    }
  }
}
</style>
