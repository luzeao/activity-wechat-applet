<template>
  <navigationBar :background="'#ffffff'" :title="'我的中奖记录'"></navigationBar>
  <view class="prize-detail">
    <view class="prize-detail-title">{{ prizeDetail.prizeName }}</view>
    <view class="prize-detail-qrcode">
      <canvas id="qrcode" canvas-id="qrcode" class="item-content-title item-content-title-image"/>
    </view>
    <view class="prize-detail-list">
      <view class="prize-detail-item">
        <view class="prize-detail-item-title">{{ prizeDetail.agencyName }}</view>
        <view class="prize-detail-item-address">{{ prizeDetail.address }}</view>
      </view>
      <!-- <view class="ssss-detail-item">
        <view class="prize-detail-item-type">{{ prizeDetail.prizeType }}</view>
        <view class="prize-detail-item-time">{{ prizeDetail.createTime }} {{ prizeDetail.createType }}</view>
      </view> -->
    </view>
  </view>
</template>

<script lang="ts" setup>
import { onLoad, onReady } from '@dcloudio/uni-app';
import { reactive, ref } from 'vue';
import { getRaffleRecordDetails } from '@/api/my'
import { nextTick } from 'process';
import UQRCode from 'uqrcodejs';

const state = reactive({
	queryData: {}
}) as any;
const prizeDetail = ref({}) as any;

const generateQRCode = async (text: string) => {
  try {
    const qr = new UQRCode();
    qr.data = 'https://www.baidu.com';
    qr.size = 200;
    qr.make();
    const ctx = uni.createCanvasContext('qrcode', this);
    qr.canvasContext = ctx;
    qr.drawCanvas();

  } catch (error) {
    console.error('生成二维码失败:', error)
    // 处理错误
    // ...
  }
}

onLoad(async (query) => {
	state.queryData = query;
	init()
})

// 初始化
const init = async () => {
	const detailRes = await getRaffleRecordDetails(state.queryData.recordId);
	prizeDetail.value = detailRes.data || {};
	nextTick(async () => {
    prizeDetail.value.url = await generateQRCode(prizeDetail.value.url)
  })
}
</script>

<style lang="scss">
.generate-code {
  height: 100px;
  margin-top: 20%;
}
.agree-btn {
  color: #fff;
  border-color:#000;
  border-radius: 50rpx;
  width: 90%;
  height: 76rpx;
  font-size: 28rpx;
}
.content {
  background-color: #fffdb7;
  height: 100%;
  display: flex;
  flex-direction: column; /* 子元素垂直排列 */
  justify-content: center;
  align-items: center;
}
.item-content {
  background-color: #fff;
  width: 80%;
  height: 70%;
}
.item-content-title {
  margin-top: 7px;
}
.item-content-title-image {
  width: 200px;
  height: 200px;
}
.item-content-button {
  width: 80%;
  height: 10%;
  background-color: #fff;
  color: #bc7a00;
  text-align: center;
  margin-top: 20px;
  font-size: 16px;
}
.prize-detail {
  position: relative;
  width: 750rpx;
  height: calc(100vh - 124rpx);
  padding: 100rpx 0 0;
  background: #f7f7f7;
  box-sizing: border-box;
  overflow: hidden;
  &-title {
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 500;
    font-size: 32rpx;
    color: #333333;
    line-height: 44rpx;
    text-align: center;
  }
  &-qrcode {
    width: 400rpx;
    height: 400rpx;
    margin: 40rpx auto;
    background: #ffffff;
    border-radius: 32rpx;
    .qrcode-img {
      width: 400rpx;
      height: 400rpx;
    }
  }
  &-list {
  }
  &-item {
    width: 690rpx;
    margin: 0 auto 20rpx;
    background: #ffffff;
    border-radius: 32rpx;
    padding: 30rpx;
    box-sizing: border-box;
    &-title {
      margin: 0 0 10rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 32rpx;
      color: #333333;
      line-height: 44rpx;
    }
    &-address {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 22rpx;
      color: #999999;
      line-height: 32rpx;
    }
    &-type {
      margin: 0 0 10rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 28rpx;
      color: #333333;
      line-height: 40rpx;
    }
    &-time {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 22rpx;
      color: #999999;
      line-height: 32rpx;
    }
  }
}
</style>
