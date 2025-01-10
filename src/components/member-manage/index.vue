<template>
  <view class="member-view flex flex-col h-full">
    <view v-if="props.hasSearch" class="member-filter flex items-center">
      <uni-easyinput prefixIcon="search" v-model="value" placeholder="请输入内容" @input="input"></uni-easyinput>
    </view>
    <view :class="['grou-list', 'flex-1', 'overflow-auto']">
      <template v-if="$slots.item">
        <slot name="item" v-for="(item, key) in items" :key="key" :item="item"></slot>
      </template>
      <template v-else>
        <ManageItem
          v-for="(item, key) in items"
          :key="key"
          :mode="props.itemmode"
          @onClick="onClick"
          :data="item"
          :actives="actives"
        />
      </template>
    </view>
    <view class="member-footer">
      <slot name="footer"></slot>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ManageItem from './member-item.vue'

const props = withDefaults(
  defineProps<{
    // 最大选择人数
    max?: number
    hasSearch?: boolean
    items: Array<any>
    itemmode?: string
  }>(),
  {
    max: 5,
    hasSearch: true,
    items: () => [],
  },
)

const value = ref()

const emits = defineEmits(['item-tap', 'onSearch'])

const input = (val: any) => {
  emits('onSearch', val)
}

const actives = ref<any>([])

const onClick = (data: any, type: string) => {
  emits('item-tap', data, type)
  const { studentId: ids } = data
  console.log('studentId', data)
  if (type === 'swipe' || props.itemmode === 'primary') return
  if (actives.value.includes(ids)) {
    // 如果已经存在，则移除
    actives.value = actives.value.filter((id) => id !== ids)
  } else {
    if (actives.value.length >= props.max) {
      uni.showToast({
        title: '数量已达上限',
        duration: 2000,
        icon: 'error',
      })
      return
    }
    // 否则添加
    actives.value.push(ids)
  }
}

defineExpose({
  getActiveStudent: () => {
    const activeIds = actives.value
    return props.items.filter((item) => activeIds.includes(item.studentId))
  },
  getActiveIds: () => actives.value,
})
</script>

<script lang="ts">
/**
 * 解除样式隔离
 */
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

<style lang="scss" scoped>
.member-view {
  padding: 20rpx 16rpx;
}

.member-filter {
  margin-bottom: 18rpx;
}

::v-deep .uni-easyinput {
  border: 1px solid #8b6ef9;
  border-radius: 40rpx;
}
::v-deep .is-input-border {
  border-radius: 40rpx;
}
::v-deep .uni-easyinput__content-input {
  height: 80rpx;
  line-height: 80rpx;
}
.grou-list {
  display: flex;
  flex-direction: column;
  gap: 28rpx;
  padding-bottom: 28rpx;
}
</style>
