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
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BlindBox from './blind-box.vue'
import CapsuleToys from './capsule-toys.vue'
import GoldenEggs from './golden-eggs.vue'
import PlayGame from './play-game.vue'
import RotaryTable from './rotary-table.vue'
import TurnCard from './turn-card.vue'

defineProps<{
  activityModule: any
}>()

const clickFlag = ref(false)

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
</script>

<style lang="scss" scoped></style>
