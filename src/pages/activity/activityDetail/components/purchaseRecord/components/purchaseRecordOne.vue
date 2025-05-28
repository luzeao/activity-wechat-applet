<template>
  <view class="purchase-container">
    <view
      class="purchase-record-swiper"
      :style="{ height: purchaseRecord.length > 5 ? '561rpx' : purchaseRecord.length * 80 + 'rpx' }"
    >
      <TextSwiper :list="purchaseRecord" :multiple="purchaseRecord.length >= 5 ? 5 : purchaseRecord.length">
        <template #item="{ item }">
          <view class="purchase-record-item">
            <view class="purchase-record-item-avatar">
              <Limage :src="item.customerAvatar"></Limage>
            </view>
            <view class="purchase-record-item-info">
              <view class="purchase-record-item-info-name">{{ item.customerName }}</view>
              <view class="purchase-record-item-info-time">{{ item.time }}</view>
            </view>
            <view class="purchase-record-item-price">已支付{{ item.price }}元</view>
          </view>
        </template>
      </TextSwiper>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import TextSwiper from '../../text-swiper/index.vue'

// 购买记录数据
const purchaseRecord = ref([
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
])
</script>

<style lang="scss" scoped>
.purchase-container {
  width: 710rpx;
  border-radius: 32rpx;

  .purchase-record-swiper {
    width: 100%;
    height: 400rpx;
    background-color: #fff;
    border-radius: 32rpx;
    padding: 20rpx;

    .purchase-record-item {
      width: calc(
        100vw - 40rpx - 75rpx - 40rpx
      ); // 计算宽度(屏幕宽度 - 自己的左右padding - 父盒子左右外边距 - 父盒子左右内边距)
      height: 80rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .purchase-record-item-avatar {
        width: 80rpx;
        height: 80rpx;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 24rpx;
      }

      .purchase-record-item-info {
        flex: 1;
        font-size: 28rpx;
        display: flex;
        flex-direction: column;
        align-items: flex-start;

        .purchase-record-item-info-name {
          margin-bottom: 7rpx;
        }

        .purchase-record-item-info-time {
          color: #999;
        }
      }

      .purchase-record-item-price {
        font-size: 30rpx;
        color: #8041e6;
      }
    }
  }
}
</style>
