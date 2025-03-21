<template>
  <div class="page" :style="`gap: ${gap}rpx;`">
    <view
      :class="['merchantCard', { active: isActive(item.agencyId, item.storeId) }]"
      v-for="(item, index) in filterList"
      :key="index"
      @click="$emit('selectMerchant', item)"
    >
      <view class="body">
        <view v-if="showCheckBox" class="checkbox">
          <image
            :src="
              isActive(item.agencyId, item.storeId)
                ? 'https://oss.qieziyk.com/project/customer-wechat-applet/merchant/checkbox-active.png'
                : 'https://oss.qieziyk.com/project/customer-wechat-applet/merchant/checkbox.png'
            "
            class="image"
          />
        </view>

        <view class="describeAndActions">
          <view class="describe">
            <view class="nameAndTags">
              <view class="name">{{ item.agencyName }}</view>
              <view class="tags">
                <view class="item age" v-if="item.childMinAge">{{
                  getAgeRange(item.childMinAge, item.childMaxAge)
                }}</view>
                <view class="item" v-for="(tag, i) in item.industryCategoryNames" :key="i">{{ tag }}</view>
              </view>
              <view class="actions" @click.stop="$emit('merchantDetail', item)" v-if="item.existedDetails">
                简介
                <image
                  class="icon"
                  mode="widthFix"
                  src="https://oss.qieziyk.com/project/customer-wechat-applet/images/right.svg"
                />
              </view>
            </view>
            <view class="storeInfo">
              <view class="storeName">{{ item.storeName }}</view>
              <view class="businessDistrictName">{{ item.businessDistrictName }}</view>
              <view class="storeTime">
                <view class="singleCourseDuration text">单节课：{{ item.singleCourseDuration }}分钟</view>
                <view class="courseQuantity text">共{{ item.courseQuantity }}节课</view>
              </view>
            </view>
            <view class="address">
              <view class="address-icon">
                <image
                  class="img"
                  src="https://oss.qieziyk.com/project/customer-wechat-applet/images/address_icon.svg"
                ></image>
                <view class="text">{{ item.storeAddress }}</view>
              </view>

              <view class="callBtn" @click="handleCall(item.phoneNumber)" v-if="item.allowContact">
                <view class="text">联系商家</view>
                <image src="https://oss.qieziyk.com/project/customer-wechat-applet/icons/call-icon.png" class="icon" />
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

/**
 *  agencyId	            商家机构编号
    agencyLogoUrl	        商家机构Logo
    agencyName	            商家机构名称
    childMaxAge	            适龄年龄段-最大年龄
    childMinAge	            适龄年龄段-最小年龄
    courseQuantity	        课程数量
    industryCategoryNames	行业类型
    singleCourseDuration	单节课程时长
    storeAddress	        门店地址
    storeId	                门店编号
    storeName	            门店名称
 */
export interface MerchantItem {
  agencyId?: number | string
  storeId?: number | string
  course?: string
  area?: string
  agencyLogoUrl?: string
  agencyName?: string
  storeName?: string
  businessDistrictName?: string
  industryCategoryNames?: string[]
  storeAddress?: string
  childMinAge?: number
  childMaxAge?: number | null
  courseQuantity?: number
  singleCourseDuration?: number
  existedDetails?: boolean
  phoneNumber?: string | number
  allowContact?: boolean
}

const handleCall = (phoneNumber: string | number) => {
  wx.makePhoneCall({
    phoneNumber: `${phoneNumber}`,
  })
}

const getAgeRange = (childMinAge: number, childMaxAge: number) => {
  let result = `${childMinAge}岁`
  if (childMaxAge > 0) {
    result += `至${childMaxAge}岁`
  } else {
    result += '以上'
  }
  return result
}

const props = defineProps({
  filterList: {
    type: Array<MerchantItem>,
    default: () => [],
  },
  selectMerchantList: {
    type: Array<MerchantItem>,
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

const isActive = (agencyId: number, storeId: number) =>
  props.selectMerchantList.some((item) => item.agencyId === agencyId && item.storeId === storeId)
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
    font-size: 24rpx;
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
        font-size: 20rpx;
        color: #999999;
        display: flex;
        align-items: center;

        .icon {
          width: 20rpx;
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
        align-items: flex-start;
        gap: 8rpx;

        .name {
          font-size: 28rpx;
          color: #13111a;
          max-width: 200rpx;
          overflow: hidden;
          text-overflow: ellipsis;
          flex-shrink: 0;
          white-space: nowrap;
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
            font-size: 24rpx;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 24rpx;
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

        .businessDistrictName {
          font-size: 24rpx;
          color: #666666;
        }

        .storeTime {
          display: flex;
          margin-top: 4rpx;
          .text {
            font-size: 20rpx;
            color: #999999;
          }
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
            font-size: 24rpx;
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
            font-size: 24rpx;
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
