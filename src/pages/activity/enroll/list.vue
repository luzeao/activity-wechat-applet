<template>
  <!-- ... existing code ... -->
  <Tasb :tabs="tabs" :activeTab="activeTab" @tab-change="handleTabChange">
    <ScrollList :fetchItems="apiActivityRecords" :initParams="initParams" v-if="activeTab === 0">
      <template #item="{ item }">
        <view style="height: 100px">{{ item.activityTitle }}</view>
      </template>
    </ScrollList>
    <view v-else-if="activeTab === 1"> 其他内容 </view>
  </Tasb>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { apiActivityRecords } from '@/api/activity'
import Tasb from '@/components/tabs/index.vue'

import ScrollList from '@/components/scroll-list/index.vue'

const tabs = [
  { title: '拼团记录' },
  { title: '其他' },
  // 可以根据需要添加更多tab
]

const initParams = {
  pageIndex: 1,
  pageSize: 6,
}

const activeTab = ref(0)
const handleTabChange = (val: number) => {
  activeTab.value = val
}
</script>

<style lang="scss" scoped>
page {
  height: 100vh;
}
</style>
