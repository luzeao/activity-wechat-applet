<template>
  <div>
    <view class="selectMerchantList">
      <view class="selectMerchantCard" v-for="item in selectMerchantList" :key="item.id">
        <view class="imgBox">
          <image :src="item.src" mode="center" class="img" />
        </view>
        <view class="describeAndActions">
          <view class="describe">
            <view class="nameAndTags">
              <view class="name"> {{ item.name }}</view>
              <view class="tags">
                <view class="tag" v-for="tag in item.tags" :key="tag">{{ tag }}</view>
              </view>
            </view>
            <view class="address">
              <view class="icon">
                <image src="@/assets/images/address_icon.svg" mode="widthFix" class="img" />
              </view>
              <view class="text">{{ item.address }}</view>
            </view>
          </view>
          <view class="actions">
            <view class="delete" @click="$emit('deleteMerchant', item)">
              <image src="@/assets/images/delete.svg" mode="widthFix" class="icon" />
            </view>
          </view>
        </view>
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import { MerchantItem } from '@/components/Etalya/merchantCard.vue'

defineProps({
  selectMerchantList: {
    type: Array<MerchantItem>,
    default: () => [],
  },
})
</script>

<style scoped lang="scss">
.selectMerchantList {
  padding: 40rpx 0 0;
  display: flex;
  flex-direction: column;
  max-height: 71vh;
  overflow-y: scroll;

  .selectMerchantCard {
    width: 100%;
    border-top: 2rpx solid #f8f8f8;
    padding: 30rpx;
    display: flex;
    gap: 28rpx;

    .imgBox {
      width: 128rpx;
      height: 96rpx;

      .img {
        width: 100%;
        height: 100%;
      }
    }

    .describeAndActions {
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 28rpx;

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
            gap: 8rpx;
            align-items: center;

            .tag {
              padding: 0 16rpx;
              height: 36rpx;
              display: flex;
              align-items: center;
              justify-content: center;
              background-color: #f6f4ff;
              color: #8b6ef9;
              font-size: 24rpx;
            }
          }
        }

        .address {
          display: flex;
          align-items: center;
          gap: 12rpx;
          width: 100%;

          .icon {
            width: 22rpx;

            .img {
              width: 100%;
            }
          }

          .text {
            flex: 1;
            color: #707070;
            width: auto;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-size: 24rpx;
          }
        }
      }

      .actions {
        .delete {
          width: 25rpx;

          .icon {
            width: 100%;
          }
        }
      }
    }

    &:not(:last-child) {
      border-bottom: 2rpx solid #f8f8f8;
    }

    &::-webkit-scrollbar {
      display: none;
      width: 0;
    }
  }
}
</style>
