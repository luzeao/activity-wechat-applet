<template>
  <BlindBox
    v-if="activityModule.prizeModule === 'BlindBox'"
    :activityId="activityModule.activityId"
    v-model:clickFlag="clickFlag"
    @handlerPrize="handlerPrize"
  />
  <CapsuleToys
    v-if="activityModule.prizeModule === 'CapsuleToys'"
    :activityId="activityModule.activityId"
    v-model:clickFlag="clickFlag"
    @handlerPrize="handlerPrize"
  />
  <GoldenEggs
    v-if="activityModule.prizeModule === 'GoldenEggs'"
    v-model:clickFlag="clickFlag"
    :activityId="activityModule.activityId"
    @handlerPrize="handlerPrize"
  />
  <PlayGame
    v-if="activityModule.prizeModule === 'PlayGame'"
    v-model:clickFlag="clickFlag"
    :activityId="activityModule.activityId"
    @handlerPrize="handlerPrize"
  />
  <RotaryTable
    v-if="activityModule.prizeModule === 'RotaryTable'"
    v-model:clickFlag="clickFlag"
    :activityId="activityModule.activityId"
    @handlerPrize="handlerPrize"
  />
  <TurnCard
    v-if="activityModule.prizeModule === 'TurnCard'"
    v-model:clickFlag="clickFlag"
    :activityId="activityModule.activityId"
    @handlerPrize="handlerPrize"
  />
  <uni-popup ref="popup" type="bottom" :safe-area="false">
    <view class="popup-container">
      <view class="popup-title">
        我的奖品
        <image src="@/assets/icons/close-icon.png" @click="popup.close()" />
      </view>
      <!-- <view class="my-prize-list">
        <view class="prize-item">
          <view class="prize-item-image">
            <image src="@/assets/icons/prize-icon.png" />
          </view>
          <view class="prize-item-name"> </view>
        </view>
      </view> -->
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { provide, ref } from 'vue'
import BlindBox from './blind-box.vue'
import CapsuleToys from './capsule-toys.vue'
import GoldenEggs from './golden-eggs.vue'
import PlayGame from './play-game.vue'
import RotaryTable from './rotary-table.vue'
import TurnCard from './turn-card.vue'

defineProps<{
  activityModule: any
}>()
// 我的奖品弹窗
const popup = ref<any>()
// 是否点击抽奖了
const clickFlag = ref(false)
// 我的奖品列表
const winningList = ref([
  {
    name: '奖品1',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    endDate: '2024年10月10日过期',
    discard: false,
  },
  {
    name: '奖品2',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    endDate: '2024年10月10日过期',
    discard: true,
  },
])

/**
 * 抽奖
 * @param flag 是否显示loading
 */
const handlerPrize = (flag = true) => {
  if (flag) {
    uni.showLoading({ title: '抽奖中...', mask: true })
  }

  // 模拟调接口
  setTimeout(() => {
    clickFlag.value = false
    uni.hideLoading()
    uni.showModal({
      title: '',
      content: '中奖啦！！！！！！！',
      showCancel: false,
    })
  }, 500)
}
/**
 * 展示我的奖品弹窗
 * @param params
 */
const showMyPrizePopup = (params: any) => {
  console.log('展示我的奖品弹窗', params)
  // TODO: 获取我的奖品
  popup.value?.open()
}

provide('showMyPrizePopup', showMyPrizePopup)
</script>

<style lang="scss" scoped>
.popup-container {
  width: 750rpx;
  height: 1140rpx;
  background: linear-gradient(180deg, #8041e6 0%, #f8f7fa 100%);
  border-radius: 32rpx 32rpx 0rpx 0rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .popup-title {
    width: 100%;
    height: 110rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 20rpx;
    font-weight: 600;
    font-size: 36rpx;
    color: #fff;
    image {
      width: 50rpx;
      height: 50rpx;
    }
  }
}
</style>
