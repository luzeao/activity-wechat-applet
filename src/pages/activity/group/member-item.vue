<template>
  <view :class="['flex member-item items-center', active && 'active']" @click="onClick">
    <view
      class="flex items-center justify-center"
      style="width: 100rpx; height: 100rpx; border-radius: 50%; background: rgb(51, 111, 255)"
    >
      <uni-icons type="person-filled" size="30" color="white"></uni-icons>
    </view>
    <view class="flex-1" style="padding-left: 16rpx">
      <view class="title" style="font-size: 20px; font-weight: bold">{{ props.data.name }}</view>
      <view class="infos flex gap-8" style="padding: 16rpx 0">
        <view>男</view>
        <view>15岁</view>
        <view>172cm</view>
        <view>60kg</view>
      </view>
      <view>13888888</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch, toRaw } from 'vue'
const props = defineProps<{
  data: object
  actives?: []
}>()
const emits = defineEmits(['onClick'])

const onClick = () => {
  emits('onClick', props.data.ids)
}

const active = ref(false)

watch(
  () => props.actives,
  (val) => {
    active.value = toRaw(val).includes(props.data.ids)
  },
  {
    immediate: true,
    deep: true,
  },
)
</script>

<style scoped lang="scss">
.member-item {
  margin-bottom: 16rpx;
  padding: 16rpx 32rpx;
  gap: 16rpx;
  border: 1px solid transparent;
  background: rgb(247, 247, 249);
  border-radius: 5px;

  &.active {
    background: rgb(247, 243, 255);
    border-color: rgb(118, 28, 245);
  }
}
</style>
