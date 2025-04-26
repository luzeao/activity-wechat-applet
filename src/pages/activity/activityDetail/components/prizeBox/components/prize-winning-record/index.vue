<template>
  <view class="prize-winning-record-swiper" :style="{ width: width }">
    <TextSwiper :list="winningRecord">
      <template #item="{ item: prizeinfo }">
        <view class="prize-winning-record-text" :style="{ width: width, fontSize: fontSize }"
          >{{ prizeinfo.customerName }} 抽中 {{ prizeinfo.prizeName }}</view
        >
      </template>
    </TextSwiper>
  </view>
</template>

<script lang="ts" setup>
import TextSwiper from '@/pages/activity/activityDetail/components/text-swiper/index.vue'
const props = defineProps<{
  winningRecord: { customerName: string; prizeName: string }[]
  width?: string
  fontSize?: string
}>()
const { fontSize = '26rpx', width = '450rpx' } = props
</script>

<style lang="scss" scoped>
.prize-winning-record-swiper {
  height: 100%;
  .prize-winning-record-text {
    color: #fff;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }
}
</style>
