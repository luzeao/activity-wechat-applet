<template>
  <BlindBox
    v-if="activityModule.lotteryModuleId === '1940955763443863553'"
    :prizeData="prizeData"
    v-model:clickFlag="clickFlag"
    @handlerPrize="handlerPrize"
  />
  <CapsuleToys
    v-if="activityModule.lotteryModuleId === '1'"
    :prizeData="prizeData"
    v-model:clickFlag="clickFlag"
    @handlerPrize="handlerPrize"
  />
  <GoldenEggs
    v-if="activityModule.lotteryModuleId === '1934421690349096961'"
    v-model:clickFlag="clickFlag"
    :prizeData="prizeData"
    @handlerPrize="handlerPrize"
  />
  <PlayGame
    v-if="activityModule.lotteryModuleId === '1935258882273284098'"
    v-model:clickFlag="clickFlag"
    :prizeData="prizeData"
    @handlerPrize="handlerPrize"
  />
  <RotaryTable
    v-if="activityModule.lotteryModuleId === '1'"
    v-model:clickFlag="clickFlag"
    :prizeData="prizeData"
    @handlerPrize="handlerPrize"
  />
  <TurnCard
    v-if="activityModule.lotteryModuleId === '1940956024652533762'"
    v-model:clickFlag="clickFlag"
    :prizeData="prizeData"
    @handlerPrize="handlerPrize"
  />
  <uni-popup ref="winningPopup" type="dialog">
    <view class="winning-popup-container">
      <image
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/my-winning/winning-popup-bg.png"
        class="winning-popup-bg"
      />
      <image
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-white.png"
        class="winning-popup-close-icon"
        @click="winningPopup.close()"
      />
      <view class="winning-popup-content">
        <view class="winning-popup-title">{{ winningPrize.prizeName }}</view>
        <image class="winning-popup-image" :src="winningPrize.prizePictureUrl" />

        <view class="winning-popup-button-text" @click="winningPopup.close()">开心收下</view>
      </view>
    </view>
  </uni-popup>
  <uni-popup ref="popup" type="bottom" :safe-area="false">
    <view class="popup-container">
      <image
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/my-winning/my-winning.png"
        class="my-winning-icon"
      />
      <view class="popup-title">
        我的奖品
        <image
          src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon-white.png"
          @click="popup.close()"
        />
      </view>
      <view class="my-prize-list" v-if="isNotEmpty(winningList)">
        <view
          class="prize-item"
          :class="{ 'prize-item-discard': item.discard }"
          v-for="(item, index) in winningList"
          :key="index"
        >
          <image :src="item.prizePictureUrl" class="prize-image" />
          <view class="prize-item-info">
            <view class="prize-name">{{ item.prizeName }} </view>
            <view class="prize-status-time">{{ prizeStatusTime(item) }}</view>
          </view>
          <view class="prize-item-status">
            <image
              src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/my-winning/discard.png"
              v-if="item.discard"
            />
            <image
              src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/my-winning/verification.png"
              v-if="item.verified && !item.discard"
            />
          </view>
        </view>
      </view>
      <view v-else class="no-prize-container">
        <image :src="localImageUrl('my/group-active-empty.png')" style="width: 156rpx; height: 132rpx" />
        <view class="no-prize">暂无奖品</view>
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { computed, provide, reactive, ref, watch } from 'vue'
import BlindBox from './blind-box.vue'
import CapsuleToys from './capsule-toys.vue'
import GoldenEggs from './golden-eggs.vue'
import PlayGame from './play-game.vue'
import RotaryTable from './rotary-table.vue'
import TurnCard from './turn-card.vue'
import {
  activityCustomerLotteryInvolvedAPI,
  getActivityCustomerLotteryChanceAPI,
  getActivityCustomerLotteryRecordAPI,
  getActivityLotteryPrizeRecordAPI,
  getActivityLotteryWinningsRecordAPI,
  getActivityLotteryRuleAPI,
} from '@/https/activity'
import { ActivityCustomerLotteryRecordVo } from '@/https/activity/index.d'
import { isNotEmpty, localImageUrl } from '@/utils/common'

const props = defineProps<{
  activityModule: any
}>()
// 我的奖品弹窗
const popup = ref<any>()
// 中奖弹窗
const winningPopup = ref<any>()
// 是否点击抽奖了
const clickFlag = ref(false)
// 我的奖品列表
const winningList = ref<ActivityCustomerLotteryRecordVo[]>([])
// 奖品数据
const prizeData = reactive<any>({
  chanceQuantityId: '',
  winningList: [],
  prizeList: [],
  ruleList: [],
})
// 中奖奖品
const winningPrize = ref<ActivityCustomerLotteryRecordVo>({} as ActivityCustomerLotteryRecordVo)

/**
 * 奖品状态时间
 * @param item
 * @returns
 */
const prizeStatusTime = computed(() => {
  return (item: any) => {
    if (!item.discard && !item.verified) {
      return '中奖时间:' + item.winningTime
    }
    if (item.discard) {
      return '废弃时间:' + item.abandonmentTime
    }
    if (item.verified && !item.discard) {
      return '核销时间:' + item.verificationTime
    }
  }
})

/**
 * 抽奖
 * @param flag 是否显示loading
 */
