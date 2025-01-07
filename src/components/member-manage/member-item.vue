<template>
  <uni-swipe-action-item
    :right-options="options"
    @click="onSwipeClick"
    v-if="props.mode === 'primary'"
    style="margin-bottom: 16rpx"
  >
    <view :class="['flex member-item items-center']" @click.stop.prevent="onClick">
      <view
        class="flex items-center justify-center"
        style="width: 104rpx; height: 104rpx; border-radius: 50%; background: rgb(51, 111, 255)"
      >
        <image style="width: 100%; height: 100%" />
      </view>
      <view class="flex-1" style="padding-left: 16rpx">
        <view class="title" style="font-size: 20px; font-weight: bold">{{ props.data?.name }}</view>
        <view class="infos flex gap-8" style="padding: 16rpx 0">
          <view>男</view>
          <view>15岁</view>
          <view>172cm</view>
          <view>60kg</view>
        </view>
        <view>13888888</view>
      </view>
    </view>
  </uni-swipe-action-item>
  <view
    v-else-if="props.mode === 'select'"
    :class="['flex member-item items-center', active && 'active']"
    @click="onClick"
  >
    <view
      class="flex items-center justify-center"
      style="width: 104rpx; height: 104rpx; border-radius: 50%; background: rgb(51, 111, 255)"
    >
      <image style="width: 100%; height: 100%" />
    </view>
    <view class="flex-1" style="padding-left: 22rpx">
      <view class="flex">
        <view class="title" style="margin-right: 22rpx">{{ props.data?.name }}</view>
        <view>13888988</view>
      </view>

      <view class="infos flex gap-8" style="padding: 8rpx 0">
        <view>男</view>
        <view>15岁</view>
        <view>172cm</view>
        <view>60kg</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch, toRaw } from 'vue'
import { UniSwipeActionItemOption } from '@dcloudio/uni-ui'

interface ItemData {
  // 根据实际数据结构定义
  id: string
  name: string
  // 其他字段...
}

const props = withDefaults(
  defineProps<{
    data: ItemData
    actives?: []
    mode: string
  }>(),
  {
    mode: 'primary',
  },
)
const emits = defineEmits(['onClick'])

const options: UniSwipeActionItemOption[] = [
  {
    text: '删除',
    style: {
      backgroundColor: '#dd524d',
    },
  },
]

const onClick = () => {
  console.log('member-item-click')
  emits('onClick', props.data.ids, 'view')
}

const onSwipeClick = (e) => {
  emits('onClick', e.content.text, 'swipe')
}

const active = ref(false)

watch(
  () => props.actives,
  (val) => {
    active.value = toRaw(val)?.includes(props.data.ids)
  },
  {
    immediate: true,
    deep: true,
  },
)
</script>

<style scoped lang="scss">
.member-item {
  padding: 30rpx 26rpx;
  border: 1px solid transparent;
  background: white;
  border-radius: 12rpx;
  height: 164rpx;

  font-size: 14px;
  color: #5c5869;

  .title {
    font-size: 16px;
    color: #13111a;
  }

  &.active {
    background: #eee9ff;
    border-color: #761cf5;
  }
}
</style>
