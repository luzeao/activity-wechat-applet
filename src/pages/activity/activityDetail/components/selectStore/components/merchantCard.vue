<template>
  <div class="page" :style="`gap: ${gap}rpx;`">
    <view
      :class="['merchantCard', { active: isActive(item.merchantId, item.storeId) }]"
      v-for="(item, index) in filterList"
      :key="index"
      @click="$emit('selectMerchant', item)"
    >
      <view class="body">
        <view v-if="showCheckBox" class="checkbox">
          <image
            :src="
              isActive(item.merchantId, item.storeId)
                ? localImageUrl('merchant/checkbox-active.png')
                : localImageUrl('merchant/checkbox.png')
            "
            class="image"
          />
        </view>

        <view class="describeAndActions">
          <view class="describe">
            <view class="nameAndTags">
              <view class="name">{{ item.merchantName }}</view>
              <view class="actions" @click.stop="$emit('merchantDetail', item)" v-if="item.existedDetails">
                简介
                <image class="icon" mode="widthFix" :src="localImageUrl('images/right.svg')" />
              </view>
            </view>
            <view class="tags">
              <view class="item age" v-if="item.ageRange">{{ item.ageRange }}</view>
              <view class="item" v-for="(tag, i) in item.industryCategoryNames" :key="i">{{ tag }}</view>
            </view>
            <view class="storeInfo">
              <view class="storeName">{{ item.storeName }}</view>
              <view class="businessDistrictName">{{ item.businessDistrictName }}</view>
            </view>
            <view class="storeTime">
              <view class="singleCourseDuration text">单节课：{{ item.singleCourseDuration }}分钟</view>
              <view class="courseQuantity text">共{{ item.courseQuantity }}节课</view>
            </view>
            <view class="address">
              <view class="address-icon">
                <image class="img" :src="localImageUrl('images/address_icon.svg')"></image>
                <view class="text">{{ item.storeAddress }}</view>
              </view>

              <!-- <view class="callBtn">
                <view class="text">联系商家</view>
                <image :src="localImageUrl('icons/call-icon.png')" class="icon" />
              </view> -->
            </view>
          </view>
        </view>
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import { localImageUrl } from '@/utils/common'
import { ActivityMerchantRecordVo } from '@/https/activity/index.d'

const handleCall = (phoneNumber: string | number) => {
  wx.makePhoneCall({
    phoneNumber: `${phoneNumber}`,
  })
}

const props = defineProps({
  filterList: {
    type: Array<ActivityMerchantRecordVo>,
    default: () => [],
  },
  selectMerchantList: {
    type: Array<ActivityMerchantRecordVo>,
    default: () => [],
  },
  /**
   * 单位rpx
   */
  gap: {
    type: Number,
    default: 0,
  },
  showCheckBox: {
    type: Boolean,
    default: false,
  },
})

const isActive = (merchantId: string, storeId: string) =>
  props.selectMerchantList.some((item) => item.merchantId === merchantId && item.storeId === storeId)
</script>

<style scoped lang="scss">
.page {
  display: flex;
  flex-direction: column;
}

.merchantCard {
  background-color: #fff;
  border-radius: 16rpx;
  box-sizing: border-box;
  transition: all 0.3s ease;
  border: 2rpx solid transparent;
  width: 100%;
  overflow: hidden;

  .selected {
    height: 44rpx;
    line-height: 44rpx;
    background-color: #8b6ef9;
    padding-left: 20rpx;
    width: 100%;
    box-sizing: border-box;
    color: #fff;
    font-size: 28rpx;
  }

  .body {
    display: flex;
    align-items: center;
    padding: 30rpx;
    gap: 28rpx;
    .checkbox {
      width: 48rpx;
      height: 48rpx;
      flex-shrink: 0;
      image {
        width: 100%;
        height: 100%;
      }
    }

    .describeAndActions {
      display: flex;
      flex: 1;
      gap: 18rpx;
      align-items: center;

      .actions {
        font-size: 24rpx;
        color: #999999;
        display: flex;
        align-items: center;

        .icon {
          width: 24rpx;
        }
      }
    }

    .describe {
      display: flex;
      flex-direction: column;
      gap: 15rpx;
      flex: 1;

      .nameAndTags {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .name {
          font-size: 32rpx;
          color: #13111a;
          max-width: 200rpx;
          overflow: hidden;
          text-overflow: ellipsis;
          flex-shrink: 0;
          white-space: nowrap;
          flex: 1;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
      }
      .tags {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8rpx;
        flex: 1;

        .item {
          padding: 0 16rpx;
          height: 36rpx;
          background-color: #f6f4ff;
          color: #8b6ef9;
          font-size: 28rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4rpx;
        }

        .age {
          color: #048aff;
          background-color: #f1f8ff;
        }
      }

      .storeInfo {
        display: flex;
        align-items: center;
        gap: 28rpx;

        .storeName {
          font-size: 28rpx;
          color: #13111a;
        }

        .businessDistrictName {
          font-size: 28rpx;
          color: #666666;
        }
      }
      .storeTime {
        display: flex;
        margin-top: 4rpx;
        .text {
          font-size: 24rpx;
          color: #999999;
        }
      }

      .address {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .address-icon {
          display: flex;
          align-items: center;
          flex: 1;
          .img {
            width: 28rpx;
            height: 28rpx;
            flex-shrink: 0;
          }
          .text {
            flex: 1;
            color: #707070;
            font-size: 28rpx;
            max-width: 540rpx;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
        .callBtn {
          display: flex;
          align-items: center;
          flex-shrink: 0;

          .icon {
            width: 24rpx;
            height: 24rpx;
            display: block;
            margin-left: 8rpx;
          }
          .text {
            color: #409eff;
            font-size: 28rpx;
          }
        }
      }
    }
  }

  &.active {
    border-color: #8b6ef9;
    background-color: #f2ecfc;
  }
}
</style>
