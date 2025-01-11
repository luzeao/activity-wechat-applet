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

  .tab-content {
    flex: 1;
    overflow: auto;
  }
}

.tabs {
  display: flex;
  .tab-item {
    padding: 10px 20px;
    cursor: pointer;
    position: relative; // 添加相对定位

    &::after {
      // 添加伪元素
      content: '';
      position: absolute;
      left: 0;
      bottom: -1px; // 与底部边框对齐
      width: 0;
      height: 2px;
      background-color: $uni-color-primary;
      transition:
        width 0.3s ease,
        left 0.3s ease; // 添加过渡动画效果
    }

    &.active {
      color: $uni-color-primary;
    }

    &.active::after {
      width: 100%; // 选中时宽度变为100%
    }
  }
}
</style>
