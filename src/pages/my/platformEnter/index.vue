<template>
  <view class="page">
    <navigationBar :background="'transparent'" :title="'平台达人邀约入驻'"></navigationBar>
    <view class="topPie">
      <image class="pies" src="@/assets/images/pies.svg" mode="widthFix"></image>
    </view>

    <view class="noticeCard">
      <image src="@/pages/my/static/images/expertInviteCard.png" class="img" mode="widthFix"></image>
    </view>
    <view class="welfare">
      <image class="welfareTitle" src="@/pages/my/static/images/expertEnterWelfare.png" mode="widthFix"></image>
      <view class="welfareCard">
        <image src="@/pages/my/static/images/expertEnterWelfareCardBg.png" class="bg" mode="center"></image>
        <view class="item">
          <view class="sTitle">流量扶持：</view>
          <view class="sText">“专属流量推荐”“首页曝光机会”。</view>
        </view>
        <view class="item">
          <view class="sTitle">变现支持：</view>
          <view class="sText">“广告分成”“电商带货”“付费内容”。</view>
        </view>
        <view class="item">
          <view class="sTitle">专属服务：</view>
          <view class="sText">“一对一运营指导”“专属活动邀请”。</view>
        </view>
      </view>
    </view>

    <view class="toJoin" @click="join">
      <image class="bg" src="@/assets/images/expertEnterWelfareBtnBg.png" mode="center"></image>
      立即入驻
    </view>
  </view>
</template>

<script setup lang="ts">
import { apiHomeCityPoint } from '@/api/activity'
import { expertJoinHandle } from '@/api/activity'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'

const cityId = ref(0)

const join = async () => {
  const res = await expertJoinHandle({
    cityId: cityId.value,
  })
  if (res.code === 2000) {
    console.log(res)
    uni.switchTab({ url: '/pages/index/index' })
  }
}
const getCity = async () => {
  const location = {
    lat: 0,
    lng: 0,
  }
  uni.getLocation({
    type: 'wgs84',
    success: (res) => {
      location.lat = res.latitude
      location.lng = res.longitude
    },
  })

  const res: any = await apiHomeCityPoint({
    ...location,
  })
  if (res.code === 2000) {
    cityId.value = res.data.cityId
  }
}

onLoad(() => {
  getCity()
})
</script>

<style scoped lang="scss">
:deep(.title) {
  color: #fff !important;
  font-size: 34rpx !important;
  font-weight: lighter !important;
}

.page {
  min-height: 100vh;
  background-image: linear-gradient(to top, #1a0ca6, #11077a, #2a0d7a);

  .topPie {
    position: fixed;
    top: -94rpx;
    left: 0;
    width: 100%;

    .pies {
      position: absolute;
      right: 50%;
      transform: translate(50%, -200px);
      top: 0;
      width: 1638rpx;
      z-index: 9;
    }
  }

  .noticeCard {
    border-top: 1rpx solid rgba($color: #fff, $alpha: 0.1);
    width: 694rpx;
    margin: auto;
    position: relative;
    z-index: 2;

    .img {
      width: 100%;
    }
  }

  .welfare {
    width: 694rpx;
    margin: auto;
    padding-top: 40rpx;
    display: flex;
    flex-direction: column;
    gap: 36rpx;

    .welfareTitle {
      width: 256rpx;
      margin: auto;
    }

    .welfareCard {
      width: 100%;
      border-radius: 24rpx;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      padding: 32rpx 12rpx 32rpx;
      box-sizing: border-box;
      justify-content: space-between;
      position: relative;
      z-index: 2;
      gap: 20rpx;

      .bg {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
      }

      .item {
        width: 100%;
        height: 84rpx;
        background-color: #5b2cdc;
        border-radius: 10rpx;
        display: flex;
        align-items: center;
        padding: 20rpx;
        box-sizing: border-box;

        .sTitle {
          font-size: 32rpx;
          font-family: PingFang SC;
          color: #fff;
          line-height: 1;
        }

        .sText {
          font-family: PingFang SC;
          font-size: 28rpx;
          color: #fff;
          font-weight: lighter;
          line-height: 1;
        }
      }
    }
  }

  .toJoin {
    margin: auto;
    margin-top: 406rpx;
    // background: linear-gradient(to bottom, #fff08b #ef7da0);
    width: 648rpx;
    height: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 40rpx;
    font-family: PingFang SC;
    font-size: 36rpx;
    color: #fff;
    position: relative;
    overflow: hidden;
    z-index: 2;

    .bg {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
      z-index: -1;
    }

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
