<template>
  <uni-popup
    name="tipsPopup"
    class="dialog-box"
    ref="tipsPopup"
    @change="popupChange"
    :is-mask-click="true"
    :safe-area="false"
    mask-background-color="rgba(0,0,0,0.8)"
  >
    <view class="dialog-agreement" @touchmove="onTouchmove">
      <view class="dialog-agreement-main">
        <view class="dialog-agreement-close" @click="onClickClose"></view>
        <view class="dialog-agreement-title">隐私政策</view>
        <view class="dialog-agreement-h2"> 发布日期：2023-02-23<br />生效日期：2023-02-23 </view>
        <scroll-view scroll-y class="dialog-agreement-scroll"> </scroll-view>
      </view>
    </view>
  </uni-popup>
</template>

<script lang="ts" setup>
import { nextTick, ref, watch } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  tipType: {
    type: String,
    default: 'tips',
  },
  typeData: {
    type: [Object, String],
    default: () => ({}),
  },
})
const emits = defineEmits(['update:visible'])
const tipsPopup = ref()
const onClickClose = () => {
  setVisible()
}

const popupChange = (e: any) => {
  if (!e.show) {
    emits('update:visible', false)
  }
}
const setVisible = async (show = false) => {
  await nextTick()
  if (show) {
    tipsPopup.value?.open('bottom')
  } else {
    tipsPopup.value?.close()
  }
  emits('update:visible', show)
}
const onTouchmove = (e: Event) => {
  e.stopPropagation()
  e.preventDefault()
}
watch(
  () => props.visible,
  (val) => {
    setVisible(val)
  },
  {
    immediate: true,
  },
)
</script>

<style lang="scss" scoped>
.dialog-agreement {
  max-height: calc(100vh - 60rpx);
  margin-top: -20rpx;
  // overflow-x: hidden;
  // overflow-y: auto;
  background: #ffffff;

  &-close {
    width: 40rpx;
    height: 40rpx;
    // background: url('@/assets/img/index/close.png') no-repeat;
    // background-size: 100% 100%;
    position: absolute;
    top: 24rpx;
    right: 24rpx;
  }

  &-main {
    width: 100%;
    height: 1042rpx;
    padding: 64rpx 0 0;
    overflow: auto;
  }

  &-title {
    font-size: 37rpx;
    font-weight: 700;
    color: #191919;
    line-height: 40rpx;
    text-align: center;
  }

  &-h2 {
    margin-top: 58rpx;
    padding: 0 40rpx;
    font-size: 27rpx;
    color: #191919;
    line-height: 46rpx;
  }

  &-scroll {
    height: 760rpx;
    padding: 0 40rpx;
  }

  &-h3 {
    color: #191919;
    font-size: 27rpx;
    line-height: 46rpx;
    font-weight: 700;
    margin-top: 48rpx;
    margin-bottom: 18rpx;
  }

  &-p {
    color: #7d7d7d;
    font-weight: 500;
    margin-bottom: 32rpx;
    font-size: 27rpx;
    line-height: 46rpx;
  }
}
</style>
