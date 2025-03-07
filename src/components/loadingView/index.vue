<template>
  <view class="loading-view">
    <view v-show="!isEmpty">
      <slot></slot>
    </view>
    <view v-if="loading" class="loading-spinner"></view>
    <view v-if="isEmpty && !loading" class="empty-view">
      <image class="empty-img" :src="LockImg" />
      <view class="empty-text">{{ props.emptyText }}</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import LockImg from '@/assets/images/lack.png'

const props = defineProps({
  emptyText: {
    type: String,
    default: '暂无数据',
  },
})

const isEmpty = ref(false)
const loading = ref(true)

const setEmpty = (val: boolean) => {
  isEmpty.value = val
  hideLoading()
}

const showLoading = () => {
  loading.value = true
  // uni.showLoading({
  //   title: '加载中...',
  // })
}

const hideLoading = () => {
  loading.value = false
  // uni.hideLoading()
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

  .loading-spinner {
    width: 40rpx;
    height: 40rpx;
    border: 4rpx solid rgba(0, 0, 0, 0.1);
    border-left-color: $uni-color-primary;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 16rpx auto 0;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .empty-view {
    text-align: center;
  }

  .empty-img {
    display: block;
    margin: 0 auto;
    width: 240rpx;
    height: 200rpx;
  }

  .empty-text {
    color: #0d0919;
    font-size: 24rpx;
    margin-top: 40rpx;
  }
}
</style>
