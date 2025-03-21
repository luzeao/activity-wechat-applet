<template>
  <view class="mask" v-if="showSharePopup" @click="closePopup">
    <view class="wechat-share-popup" @click="closePopup">
      <image src="https://oss.qieziyk.com/project/customer-wechat-applet/share-popup/wechat-share-popup.png" />
    </view>
    <view class="top-mask" @click="closePopup">
      <view class="step-one">
        <image src="https://oss.qieziyk.com/project/customer-wechat-applet/share-popup/step-one.png" />
      </view>
      <view class="step-two" @click="closePopup">
        <image src="https://oss.qieziyk.com/project/customer-wechat-applet/share-popup/step-two.png" />
      </view>
      <view class="time-line" @click="closePopup">
        <image src="https://oss.qieziyk.com/project/customer-wechat-applet/share-popup/time-line-icon.png" />
      </view>
      <view class="cursor" @click="closePopup">
        <image src="https://oss.qieziyk.com/project/customer-wechat-applet/share-popup/cursour-icon.png" />
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const showSharePopup = ref(false)
const showPopup = () => {
  showSharePopup.value = true
}
const closePopup = () => {
  showSharePopup.value = false
}
defineExpose({
  showPopup,
  closePopup,
})
</script>

<style lang="scss" scoped>
.mask {
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.3);
  z-index: 11;
  .wechat-share-popup {
    width: 100%;
    height: 639.33rpx;
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 12;
    image {
      width: 100%;
      height: 100%;
    }
  }
  .top-mask {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 13;
    .step-one {
      position: absolute;
      top: 0;
      right: 80rpx;
      z-index: 14;
      image {
        width: 505rpx;
        height: 320rpx;
        display: block;
      }
    }
    .step-two {
      position: absolute;
      bottom: 480rpx;
      right: 120rpx;
      z-index: 14;
      image {
        width: 440rpx;
        height: 322rpx;
        display: block;
      }
    }
    .time-line {
      position: absolute;
      bottom: 328rpx;
      left: 130rpx;
      z-index: 14;
      image {
        width: 120rpx;
        height: 141rpx;
        display: block;
      }
    }
    .cursor {
      position: absolute;
      top: 0;
      right: 110rpx;
      z-index: 14;
      animation: cursor 1s infinite;
      @keyframes cursor {
        0% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(10px);
        }
        100% {
          transform: translateY(0);
        }
      }
      image {
        width: 45rpx;
        height: 45rpx;
      }
    }
  }
}
</style>