const handlerPrize = (flag = true) => {
  if (flag) {
    uni.showLoading({ title: '抽奖中...', mask: true })
  }
  activityCustomerLotteryInvolved()
}

/**
 * 抽奖
 */
const activityCustomerLotteryInvolved = async () => {
  const { successful, winning, prizeId, prizeName, prizePictureUrl, noWinningPrompt } =
    await activityCustomerLotteryInvolvedAPI(props.activityModule.activityId)
  winningPopup.value?.open()
  if (successful) {
    if (winning) {
      winningPopup.value?.open()
      winningPrize.value = {
        prizeId,
        prizeName,
        prizePictureUrl,
      }
      getActivityLotteryChance()
      getActivityLotteryWinningsRecord()
    } else {
      uni.showToast({
        title: noWinningPrompt,
        icon: 'none',
      })
    }
  }
  clickFlag.value = false
  uni.hideLoading()
}

/**
 * 展示我的奖品弹窗
 * @param params
 */
const showMyPrizePopup = (params: any) => {
  getActivityCustomerPrizeRecord()
  popup.value?.open()
}

provide('showMyPrizePopup', showMyPrizePopup)

/**
 * 获取客户奖品记录
 */
const getActivityCustomerPrizeRecord = async () => {
  const { items } = await getActivityCustomerLotteryRecordAPI({
    activityId: props.activityModule.activityId,
    pageIndex: 1,
    pageSize: 500,
    winning: true,
  })
  console.log('客户奖品记录', items)
  winningList.value = items
}

/**
 * 获取抽奖机会
 */
const getActivityLotteryChance = async () => {
  const { chanceQuantityId } = await getActivityCustomerLotteryChanceAPI(props.activityModule.activityId)
  console.log('抽奖机会', chanceQuantityId)
  prizeData.chanceQuantityId = chanceQuantityId
}

/**
 * 获取中奖记录
 */
const getActivityLotteryWinningsRecord = async () => {
  const { items } = await getActivityLotteryWinningsRecordAPI(props.activityModule.activityId)
  console.log('中奖记录', items)
  prizeData.winningList = items
}

/**
 * 获取奖品记录
 */
const getActivityLotteryPrizeRecord = async () => {
  const { items } = await getActivityLotteryPrizeRecordAPI(props.activityModule.activityId)
  console.log('奖品记录', items)
  prizeData.prizeList = items
}

/**
 * 获取活动抽奖规则
 */
const getActivityLotteryRule = async () => {
  const { items } = await getActivityLotteryRuleAPI(props.activityModule.activityId)
  console.log('活动抽奖规则', items)
  prizeData.ruleList = items
}

watch(
  () => props.activityModule.activityId,
  (newVal) => {
    if (newVal) {
      getActivityLotteryChance()
      getActivityLotteryPrizeRecord()
      getActivityLotteryWinningsRecord()
      getActivityLotteryRule()
    }
  },
  { immediate: true, deep: true },
)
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
  position: relative;
  .my-winning-icon {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: -130rpx;
    width: 210rpx;
    height: 210rpx;
  }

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
  .my-prize-list {
    flex: 1;
    overflow: auto;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    padding-bottom: env(safe-area-inset-bottom);
    .prize-item {
      width: 710rpx;
      height: 165rpx;
      background-color: #fff;
      border-radius: 24rpx;
      display: flex;
      align-items: center;
      padding: 20rpx;
      .prize-image {
        width: 125rpx;
        height: 125rpx;
      }
      .prize-item-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        margin-left: 30rpx;
        .prize-name {
          font-weight: 600;
          font-size: 32rpx;
          color: #121212;
        }
        .prize-status-time {
          font-size: 28rpx;
          color: #666666;
        }
      }
      .prize-item-status {
        width: 84rpx;
        height: 84rpx;
        image {
          width: 100%;
          height: 100%;
        }
      }
      &.prize-item-discard {
        .prize-item-info {
          .prize-name {
            color: #eaeaea;
          }
          .prize-status-time {
            color: #eaeaea;
          }
        }
      }
    }
  }
  .no-prize-container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 40rpx;
    padding-top: 100rpx;

    .no-prize {
      font-size: 32rpx;
      color: #fff;
    }
  }
}
.winning-popup-container {
  width: 640rpx;
  height: 780rpx;
  position: relative;
  .winning-popup-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 640rpx;
    height: 779rpx;
    z-index: 0;
  }
  .winning-popup-close-icon {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: -120rpx;
    width: 60rpx;
    height: 60rpx;
    z-index: 2;
  }
  .winning-popup-content {
    position: absolute;
    top: 180rpx;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    .winning-popup-title {
      font-weight: 800;
      font-size: 36rpx;
      color: #0d0919;
    }
    .winning-popup-image {
      width: 300rpx;
      height: 300rpx;
      border-radius: 27rpx 27rpx 27rpx 27rpx;
      margin-top: 48rpx;
      margin-bottom: 81rpx;
    }
    .winning-popup-button-text {
      width: 384rpx;
      height: 80rpx;
      background: #ff2a1f;
      border-radius: 48rpx 48rpx 48rpx 48rpx;
      font-weight: bold;
      font-size: 36rpx;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
