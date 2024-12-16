<template>
  <navigationBar :background="'transparent;'"></navigationBar>
  <view class="my">
    <view class="my-top">
      <image class="my-top-header" mode="widthFix" src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_help.png"></image>
      <view class="my-top-text">
        <view class="my-top-title">张三</view>
        <!-- <view class="my-top-tip">江汉篮球训练营</view> -->
      </view>
    </view>
    <view class="my-code" @click="openCodeClick">
      <image class="my-code-img" mode="widthFix" src="@/static/index/icon_qrcode.png"></image>
    </view>
    <view class="my-list">
      <view class="my-list-title">服务与帮助</view>
      <getPhone @PhoneFinsh="onListClick($event, item)" class="my-list-item" v-for="(item, index) in myList" :key="index">
          <view class="flex-center">
            <image class="my-list-item-icon" mode="widthFix" :src="item.iconName"></image>
            <view class="my-list-item-text">{{ item.text }}</view>
          </view>
          <image class="my-list-item-right" mode="widthFix" src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_more.png"></image>
      </getPhone>
    </view>
  </view>
  <tabber></tabber>
</template>
<script setup lang="ts">
import { useUserStore } from '@/stores'
import { getUserInfoAPI } from '@/api/user'
import { ref } from 'vue'
import { onLoad, onPageScroll, onShow } from '@dcloudio/uni-app'
const myList = ref([
  {
    text: '课程表',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_kc.png',
    path: '/pages/class-table/index',
  },
  {
    text: '学员管理',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_use.png',
    path: '/pages/merch/merch-in',
  },
  {
    text: '订单管理',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_order.png',
    path: '/pages/my/order/index',
  },
  {
    text: '我的报名记录',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_prize.png',
    path: '/pages/my/sign-record/index',
  },
  {
    text: '我的中奖记录',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_prize.png',
    path: '/pages/my/prize/index',
  },
  {
    text: '帮助与反馈',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_help.png',
    path: '/pages/my/help/index',
  },
])
const onListClick = (checkLogin: boolean, item: any) => {
  if (!checkLogin) return
  uni.navigateTo({ url: item.path })
}

const userStore = useUserStore()

const getUserInfo = async () => {
  const res = await getUserInfoAPI({ id: 'weizwz' })
  const { result } = res
  userStore.setUserInfo(result)
}

const openCodeClick = () => {
  uni.scanCode({
    success: function (res) {
      console.log('条码类型：' + res.scanType)
      console.log('条码内容：' + res.result)
    },
  })
}
onPageScroll((res) => {
  uni.$emit('onPageScroll', res.scrollTop)
})
</script>

<style lang="scss">
.my {
  position: relative;
  width: 750rpx;
  height: calc(100vh - 124rpx);
  background: #f7f7f7;
  box-sizing: border-box;
  overflow: hidden;
  &::after {
    content: '';
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 176rpx;
    background: linear-gradient(180deg, rgba(28, 162, 255, 0.6) 0%, rgba(247, 247, 247, 1) 100%);
  }
  &-top {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    height: 144rpx;
    padding-bottom: 10rpx;
    margin: 0 30rpx 0;
    &-header {
      width: 144rpx;
      height: 144rpx;
      border-radius: 50%;
    }
    &-text {
      margin-left: 30rpx;
    }
    &-title {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 600;
      font-size: 32rpx;
      color: #222222;
      line-height: 44rpx;
      text-align: left;
    }
    &-tip {
      margin-top: 16rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 24rpx;
      color: #999999;
      line-height: 34rpx;
    }
  }
  &-list {
    position: relative;
    z-index: 2;
    width: 690rpx;
    padding: 30rpx 30rpx 20rpx;
    margin: 30rpx 30rpx 0;
    box-sizing: border-box;
    background: #ffffff;
    border-radius: 32rpx;
    &-title {
      margin-bottom: 20rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 600;
      font-size: 30rpx;
      color: #222222;
      line-height: 42rpx;
    }
    &-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 80rpx;
      position: relative;
      &-icon {
        width: 36rpx;
        height: 36rpx;
      }
      &-text {
        margin: 20rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        color: #222222;
        line-height: 36rpx;
      }
      &-right {
        width: 24rpx;
        height: 24rpx;
        position: absolute;
        right: 30rpx;
        top: 34rpx;
      }
    }
  }
  &-code {
    position: absolute;
    right: 0;
    top: 22rpx;
    z-index: 5;
    &-img {
      width: 194rpx;
      height: 64rpx;
    }
  }
}
</style>
