<template>
  <view class="tabs-view">
    <view class="tabs">
      <view
        v-for="(tab, index) in tabs"
        :key="index"
        :class="{ active: activeTab === index }"
        @click="setActiveTab(index)"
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
import { ref } from 'vue'

let { tabs, activeTab } = defineProps<{ tabs: { title: string }[]; activeTab: number }>()

const emits = defineEmits(['tab-change'])

const setActiveTab = (index: number) => {
  emits('tab-change', index)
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
  border-bottom: 1px solid #ccc;

  view {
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
      background-color: #007aff;
      transition:
        width 0.3s ease,
        left 0.3s ease; // 添加过渡动画效果
    }

    &.active::after {
      width: 100%; // 选中时宽度变为100%
    }
  }
}

.tab-content {
  padding: 20px;
}
</style>
