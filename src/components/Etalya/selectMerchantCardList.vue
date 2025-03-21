<template>
  <div>
    <view class="selectMerchantList">
      <view class="selectMerchantCard" v-for="item in selectMerchantList" :key="item.agencyId">
        <!-- <view class="imgBox">
          <image :src="item.agencyLogoUrl" mode="aspectFit" class="img" />
        </view> -->
        <view class="describeAndActions">
          <view class="describe">
            <view class="nameAndTags">
              <view class="name"> {{ item.agencyName }}</view>
              <view class="tags">
                <view class="tag age" v-if="item.childMinAge">{{
                  getAgeRange(item.childMinAge, item.childMaxAge)
                }}</view>
                <view class="tag" v-for="tag in item.industryCategoryNames" :key="tag">{{ tag }}</view>
              </view>
            </view>
            <view class="storeInfo">
              <view class="storeName">{{ item.storeName }}</view>
              <view class="storeTime">
                <view class="singleCourseDuration text">单节课：{{ item.singleCourseDuration }}分钟</view>
                <view class="courseQuantity text">共{{ item.courseQuantity }}节课</view>
              </view>
            </view>
            <view class="address">
              <view class="icon">
                <image
                  src="https://oss.qieziyk.com/project/customer-wechat-applet/images/address_icon.svg"
                  class="img"
                />
                <view class="text">{{ item.storeAddress }}</view>
              </view>
              <view class="actions">
                <view class="delete" @click="$emit('deleteMerchant', item)">
                  <image src="https://oss.qieziyk.com/project/customer-wechat-applet/images/delete.svg" class="icon" />
                </view>
              </view>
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

const getAgeRange = (childMinAge: number, childMaxAge: number) => {
  let result = `${childMinAge}岁`
  if (childMaxAge > 0) {
    result += `至${childMaxAge}岁`
  } else {
    result += '以上'
  }
  return result
}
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
    box-sizing: border-box;

    .imgBox {
      width: 128rpx;
      flex-shrink: 0;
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
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 15rpx;

        .nameAndTags {
          display: flex;
          gap: 8rpx;

          .name {
            font-size: 28rpx;
            color: #13111a;
            max-width: 200rpx;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            flex-shrink: 0;
          }

          .tags {
            display: flex;
            gap: 8rpx;
            flex-wrap: wrap;
            align-items: center;

            .tag {
              padding: 0 16rpx;
              height: 36rpx;
              display: flex;
              border-radius: 24rpx;
              align-items: center;
              justify-content: center;
              background-color: #f6f4ff;
              color: #8b6ef9;
              font-size: 24rpx;
            }

            .age {
              color: #048aff;
              background-color: #f1f8ff;
            }
          }
        }

        .storeInfo {
          display: flex;
          align-items: center;
          gap: 28rpx;

          .storeName {
            font-size: 24rpx;
            color: #13111a;
          }

          .storeTime {
            display: flex;

            .text {
              font-size: 20rpx;
              color: #999999;
            }
          }
        }

        .address {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12rpx;

          .icon {
            display: flex;
            align-items: center;
            flex: 1;

            .img {
              width: 22rpx;
              height: 22rpx;
              margin-right: 10rpx;
              flex-shrink: 0;
            }
            .text {
              flex: 1;
              color: #707070;
              width: 600rpx;
              max-width: 560rpx;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              font-size: 24rpx;
            }
          }

          .actions {
            flex-shrink: 0;
            .delete {
              width: 50rpx;
              height: 50rpx;
              display: flex;
              align-items: center;
              justify-content: center;
              .icon {
                width: 24rpx;
                height: 24rpx;
              }
            }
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
