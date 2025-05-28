<template>
  <view class="goods-list">
    <view class="goods-item" v-for="(item, index) in goodsList" :key="index">
      <view class="goods-item-content">
        <view class="goods-item-image">
          <Limage :src="item.image"></Limage>
        </view>
        <view class="goods-item-detail">
          <view class="goods-item-detail-title">{{ item.title }}</view>
          <view class="goods-item-detail-price">
            <view class="goods-item-detail-price-text">￥{{ item.price }}</view>
            <view class="goods-item-detail-price-original">￥{{ item.originalPrice }}</view>
          </view>
        </view>
      </view>
      <view class="goods-item-detail-button">
        <view class="detail" v-if="item.detail">
          <image src="@/assets/icons/pic-icon.png" class="detail-img"></image>

          查看详情
        </view>
        <view class="goods-item-detail-button-text">{{ item.buttonText }}</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const goodsList = ref([
  {
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    price: 100,
    originalPrice: 1000,
    showOriginalPrice: true,
    buttonText: '立即购买',
    detail: false,
  },
  {
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    price: 100,
    originalPrice: 1000,
    showOriginalPrice: false,
    buttonText: '立即购买',
    detail: true,
  },
])
</script>

<style lang="scss" scoped>
.goods-list {
  width: 710rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 20rpx;
  .goods-item {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 20rpx;
    .goods-item-content {
      display: flex;
      gap: 21rpx;
      .goods-item-image {
        width: 232rpx;
        height: 174rpx;
      }
      .goods-item-detail {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        flex: 1;
        .goods-item-detail-title {
          font-weight: bold;
          font-size: 32rpx;
          color: #0d0919;
          display: -webkit-box;
          overflow: hidden;
          text-overflow: ellipsis;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
        .goods-item-detail-price {
          display: flex;
          align-items: center;
          gap: 10rpx;
          .goods-item-detail-price-text {
            font-weight: bold;
            font-size: 40rpx;
            color: #8041e6;
          }
          .goods-item-detail-price-original {
            font-weight: 400;
            font-size: 20rpx;
            color: #ff5858;
            text-decoration-line: line-through;
          }
        }
      }
    }
    .goods-item-detail-button {
      display: flex;
      gap: 20rpx;
      margin-top: 40rpx;
      .detail {
        display: flex;
        align-items: center;
        gap: 10rpx;
        font-weight: 400;
        font-size: 28rpx;
        color: #8041e6;
        height: 64rpx;
        background: #f2ebfd;
        border-radius: 32rpx 32rpx 32rpx 32rpx;
        padding: 0 32rpx;
        .detail-img {
          width: 36rpx;
          height: 36rpx;
        }
      }
      .goods-item-detail-button-text {
        flex: 1;
        height: 64rpx;
        background: #8041e6;
        border-radius: 32rpx 32rpx 32rpx 32rpx;
        font-weight: 400;
        font-size: 28rpx;
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}
</style>
