<template>
  <scroll-view
    scroll-y="true"
    @scrolltoupper="scrolltoupper"
    @scrolltolower="scrolltolower"
    @refresherpulling="refresherpulling"
    @refresherrefresh="refresherrefresh"
    @refresherrestore="refresherrestore"
    @refresherabort="refresherabort"
    style="height: 100%; overflow: auto"
    :refresher-enabled="refresher"
    :refresher-triggered="triggered"
  >
    <LoadingView ref="loadingRef">
      <slot name="item" v-for="(item, key) in recordItems" :key="key" :item="item"></slot>
      <div class="loading-view" v-if="isLoading && recordItems.length > initParams.pageSize">正在加载中...</div>
      <div v-else class="loading-view" style="cursor: pointer" @click="loadMoreItems">
        {{ lasPagesize > 0 ? '' : '' }}
      </div>
    </LoadingView>
  </scroll-view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import refreshListHooks from '@/core/hooks/refresh-list'

import LoadingView from '@/components/loadingView/index.vue'

const props = defineProps({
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
  refresher: {
    type: Boolean,
    default: false,
  },
  fixedParameters: {
    type: Object,
    default: () => ({}),
  },
})

const fixedParameters = props.fixedParameters || {}

const loadingRef = ref()
const triggered = ref(false)
const timer = ref()

const fetchItems = async (values: any) => {
  loadingRef.value?.showLoading()
  const res = await props.fetchItems(values)
  return res
}

const { requestList, isLoading, recordItems, lasPagesize, resetFilter } = refreshListHooks(
  fetchItems,
  props.initParams,
  fixedParameters,
)
requestList()

const loadMoreItems = () => {
  // console.log('loadMoreItems')
  requestList()
}
const scrolltoupper = () => {
  // console.log('顶部触发')
}
const scrolltolower = () => {
  // console.log('触底触发')
  requestList()
}

const refresherpulling = () => {
  // console.log('自定义下拉刷新控件被下拉')
}
const refresherrefresh = async () => {
  // console.log('自定义下拉刷新被触发')
  triggered.value = true
  await resetFilter()

  timer.value && clearTimeout(timer.value)
  timer.value = setTimeout(() => {
    triggered.value = false
  }, 500)
}
const refresherrestore = () => {
  // console.log('自定义下拉刷新被复位')
}
const refresherabort = () => {
  // console.log('自定义下拉刷新控件被终止')
}

defineExpose({
  resetFilter,
})

watch(recordItems, (val) => {
  if (val.length === 0) {
    loadingRef.value?.setEmpty(true)
  } else {
    loadingRef.value?.setEmpty(false)
  }
})
</script>

<style lang="scss" scoped>
.loading-view {
  font-size: 28rpx;
  padding: 8px 16px;
  text-align: center;
}
</style>
