<template>
  <navigationBar :background="'#ffffff'" :title="'处理进度'"></navigationBar>
  <view class="order-detail">
    <view class="order-detail-top" @click="openClick()">
      <view class="order-detail-top-text">淮北市恒大名都</view>
      <image
        class="order-detail-top-icon"
        mode="widthFix"
        src="https://oss.qieziyk.com/customer-applet/static/my/icon_more_black.png"
      ></image>
    </view>
    <view class="order-detail-content">
      <view class="order-detail-item">
        <view class="order-detail-item-label">订单编号：</view>
        <view class="order-detail-item-value">102389238912893</view>
      </view>
      <view class="order-detail-item">
        <view class="order-detail-item-label">支付时间：</view>
        <view class="order-detail-item-value">2024-06-06 19:23:58</view>
      </view>
      <view class="order-detail-item">
        <view class="order-detail-item-label">所属：</view>
        <view class="order-detail-item-value">李晓</view>
      </view>
      <view class="order-detail-item">
        <view class="order-detail-item-label">课程剩余节数：</view>
        <view class="order-detail-item-value">12节课 ｜ 已结课</view>
      </view>
    </view>
    <view class="order-detail-bottom">
      <view v-if="false" class="order-detail-bottom-btn" @click="btnClick('afterSales')">售后</view>
      <view v-if="false" class="order-detail-bottom-btn" @click="btnClick('buyAgain')">重新购买</view>
      <view v-if="true" class="order-detail-bottom-btn" @click="btnClick('buyAgain')">售后进度</view>
      <template v-if="false">
        <view class="order-detail-bottom-num">
          需支付：
          <view class="order-detail-bottom-price"
            ><text class="unit">￥</text>{{ 288 }}<text class="float">{{ '.5' }}</text></view
          >
        </view>
        <view class="order-detail-bottom-btn primary-btn">
          立即支付
          <view class="order-detail-bottom-btn-time">剩余14：10</view>
        </view>
      </template>
    </view>
  </view>
  <dialogAfterSales v-model:visible="dialogVisible" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import dialogAfterSales from '@/components/dialog/dialog-after-sales.vue'
import { onLoad } from '@dcloudio/uni-app'

const dialogVisible = ref(false)
const activeIndex = ref(0)
const currentId = ref(0)
const btnClick = (btnName: string) => {
  switch (btnName) {
    case 'afterSales':
      dialogVisible.value = true
      break
    case 'buyAgain': // 重新购买
      break
  }
}
const openClick = () => {}
onLoad((query) => {
  if (query) {
    currentId.value = query.id
  }
})
</script>

<style lang="scss">
.order-detail {
  position: relative;
  width: 750rpx;
  height: calc(100vh - 124rpx);
  background: #f7f7f7;
  &-top {
    display: flex;
    align-items: center;
    width: 750rpx;
    height: 130rpx;
    padding: 0 30rpx;
    margin-bottom: 20rpx;
    border-radius: 32rpx;
    background: #ffffff;
    &-text {
      margin-right: 20rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 36rpx;
      color: #222222;
      line-height: 50rpx;
    }
    &-icon {
      width: 24rpx;
      height: 24rpx;
    }
  }
  &-content {
    padding: 30rpx;
    width: 750rpx;
    background: #ffffff;
    border-radius: 32rpx;
    box-sizing: border-box;
  }
  &-item {
    margin-top: 40rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    &-info {
      display: flex;
    }
    &-label {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #333333;
      line-height: 36rpx;
    }
    &-value {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #999999;
      line-height: 36rpx;
    }
    &-img {
      width: 120rpx;
      height: 132rpx;
      border-radius: 32rpx;
    }
    &-bottom {
      display: flex;
      justify-content: center;
      padding: 20rpx 0 30rpx;
      box-sizing: border-box;
    }
    &-right {
      position: relative;
      flex: 1;
      min-height: 132rpx;
      padding-top: 10rpx;
      margin-left: 30rpx;
    }
    &-title {
      margin-bottom: 16rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 32rpx;
      color: #222222;
      line-height: 44rpx;
    }
    &-tip {
      display: flex;
      align-items: center;
      &s {
        display: flex;
        align-items: center;
        justify-content: center;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        line-height: 36rpx;
        height: 36rpx;
        border-radius: 8rpx;
        padding: 0 10rpx;
        &.blue {
          color: #1ca2ff;
          background: rgba(28, 162, 255, 0.15);
        }
        &.red {
          color: #fd8db5;
          background: rgba(254, 160, 194, 0.25);
        }
        + .order-item-tips {
          margin-left: 10rpx;
        }
      }
    }
    &-price {
      display: flex;
      align-items: flex-end;
      font-family: DINAlternate, DINAlternate;
      font-weight: bold;
      font-size: 36rpx;
      color: #333333;
      line-height: 40rpx;
      .unit {
        margin-right: 2rpx;
        font-family: DINAlternate, DINAlternate;
        font-weight: bold;
        font-size: 24rpx;
        color: #333333;
        line-height: 32rpx;
      }
      .float {
        line-height: 30rpx;
        font-size: 24rpx;
      }
    }
  }
  &-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 750rpx;
    height: 170rpx;
    background: #feffff;
    box-shadow: 0rpx -4rpx 8rpx 0rpx rgba(238, 238, 238, 0.5);
    border-radius: 24rpx 24rpx 0rpx 0rpx;
    padding: 20rpx 30rpx;
    box-sizing: border-box;
    &-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 690rpx;
      height: 100rpx;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 50rpx;
      border: 2rpx solid #999999;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 36rpx;
      color: #666666;
      line-height: 36rpx;
      &-time {
        margin-top: 2rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        color: #ffffff;
        line-height: 36rpx;
      }
      &.primary-btn {
        width: 360rpx;
        height: 100rpx;
        background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
        border: none;
        border-radius: 50rpx;
        margin: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 32rpx;
        color: #ffffff;
        line-height: 36rpx;
      }
    }
    &-num {
      display: flex;
      align-items: flex-end;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #333333;
      line-height: 42rpx;
    }
    &-price {
      display: flex;
      align-items: flex-end;
      font-family: DINAlternate, DINAlternate;
      font-weight: bold;
      font-size: 48rpx;
      color: #f8464f;
      line-height: 56rpx;
      .unit {
        margin-right: 2rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 28rpx;
        color: #f8464f;
        line-height: 40rpx;
      }
      .float {
        line-height: 38rpx;
        font-size: 28rpx;
      }
      .num {
        margin-left: 16rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 22rpx;
        color: #f8464f;
        line-height: 38rpx;
        &.gray {
          color: rgba(153, 153, 153, 1);
        }
      }
    }
  }
}
</style>
