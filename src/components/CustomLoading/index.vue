<template>
  <view
    class="loading-container"
    v-if="loading"
    @tap.stop.prevent="handlerPerventBubbling"
    @click.stop.prevent="handlerPerventBubbling"
    @touchmove.stop.prevent="handlerPerventBubbling"
    @touchstart.stop.prevent="handlerPerventBubbling"
    @touchend.stop.prevent="handlerPerventBubbling"
    @longpress.stop.prevent="handlerPerventBubbling"
    @scroll.stop.prevent="handlerPerventBubbling"
  >
    <view class="loading-wrapper">
      <image
        class="loading-icon"
        src="https://oss.qieziyk.com/project/customer-wechat-applet/default/loading.gif"
        mode="scaleToFill"
      />
      <view class="loading-tips">{{ loadingText }}</view>
    </view>
  </view>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import { onShow } from '@dcloudio/uni-app'
const props = withDefaults(
  defineProps<{
    loading: boolean
    loadingText?: string
  }>(),
  {
    loading: false,
    loadingText: '加载中...',
  },
)
watch(
  props,
  (value) => {
    if (value.loading) {
      uni.hideTabBar()
    } else {
      uni.showTabBar()
    }
  },
  {
    deep: true,
    immediate: true,
  },
)
const handlerPerventBubbling = (e) => {
  // 阻止事件冒泡
}
</script>

<style lang="scss" scoped>
.loading-container {
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  width: 100vw;
  height: 100vh;
  background: rgba($color: #000000, $alpha: 0.1);
  z-index: 999;
}
.loading-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: auto;
  background: rgba($color: #000000, $alpha: 0.8);
  border-radius: 12 * 2rpx;
  width: 120 * 2rpx;
  height: 120 * 2rpx;

  .loading-icon {
    width: 64 * 2rpx;
    height: 64 * 2rpx;
  }

  .loading-tips {
    font-size: 28rpx;
    color: #ffffff;
  }
}
</style>
