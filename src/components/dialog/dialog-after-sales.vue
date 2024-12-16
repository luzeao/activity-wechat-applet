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
    <view class="dialog-after" @touchmove="onTouchmove">
      <view class="dialog-after-main">
        <view class="dialog-after-title">售后</view>
        <textarea
          v-model="remark"
          class="dialog-after-textarea"
          placeholder-style="color:#CCCCCC;"
          placeholder="在此填写您需要反馈的问题"
        />
        <view class="dialog-after-btns" @click="onClickClose">
          <view class="dialog-after-close" @click="onClickClose">取消</view>
          <view class="dialog-after-confirm" @click="onClick">提交</view></view
        >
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
const remark = ref('')
const onClickClose = () => {
  setVisible()
}

const onClick = () => {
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
    tipsPopup.value?.open('center')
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
.dialog-after {
  max-height: calc(100vh - 60rpx);
  margin-top: -20rpx;
  // overflow-x: hidden;
  // overflow-y: auto;
  background: #ffffff;
  border-radius: 32rpx;

  &-close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240rpx;
    height: 80rpx;
    background: #ffffff;
    border-radius: 40rpx;
    border: 2rpx solid #999999;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 600;
    font-size: 32rpx;
    color: #666666;
    line-height: 44rpx;
  }
  &-btns {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-bottom: 102rpx;
    > view + view {
      margin-left: 40rpx;
    }
  }
  &-confirm {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240rpx;
    height: 80rpx;
    background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
    border-radius: 40rpx;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 600;
    font-size: 32rpx;
    color: #ffffff;
    line-height: 44rpx;
  }
  &-main {
    width: 600rpx;
    padding: 40rpx 40rpx 0;
  }

  &-title {
    font-size: 37rpx;
    font-weight: 700;
    color: #191919;
    line-height: 40rpx;
    text-align: center;
  }

  &-textarea {
    margin: 40rpx auto 60rpx;
    height: 400rpx;
    background: #f7f7f7;
    border-radius: 20rpx;
    padding: 30rpx;
    box-sizing: border-box;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 400;
    font-size: 28rpx;
    color: #333333;
    line-height: 40rpx;
  }
}
</style>
