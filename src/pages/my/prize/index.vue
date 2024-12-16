<template>
  <navigationBar :background="'#ffffff'" :title="'我的中奖记录'"></navigationBar>
  <view class="prize">
    <view class="prize-list"></view>
    <view class="prize-list-item" v-for="(item, index) in prizeList" :key="index" @click="prizeItemClick(item)">
      <view class="prize-list-item-top flex-between">
        <view class="prize-list-item-name">{{ item.prizeName }}</view>
        <view class="prize-list-item-location">{{ item.agencyName }}</view>
      </view>
      <view class="prize-list-item-bottom flex-between">
        <view class="prize-list-item-time">{{ item.raffleTime }}</view>
        <view class="prize-list-item-type">{{ item.verified ? '已核销' : item.prizeExpireDate }}</view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { onLoad } from '@dcloudio/uni-app';
import { ref } from 'vue';
import { getRaffleRecords } from '@/api/my';

const prizeList = ref([
  {
    prizeName: '99现金红包',
    location: '淮北江汉体育邀请奖励',
    createTime: '2024-04-14 10:12:22',
    prizeType: '已发放微信零钱',
  },
  {
    prizeName: '99现金红包',
    location: '淮北江汉体育邀请奖励',
    createTime: '2024-04-14 10:12:22',
    prizeType: '已发放微信零钱',
  },
  {
    prizeName: '99现金红包',
    location: '淮北江汉体育邀请奖励',
    createTime: '2024-04-14 10:12:22',
    prizeType: '已发放微信零钱',
  },
])

onLoad(() => {
	init()
});

// 初始化
const init = async () => {
	const recordsRes = await getRaffleRecords() as any;
	prizeList.value = recordsRes.data?.items || [];
}

const prizeItemClick = (item: any) => {
  uni.navigateTo({ url: `/pages/my/prize-detail/index?recordId=${item.recordId}` })
}
</script>

<style lang="scss">
.prize {
  &-list {
    &-item {
      width: 690rpx;
      padding: 30rpx 0 44rpx;
      margin: 0 auto;
      border-bottom: 2rpx solid rgba(0, 0, 0, 0.06);
      &:first-child {
        border-bottom: none;
      }
      &-top {
        margin-bottom: 10rpx;
      }
      &-name {
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 30rpx;
        color: #333333;
        line-height: 42rpx;
      }
      &-location {
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        color: #333333;
        line-height: 36rpx;
      }
      &-bottom {
      }
      &-time {
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        color: #999999;
        line-height: 36rpx;
      }
      &-type {
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        color: #1ca2ff;
        line-height: 36rpx;
      }
    }
  }
}
</style>
