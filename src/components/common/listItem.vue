<template>
  <view class="list-item" v-if="item" @click="openClick(item)">
    <image
      v-if="item.coverUrl || item.coverPictureUrl || item.waresCoverPicture"
      class="list-item-img"
      :src="item.coverUrl || item.coverPictureUrl || item.waresCoverPicture"
    ></image>
    <view class="list-item-right">
      <view class="list-item-title">{{ item.activityName || item.waresName }}</view>
      <view class="list-item-tip" v-if="item.activityTags">
        <view
          class="list-item-tips"
          v-for="(tagItem, index) in item.activityTags"
          :key="index"
          :class="{ red: false, blue: true }"
          >{{ tagItem }}</view
        >
        <!-- <view class="list-item-tips" :class="{ red: true, blue: false }">阶梯拼团</view> -->
      </view>
      <view class="list-item-position">{{ item.address }}</view>
      <view v-if="type === 'my' && false" class="list-item-group">
        <view class="list-item-group-line">
          <view
            class="line"
            :style="`width: ${(item.soldQuantity / (item.soldQuantity + item.remainingQuota)) * 100}%;`"
          ></view>
        </view>
        <view class="list-item-group-name"
          >{{ item.soldQuantity + item.remainingQuota }}人团/当前{{ item.soldQuantity }}人</view
        >
      </view>
      <view class="list-item-num">
        <view class="list-item-price">
          <template v-if="item.price">
            <text class="unit">￥</text>{{ item.priceAmount
            }}<text class="float">{{ item.priceFlot }}</text>
          </template>
          <text v-show="item.remainingQuota" class="num">仅剩{{ item.remainingQuota }}件</text></view
        >
        <view v-if="type !== 'my'" class="list-item-time"
          >活动时间：{{ item.startTime?.split(' ')?.[0] || '' }}到{{ item.endTime?.split(' ')?.[0] || '' }}</view
        >
      </view>
      <getPhone class="list-item-btn open-btn" v-if="type === 'other' && true">
        <!-- <view class="list-item-btn open-btn">开团</view> -->
        开团
      </getPhone>
      <view @click="goOrderDetail(item)" v-if="type === 'my'" class="list-item-btn price-btn">
        <view class="price-time">剩余支付时间：{{ item.time.minutes }}:{{ item.time.seconds }}</view>
        去支付</view
      >
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useTabberStore } from '@/stores'

const tabberStore = useTabberStore()
const props = defineProps(['item', 'type'])

const height = ref(-1)

const goOrderDetail = (record: any) => {
	uni.navigateTo({
		url:`/pages/my/order/detail?orderId=${record?.orderId}`
	})
}
const openClick = (item: Record<string, any>) => {
	switch (item.activityTypeCode){
		case 1:
		case 2:
			uni.navigateTo({
			  url: `/pages/index/detail?id=${item.activityId}&activeType=${item.activityTypeCode}`,
			})
			break;
		case 3:
			uni.navigateTo({
			  url: `/pages/price/price-detail?id=${item.activityId}&activeType=${item.activityTypeCode}`,
			})
			break;
		case 4:
			uni.navigateTo({
			  url: `/pages/vote/vote-details?id=${item.activityId}&activeType=${item.activityTypeCode}`,
			})
			break
		default:
			break;
	}
  
}
onMounted(() => {
  const info = uni.getSystemInfoSync()
  const scale = 750 / info.windowWidth
  height.value = 156 / scale
})
defineExpose()
</script>
<!-- <style lang="scss" scoped> -->
<style lang="scss">
.list-item {
  display: flex;
  justify-content: center;
  padding: 0 30rpx;
  margin-bottom: 30rpx;
  + .list-item {
    margin-top: 30rpx;
  }
  &-img {
    width: 200rpx;
    height: 220rpx;
    border-radius: 32rpx;
  }
  &-right {
    position: relative;
    flex: 1;
    min-height: 220rpx;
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
      + .list-item-tips {
        margin-left: 10rpx;
      }
    }
  }
  &-position {
    margin-top: 10rpx;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 400;
    font-size: 22rpx;
    color: #999999;
    line-height: 32rpx;
  }
  &-btn {
    position: absolute;
    right: 0;
    top: 146rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 500;
    font-size: 28rpx;
    color: #ffffff;
    line-height: 40rpx;
    &.open-btn {
      width: 96rpx;
      height: 56rpx;
      background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
      border-radius: 32rpx;
    }
    &.price-btn {
      width: 176rpx;
      height: 64rpx;
      background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
      border-radius: 32rpx;
      .price-time {
        position: absolute;
        bottom: 100rpx;
        right: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 254rpx;
        height: 48rpx;
        background: #ffffff;
        border: 2rpx solid #f8464f;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 24rpx;
        color: #f8464f;
        line-height: 34rpx;
        border-radius: 8rpx;
      }
	  .price-time::before{
			content: '';
			position: absolute;
			top: 24px;
			left: 75px;
			width: 0;
			height: 0;
			border-left: 8px solid transparent;
			border-right: 8px solid transparent;
			border-top: 8px solid #f8464f;
	  }
	  .price-time::after{
			content: '';
			position: absolute;
			top: 23px;
			left: 75px;
			width: 0;
			height: 0;
			border-left: 8px solid transparent;
			border-right: 8px solid transparent;
			border-top: 8px solid white;
	  }
    }
    &.payment-btn {
      width: 176rpx;
      height: 64rpx;
      background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
      border-radius: 32rpx;
    }
  }
  &-price {
    margin-top: 6rpx;
    display: flex;
    align-items: flex-end;
    font-family: DINAlternate, DINAlternate;
    font-weight: bold;
    font-size: 48rpx;
    color: #f8464f;
    line-height: 56rpx;
    .unit {
      margin-right: 4rpx;
      font-family: DINAlternate, DINAlternate;
      font-weight: bold;
      font-size: 32rpx;
      color: #f8464f;
      line-height: 46rpx;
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
  &-time {
    // width: 460rpx;
    display: flex;
    align-items: center;
    margin-top: 20rpx;
    height: 36rpx;
    background: rgba(254, 213, 0, 0.25);
    border-radius: 16rpx;
    padding: 0 20rpx;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 400;
    font-size: 22rpx;
    color: #666666;
    line-height: 26rpx;
  }
  &-group {
    display: flex;
    align-items: center;
    margin-top: 30rpx;
    &-line {
      width: 100rpx;
      height: 20rpx;
      background: #eeeeee;
      border-radius: 10rpx;
      .line {
        width: 0;
        height: 20rpx;
        background: #fed500;
        border-radius: 10rpx;
      }
    }
    &-name {
      margin-left: 20rpx;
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
