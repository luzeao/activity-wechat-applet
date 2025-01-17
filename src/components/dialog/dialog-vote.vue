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
    <view class="dialog-vote" @touchmove="onTouchmove">
      <view class="dialog-vote-header">
        <view class="dialog-vote-header-left">获取更多票数</view>
        <view class="dialog-vote-header-center">投票</view>
        <view class="dialog-vote-header-right" @click="onClickClose">
          <image
            class="dialog-vote-header-close"
            mode="widthFix"
            src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/vote/icon_close.png"
          ></image
        ></view>
      </view>
      <view class="dialog-vote-main">
        <view class="dialog-vote-list">
          <view
            class="dialog-vote-list-item"
            :class="{ active: activeSelIndex === index }"
            v-for="(item, index) in voteList"
            :key="index"
            @click="activeSelIndex = index"
          >
            <view class="flex-center dialog-vote-list-item-title">
              <image
                class="prize-icon"
                mode="widthFix"
                src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/vote/money.png"
              ></image>
              {{ item.type === 'custom' ? '自定义' : item.num ? `${item.num}票` : '' }}
            </view>
            <view v-if="item.type !== 'custom'" class="flex-center dialog-vote-list-item-prize">
              {{ item.num ? `￥${item.prize}` : '' }}
            </view>
            <input
              v-else
              type="number"
              class="dialog-vote-list-item-input"
              v-model="customNum"
              placeholder="输入金额"
            />
          </view>
        </view>
        <view class="dialog-vote-btns"> <view class="dialog-vote-confirm" @click="onClick">支付</view></view>
      </view>
    </view>
  </uni-popup>
</template>

<script lang="ts" setup>
import { nextTick, ref, watch } from 'vue'
import { getVotingPackage } from '@/api/activity'
import { checkAndGetUserInfo } from '@/utils/user'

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
const emits = defineEmits(['update:visible', 'confirm'])
const tipsPopup = ref()
const remark = ref('')
const selData = ref({})
const activeSelIndex = ref(-1)
const voteList = ref([
  { type: 'num', num: 10, prize: 9.9 },
  { type: 'num', num: 100, prize: 99 },
  { type: 'custom', num: 0, prize: 0 },
])
const customNum = ref(0)

const onClickClose = async () => {
  console.log('onClickClose')
  const userInfo = await checkAndGetUserInfo()
  if (!userInfo) return
  setVisible()
}

const onClick = () => {
  if (activeSelIndex.value === -1) {
    uni.showToast({
      title: '请选择投票数量',
      icon: 'none',
    })
    return
  }
  // if (activeSelIndex.value === 2 && !customNum.value) {
  //   uni.showToast({
  //     title: '请输入金额',
  //     icon: 'none',
  //   })
  //   return
  // }
  console.log(selData.value, 'selDatavalue', activeSelIndex, customNum)
  emits('confirm', voteList.value[activeSelIndex.value])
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
    const packRes = (await getVotingPackage()) as any
    voteList.value = packRes.data?.items?.map((items: any) => {
      return { ...items, num: items.chanceFrequency, prize: items.packagePrice }
    })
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
.dialog-vote {
  max-height: calc(100vh - 60rpx);
  margin-top: -20rpx;
  // overflow-x: hidden;
  // overflow-y: auto;
  background: #ffffff;
  border-radius: 32rpx 32rpx 0rpx 0rpx;
  &-header {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 750rpx;
    height: 112rpx;
    background: #ffffff;
    box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.06);
    border-radius: 32rpx 32rpx 0rpx 0rpx;
    &-left {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #1ca2ff;
      line-height: 36rpx;
      padding: 38rpx;
      box-sizing: border-box;
    }
    &-center {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 36rpx;
      color: #2a332c;
      line-height: 40rpx;
    }
    &-right {
      padding: 36rpx 34rpx;
      box-sizing: border-box;
    }
    &-close {
      width: 42rpx;
      height: 42rpx;
    }
  }
  &-main {
    padding: 100rpx 0 60rpx;
    box-sizing: border-box;
  }
  &-list {
    display: flex;
    align-items: center;
    justify-content: center;
    &-item {
      width: 210rpx;
      height: 166rpx;
      background: #f7f7f7;
      padding: 40rpx 0 0 0;
      border-radius: 20rpx;
      margin-left: 30rpx;
      box-sizing: border-box;
      border: 2rpx solid #f7f7f7;
      &:first-child {
        margin-left: 0;
      }
      &-title {
        font-family: DINAlternate, DINAlternate;
        font-weight: bold;
        font-size: 36rpx;
        color: #333333;
        line-height: 42rpx;
        text-align: center;
      }
      &-prize {
        margin-top: 12rpx;
        font-family: DINAlternate, DINAlternate;
        font-weight: bold;
        font-size: 24rpx;
        color: #999999;
        line-height: 28rpx;
        text-align: center;
      }
      &-input {
        display: block;
        width: 170rpx;
        height: 50rpx;
        margin: 10rpx auto 0;
        background: #eeeeee;
        border-radius: 8rpx;
        border: 2rpx solid #dddddd;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 24rpx;
        color: #999999;
        line-height: 34rpx;
        text-align: center;
        padding: 0 30rpx;
        box-sizing: border-box;
      }
      .prize-icon {
        width: 28rpx;
        height: 28rpx;
        margin-right: 10rpx;
      }
      &.active {
        background: rgba(28, 162, 255, 0.15);
        border-radius: 20rpx;
        border-color: #1ca2ff;
      }
    }
  }

  &-confirm {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 690rpx;
    height: 100rpx;
    margin: 100rpx auto 0;
    background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
    border-radius: 50rpx;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 500;
    font-size: 32rpx;
    color: #ffffff;
    line-height: 44rpx;
  }
}
</style>
