<template>
  <view class="flex flex-col h-full manage-view">
    <view class="flex items-center" style="height: 80rpx; padding-top: 16rpx">
      <uni-easyinput v-model="value" :styles="styles" placeholder="请输入内容" @input="input"></uni-easyinput>
    </view>
    <ScrollList :class="['grou-list', 'flex-1', 'overflow-auto']">
      <ManageItem v-for="(item, key) in list" :key="key" @onClick="onClick" :data="item" :actives="actives" />
    </ScrollList>
    <view class="btn flex items-center justify-center" @click="addGroupUser">
      <uni-icons type="personadd-filled" size="30" color="white"></uni-icons>
      <view style="margin-left: 8rpx">确认选择</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useActivityStore } from '@/stores'
import ScrollList from '@/components/scroll-list'
const { groupList, setGroupList } = useActivityStore()

import ManageItem from './member-item.vue'
const getList = async () => {
  return list
}

const value = ref()
const styles = {
  color: '#2979FF',
  borderColor: '#2979FF',
}

const list = [
  { ids: '1', name: '张三' },
  { ids: '2', name: '李四' },
  { ids: '3', name: '克里斯' },
  { ids: '4', name: '李三光' },
  { ids: '4', name: '李三光' },
  { ids: '4', name: '李三光' },
  { ids: '4', name: '李三光' },
  { ids: '4', name: '李三光' },
  { ids: '4', name: '李三光' },
  { ids: '4', name: '李三光' },
  { ids: '4', name: '李三光' },
]

const input = (e) => {
  console.log('输入内容：', e)
}

const actives = ref([])

const onClick = (ids: string) => {
  if (actives.value.includes(ids)) {
    // 如果已经存在，则移除
    actives.value = actives.value.filter((id) => id !== ids)
  } else {
    // 否则添加
    actives.value.push(ids)
  }
  console.log('onClick', actives.value)
}

const addGroupUser = () => {
  const array = []
  list.map((item) => actives.value.includes(item.ids) && array.push(item))
  console.log('array', array)
  setGroupList(array)
}
</script>

<style scoped lang="scss">
.manage-view {
  padding: 0 16rpx;
}

.btn {
  height: 80rpx;
  margin-bottom: 16rpx;
  background: rgb(51, 111, 255);
  color: white;
  font-size: 14px;
  border-radius: 5px;
}
</style>
