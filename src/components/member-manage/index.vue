<template>
  <view class="flex flex-col h-full">
    <view v-if="props.hasSearch" class="flex items-center" style="height: 80rpx; padding-top: 16rpx">
      <uni-easyinput v-model="value" :styles="styles" placeholder="请输入内容" @input="input"></uni-easyinput>
    </view>
    <view :class="['grou-list', 'flex-1', 'overflow-auto']">
      <template v-if="$slots.item">
        <slot name="item" v-for="(item, key) in items" :key="key" :item="item"></slot>
      </template>
      <template v-else
        ><ManageItem v-for="(item, key) in items" :key="key" @onClick="onClick" :data="item" :actives="actives"
      /></template>
    </view>
    <view class="member-footer">
      <slot name="footer"></slot>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useActivityStore } from '@/stores'
const { groupList, setGroupList } = useActivityStore()

const props = withDefaults(
  defineProps<{
    // 最大选择人数
    max: number
    hasSearch: boolean
    items: Array<any>
  }>(),
  {
    max: 5,
    hasSearch: true,
    items: () => [],
  },
)

import ManageItem from './member-item.vue'

const value = ref()
const styles = {
  color: '#2979FF',
  borderColor: '#2979FF',
}

const emits = defineEmits(['item-tap'])

const input = (e) => {
  console.log('输入内容：', e)
}

const actives = ref([])

const onClick = (ids: string, type) => {
  emits('item-tap', ids, type)

  if (type === 'swipe') return

  if (actives.value.includes(ids)) {
    // 如果已经存在，则移除
    actives.value = actives.value.filter((id) => id !== ids)
  } else {
    if (actives.value.length >= props.max) {
      console.warn('已超出最大选择数量')
      return
    }
    // 否则添加
    actives.value.push(ids)
  }
}

defineExpose({
  getActiveIds: () => actives.value,
})
</script>

<style scoped lang="scss"></style>
