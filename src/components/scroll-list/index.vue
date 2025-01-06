<template>
  <scroll-view
    scroll-y="true"
    @scrolltoupper="scrolltoupper"
    @scrolltolower="scrolltolower"
    style="height: 100%; overflow: auto"
  >
    <slot></slot>
    <div class="loading-view" v-if="isLoading && recordItems.length > initParams.pageSize">正在加载中...</div>
    <div v-else class="loading-view" style="cursor: pointer" @click="loadMoreItems">
      {{ lasPagesize > 0 ? '已全部加载' : '点击加载更多内容' }}
    </div>
  </scroll-view>
</template>

<script setup lang="ts">
import refreshListHooks from '@/core/hooks/refresh-list'

const getList = async () => {
  return []
}

const { isLoading, recordItems, lasPagesize } = refreshListHooks(getList, {})

const initParams = {
  pageIndex: 1,
  pageSize: 20,
}
const loadMoreItems = () => {
  console.log('loadMoreItems')
}
const scrolltoupper = () => {
  console.log('@scrolltoupper1')
}
const scrolltolower = () => {
  console.log('scrolltolower2')
}
</script>

<style lang="scss" scoped>
.loading-view {
  padding: 8px 16px;
  text-align: center;
}
</style>
