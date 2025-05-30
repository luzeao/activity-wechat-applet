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
      <image
        src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/my-winning/my-winning.png"
        class="my-winning-icon"
      />
      <view class="popup-title">
        我的奖品
        <image
          src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/close-icon-white.png"
          @click="popup.close()"
        />
      </view>
      <view class="my-prize-list">
        <view
          class="prize-item"
          :class="{ 'prize-item-discard': item.discard }"
          v-for="(item, index) in winningList"
          :key="index"
        >
          <image :src="item.image" class="prize-image" />
          <view class="prize-item-info">
            <view class="prize-name">{{ item.name }} </view>
            <view class="prize-status-time">{{ prizeStatusTime(item) }}</view>
          </view>
          <view class="prize-item-status">
            <image
              src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/my-winning/discard.png"
              v-if="item.discard"
            />
            <image
              src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/my-winning/verification.png"
              v-if="item.verification && !item.discard"
            />
          </view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { computed, provide, ref } from 'vue'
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
    verification: false,
    discard: true,
    verificationDate: null,
    discardDate: '2024年10月10日',
    winningDate: '2024年10月10日',
  },
  {
    name: '奖品2',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    verification: true,
    discard: false,
    verificationDate: '2024年10月10日',
    discardDate: null,
    winningDate: '2024年10月10日',
  },
  {
    name: '奖品3',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    verification: true,
    discard: true,
    verificationDate: '2024年10月10日',
    discardDate: '2024年10月10日',
    winningDate: '2024年10月10日',
  },
  {
    name: '奖品4',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    verification: false,
    discard: false,
    verificationDate: null,
    discardDate: null,
    winningDate: '2024年10月10日',
  },
  {
    name: '奖品4',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    verification: false,
    discard: false,
    verificationDate: null,
    discardDate: null,
    winningDate: '2024年10月10日',
  },
  {
    name: '奖品4',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    verification: false,
    discard: false,
    verificationDate: null,
    discardDate: null,
    winningDate: '2024年10月10日',
  },
  {
    name: '奖品4',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    verification: false,
    discard: false,
    verificationDate: null,
    discardDate: null,
    winningDate: '2024年10月10日',
  },
  {
    name: '奖品4',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    verification: false,
    discard: false,
    verificationDate: null,
    discardDate: null,
    winningDate: '2024年10月10日',
  },
])

/**
 * 奖品状态时间
 * @param item
 * @returns
 */
const prizeStatusTime = computed(() => {
  return (item: any) => {
    if (!item.discard && !item.verification) {
      return '中奖时间:' + item.winningDate
    }
    if (item.discard) {
      return '废弃时间:' + item.discardDate
    }
    if (item.verification && !item.discard) {
      return '核销时间:' + item.verificationDate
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
}
</style>
