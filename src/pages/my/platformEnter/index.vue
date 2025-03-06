<template>
  <view class="page">
    <!-- <navigationBar :background="'transparent'"   :title="'平台达人邀约入驻'">
      <template>
        <view class="backHome">
          <image class="back" src="@/assets/images/back.svg" mode="widthFix" v-if="canGoBack()" @click="backPage" />
          <image class="left_icon_home" mode="widthFix" src="@/assets/images/home_light.svg" @click="onHomeClick">
          </image>
        </view>
      </template>
    </navigationBar> -->
    <!-- <view class="topPie">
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
    </view> -->
    <image class="bg" src="https://oss.qieziyk.com/defaulted/expert/invitation.png" mode="widthFix" />
    <view class="toJoin" @click="join" v-if="joinFlag && showBtn">
      <view class="btn">立即入驻</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { expertJoinHandle } from '@/api/activity'
import { getUserInfoAPI } from '@/api/user'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
const joinFlag = ref(false)
const cityId = ref()
const channel = ref()
const showBtn = ref(true)
const canGoBack = () => {
  const pages = getCurrentPages()
  return pages.length > 1 // 如果页面栈长度大于1，说明可以返回上一级
}
const join = async () => {
  const params: any = {
    channel: channel.value,
  }
  // if (cityId.value) {
  //   params.cityId = cityId.value
  // }
  const res: any = await expertJoinHandle(params)
  if (res.code === 2000) {
    const gobackFlag = canGoBack()
    if (gobackFlag) {
      uni.navigateBack()
    } else {
      uni.switchTab({ url: '/pages/index/my' })
    }
    // if (cityId.value) {
    //   console.log('走这里')

    //   uni.showToast({
    //     title: res.data.state,
    //     icon: 'none',
    //     duration: 1000,
    //   })

    //   setTimeout(() => {
    //     uni.showModal({
    //       title: '提示',
    //       content: '返回个人中心?',
    //       showCancel: false,
    //       confirmText: '确定',
    //       success: (res) => {
    //         if (res.confirm) {
    //           uni.switchTab({ url: '/pages/index/my' })
    //         }
    //       },
    //     })
    //   }, 1000)
    // } else {
    //   console.log('走这里2')
    //   uni.showToast({
    //     title: res.data.state,
    //     icon: 'none',
    //     duration: 1000,
    //   })
    //   setTimeout(() => {
    //     uni.showModal({
    //       title: '提示',
    //       content: res.msg,
    //       showCancel: false,
    //       confirmText: '确定',
    //       success: (res) => {
    //         if (res.confirm) {
    //           backPage()
    //         }
    //       },
    //     })
    //   }, 1000)
    // }
  }
}

const onHomeClick = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}
onLoad(async (options: any) => {
  cityId.value = options.cityId
  channel.value = options.channel
  console.log(options, 'options')
  const { data }: any = await getUserInfoAPI()
  showBtn.value = !data.promoter

  if (cityId.value || channel.value) {
    joinFlag.value = true
  }
})
</script>

<style scoped lang="scss">
:deep(.title) {
  color: #fff !important;
  font-size: 34rpx !important;
  font-weight: lighter !important;
}

.bg {
  width: 100%;
}

.backHome {
  width: 100%;
  display: flex;
  width: 694rpx;
  margin: auto;
  align-items: center;
  gap: 20rpx;

  .back {
    width: 20rpx;
  }

  .left_icon_home {
    width: 30rpx;
  }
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
    position: fixed;
    bottom: 0;
    left: 0;
    background-color: #fff;
    width: 100%;
    height: 166rpx;
    z-index: 2;
    .btn {
      width: 650rpx;
      height: 82rpx;
      color: #130031;
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      top: 16rpx;
      border-radius: 40rpx;
      background: linear-gradient(180deg, rgb(255, 237, 61), rgb(253, 183, 69) 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgb(19, 0, 49);
      font-size: 36rpx;
      font-weight: 500;
      letter-spacing: 0px;
    }
  }
}
</style>
