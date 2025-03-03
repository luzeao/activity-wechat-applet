<template>
  <view class="tabs-view">
    <view class="tabs">
      <view
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-item', `${activeTab === index && 'active'}`]"
        @click="setActiveTab(index, tab)"
      >
        {{ tab.title }}
      </view>
    </view>
    <view class="tab-content">
      <slot></slot>
    </view>
  </view>
</template>

<script lang="ts" setup>
let { tabs, activeTab } = defineProps<{ tabs: { title: string }[]; activeTab: number }>()

const emits = defineEmits(['tab-change'])

const setActiveTab = (index: number, tab: any) => {
  emits('tab-change', index, tab)
}
</script>

<style lang="scss" scoped>
.tabs-view {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 20rpx;

  .tab-content {
    flex: 1;
    overflow: auto;
  }
}

.tabs {
  display: flex;
  background: white;
  font-size: 28rpx;
  overflow: auto;
  padding: 24rpx 0;
  gap: 24rpx;
  box-sizing: border-box;

  .tab-item {
    width: fit-content;
    flex-shrink: 0;
    padding: 0 20rpx;
    height: 52rpx;
    line-height: 52rpx;
    cursor: pointer;
    position: relative; // 添加相对定位
    white-space: nowrap;
    background-color: transparent;
    transition:
      background 0.3s ease,
      color 0.3s ease;

    border-radius: 26rpx;
    color: #4d4b53;

    &::after {
      // 添加伪元素
      // content: '';
      position: absolute;
      left: 50%;
      bottom: 0;
      transform: translateX(-36rpx);
      width: 0;
      height: 4rpx;
      background-color: $uni-color-primary;
      transition:
        width 0.3s ease,
        left 0.3s ease; // 添加过渡动画效果
    }

    &.active {
      color: #8041e6;
      font-weight: bold;
      background-color: #f2ecfd;
    }

    &.active::after {
      width: 72rpx; // 选中时宽度变为100%
    }
  }
}
</style>
