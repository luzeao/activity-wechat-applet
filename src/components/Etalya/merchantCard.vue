<template>
  <div class="page" :style="`gap: ${gap}rpx;`">
    <view
      :class="['merchantCard', { active: selectMerchantList.includes(item.id) }]"
      v-for="(item, index) in filterList"
      :key="index"
      @click="$emit('selectMerchant', item)"
    >
      <view class="imgBox">
        <image class="image" :src="item.src" mode="center" />
      </view>
      <view class="describe">
        <view class="nameAndTags">
          <view class="name">{{ item.name }}</view>
          <view class="tags">
            <view class="item" v-for="(tag, i) in item.tags" :key="i">{{ tag }}</view>
          </view>
        </view>
        <view class="address">
          <view class="icon">
            <image class="img" src="@/assets/images/address_icon.svg" mode="widthFix"></image>
          </view>
          <view class="text">{{ item.address }}</view>
        </view>
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

export interface MerchantItem {
  id: number
  course: string
  area: string
  src: string
  name: string
  tags: string[]
  address: string
}

defineProps({
  filterList: {
    type: Array<MerchantItem>,
    default: () => [],
  },
  selectMerchantList: {
    type: Array<number>,
    default: () => [],
  },
  /**
   * 单位rpx
   */
  gap: {
    type: Number,
    default: 0,
  },
})
</script>

<style scoped lang="scss">
.page {
  display: flex;
  flex-direction: column;
}

.merchantCard {
  padding: 30rpx;
  background-color: #fff;
  display: flex;
  border-radius: 16rpx;
  gap: 28rpx;
  box-sizing: border-box;
  transition: all 0.3s ease;
  border: 2rpx solid transparent;

  .imgBox {
    background-color: #707070;
    width: 128rpx;
    height: 96rpx;

    .image {
      width: 100%;
      height: 100%;
    }
  }

  .describe {
    display: flex;
    flex-direction: column;
    gap: 22rpx;

    .nameAndTags {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8rpx;

      .name {
        font-size: 28rpx;
        color: #13111a;
      }

      .tags {
        display: flex;
        align-items: center;
        gap: 8rpx;

        .item {
          padding: 0 16rpx;
          height: 36rpx;
          background-color: #f6f4ff;
          color: #8b6ef9;
          font-size: 24rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 24rpx;
        }
      }
    }

    .address {
      display: flex;
      align-items: center;
      gap: 8rpx;

      .icon {
        width: 28rpx;

        .img {
          width: 100%;
        }
      }

      .text {
        color: #707070;
        font-size: 24rpx;
      }
    }
  }

  &.active {
    border-color: #8b6ef9;
  }
}
</style>
