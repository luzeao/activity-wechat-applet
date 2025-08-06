<template>
  <div>
    <view :class="['tabs', `type_${type}`, { bottomLine }]">
      <view
        :class="['item', { active: currentTab === item.keyId }]"
        v-for="item in tabsList"
        :key="`${item.keyId}`"
        @click="() => emit('update:currentTab', item.keyId)"
      >
        {{ item.value }}
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

export interface TabItem {
  keyId: number
  value: string
  disabled: boolean
  children: any
}

defineProps({
  currentTab: {
    type: Number,
    default: -1,
  },
  type: {
    type: Number,
    default: 1,
  },
  tabsList: {
    type: Array<TabItem>,
    default: () => [],
  },
  bottomLine: {
    type: Boolean || null,
    default: false,
  },
})

const emit = defineEmits(['update:currentTab'])
</script>

<style scoped lang="scss">
.tabs {
  display: flex;
  align-items: center;
  overflow-x: scroll;
  height: 88rpx;
  box-sizing: border-box;
  background-color: #fff;

  &.type_1 {
    padding: 0 36rpx;
    gap: 38rpx;

    .item {
      position: relative;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 8rpx;
      box-sizing: border-box;
      transition: all 0.3s ease;
      color: #13111a;
      font-size: 28rpx;
      flex-shrink: 0;
      width: fit-content;
      overflow: visible;

      &::after {
        content: '';
        bottom: 0;
        height: 4rpx;
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        background-color: #8041E6;
        transition: all 0.3s ease;
        z-index: 1;
      }

      &.active {
        color: #8041E6;

        &::after {
          width: 100%;
        }
      }
    }
  }

  &.type_2 {
    padding: 0 26rpx;
    gap: 18rpx;

    .item {
      background-color: transparent;
      height: 44rpx;
      width: fit-content;
      flex-shrink: 0;
      padding: 0 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 24rpx;
      color: #707070;
      font-size: 28rpx;
      transition: all 0.3s ease;

      &.active {
        color: #8041E6;
        background-color: #f6f4ff;
      }
    }
  }

  &.bottomLine {
    border-bottom: 2rpx solid #f5f5f5;
  }

  &::-webkit-scrollbar {
    width: 0;
    display: none;
  }
}
</style>
