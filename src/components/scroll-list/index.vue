<template>
  <scroll-view
    scroll-y="true"
    @scrolltoupper="scrolltoupper"
    @scrolltolower="scrolltolower"
    style="height: 100%; overflow: auto"
  >
    <slot name="item" v-for="(item, key) in recordItems" :key="key" :item="item"></slot>
    <div class="loading-view" v-if="isLoading && recordItems.length > initParams.pageSize">正在加载中...</div>
    <div v-else class="loading-view" style="cursor: pointer" @click="loadMoreItems">
      {{ lasPagesize > 0 ? '已全部加载' : '点击加载更多内容' }}
    </div>
  </scroll-view>
</template>

<script setup lang="ts">
import refreshListHooks from '@/core/hooks/refresh-list'

const { fetchItems, initParams } = defineProps({
  fetchItems: {
    type: Function,
    default: () => {},
  },
  initParams: {
    type: Object,
    default: () => ({
      pageIndex: 1,
      pageSize: 10,
    }),
  },
})

const { requestList, isLoading, recordItems, lasPagesize } = refreshListHooks(fetchItems, initParams)
requestList()

const loadMoreItems = () => {
  console.log('loadMoreItems')
  requestList()
}
const scrolltoupper = () => {
  // console.log('顶部触发')
}
const scrolltolower = () => {
  console.log('触底触发')
  requestList()
}
</script>

<style lang="scss" scoped>
.loading-view {
  padding: 8px 16px;
  text-align: center;
}
</style>
