<template>
  <view class="loading-view">
    <view v-show="!isEmpty">
      <slot></slot>
    </view>
    <view v-if="isEmpty" class="empty-view">
      <image class="empty-img" :src="LockImg" />
      <view class="empty-text">{{ props.emptyText }}</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import LockImg from '@/assets/images/lack.svg'

const props = defineProps({
  emptyText: {
    type: String,
    default: '暂无数据',
  },
})

const isEmpty = ref(false)
const loading = ref(true)

const setEmpty = (val: boolean) => {
  console.log('setEmpty')
  isEmpty.value = val
  hideLoading()
}

const showLoading = () => {
  loading.value = true
  uni.showLoading({
    title: '加载中...',
  })
}

const hideLoading = () => {
  loading.value = false
  uni.hideLoading()
}

onMounted(() => {
  console.log('loading-view-props', props)
})

defineExpose({
  showLoading,
  hideLoading,
  setEmpty,
})
</script>

<style scoped lang="scss">
.loading-view {
  height: 100%;

  .empty-view {
    text-align: center;
  }

  .empty-img {
    display: block;
    margin: 0 auto;
  }

  .empty-text {
    color: #c0bcc9;
    font-size: 24rpx;
  }
}
</style>
