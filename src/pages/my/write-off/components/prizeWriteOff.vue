<template>
  <view class="write-conitanier">
    <view class="top">
      <view class="write-info">
        <view class="info-image">
          <image :src="writeInfo.imageUrl" />
        </view>
        <view class="info-data">
          <view class="info-title">{{ writeInfo.title }}</view>
        </view>
      </view>
      <view class="create-time">中奖时间: {{ writeInfo.createTime }}</view>
      <view class="scan-info">
        <view class="scan-title">
          请把核销码
          <span class="active-text">提供给商家</span>
          或点击
          <span class="active-text">立即核销</span>
        </view>
        <!-- 二维码展示 -->
        <uv-qrcode ref="qrcode" size="380rpx" :value="writeInfo.writeCode"></uv-qrcode>
        <view class="scan-code-text" @click="copy">
          核销码: {{ writeInfo.writeCode }}
          <image src="@/assets/activity/icons/copy-icon.png" />
        </view>
      </view>
      <view class="scan-btn" :class="{ active: writeInfo.statusCode === 1 }" @click="writeOff"> 立即核销 </view>
    </view>
    <view class="bottom">
      <view class="content">
        <view class="label">活动名称：</view>
        <view class="activity-name">{{ writeInfo.title }}</view>
      </view>
      <view class="content">
        <view class="label">核销时间：</view>
        <view class="value">{{ writeInfo.writeTime }}</view>
      </view>
      <view class="content">
        <view class="label">核销人：</view>
        <view class="value">{{ writeInfo.writeName }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const writeInfo = ref({
  id: '1234567890',
  title: '小篮球大梦想：青少年篮，小篮球大梦想：青少年篮,小篮球大梦想：青少年篮',
  price: 100.89,
  createTime: '2025-01-01 12:00:00',
  num: 1,
  imageUrl: 'http://gips3.baidu.com/it/u=4261102772,1669669862&fm=3028&app=3028&f=JPEG&fmt=auto?w=1280&h=720',
  statusCode: 1,
  statusDesc: '未核销',
  writeCode: '980988786128937',
  writeTime: '2025-01-01 12:00:00',
  writeName: '张三',
  orderStatus: 1,
  orderStatusDesc: '已完成',
})

const emit = defineEmits(['writeOff'])

/**
 * 核销
 */
const writeOff = () => {
  emit('writeOff', { type: 'prize', writeInfo: writeInfo.value })
}

/**
 * 复制
 */
const copy = () => {
  uni.setClipboardData({
    data: writeInfo.value.writeCode,
  })
}
</script>

<style lang="scss" scoped>
.write-conitanier {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  .top {
    width: 100%;
    height: 1107rpx;
    background-color: #fff;
    border-radius: 20rpx;
    padding: 30rpx;
  }
  .bottom {
    width: 100%;
    min-height: 235rpx;
    background-color: #fff;
    margin-top: 20rpx;
    border-radius: 24rpx;
    padding: 30rpx 20rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    .content {
      display: flex;
      align-items: flex-start;
      font-size: 32rpx;
      .label {
        color: #999999;
        flex-shrink: 0;
      }
      .value {
        color: #0d0919;
        flex-shrink: 1;
      }
      .activity-name {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    }
  }
}
.write-info {
  display: flex;
  align-items: center;
  .info-image {
    flex-shrink: 0;
    width: 194rpx;
    height: 150rpx;
    border-radius: 10rpx;
    overflow: hidden;
    image {
      width: 100%;
      height: 100%;
    }
  }
  .info-data {
    height: 150rpx;
    margin-left: 6rpx;
    display: flex;
    flex-direction: column;
    .info-title {
      font-weight: 800;
      font-size: 32rpx;
      color: #0d0919;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }
}
.create-time {
  font-weight: normal;
  font-size: 32rpx;
  color: #666666;
  line-height: 45rpx;
  padding-bottom: 30rpx;
  border-bottom: 1px solid #eaeaea;
  margin: 30rpx auto;
}
.scan-info {
  width: 100%;
  height: 650rpx;
  background: rgba(128, 65, 230, 0.05);
  border-radius: 8rpx;
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  .scan-title {
    font-size: 32rpx;
    line-height: 45rpx;
    color: #0d0919;
    margin-bottom: 50rpx;
    .active-text {
      color: #8041e6;
    }
  }

  .scan-code-text {
    display: flex;
    align-items: center;
    font-weight: 800;
    font-size: 36rpx;
    color: #0d0919;
    margin-top: 45rpx;
    image {
      width: 48rpx;
      height: 48rpx;
      margin-left: 16rpx;
    }
  }
}
.scan-btn {
  width: 100%;
  height: 80rpx;
  background: #8041e6;
  border-radius: 40rpx 40rpx 40rpx 40rpx;
  font-size: 32rpx;
  color: #ffffff;
  line-height: 45rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 48rpx;
}
</style>
