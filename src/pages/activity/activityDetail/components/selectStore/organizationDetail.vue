<template>
  <view class="organization-content" v-if="isNotEmpty(organizationDetailInfo)">
    <view class="bg"></view>
    <navigationBar :background="'linear-gradient( 180deg, #8041E6 0%, #B592EF 100%);'">
      <template>
        <view class="custom-navigation-bar">
          <image
            class="left_icon_back"
            mode="widthFix"
            :src="localImageUrl('images/back-icon-black.png')"
            @click="prevPage"
          ></image>
          <view class="title"> 商家信息 </view>
        </view>
      </template>
    </navigationBar>
    <view class="content">
      <view class="logo">
        <image
          :src="organizationDetailInfo.merchantLogo"
          mode="scaleToFill"
          v-if="organizationDetailInfo.merchantLogo"
        />
        <view v-else class="name">{{ organizationDetailInfo.merchantName[0] }}</view>
      </view>
      <view class="store-name">{{ organizationDetailInfo.merchantName }}</view>
      <view class="store-info" v-if="isNotEmpty(storeList)">
        <view class="store-info-item title">
          {{ storeList[0].storeName }}
          <span class="store-info-item-more" @click="showPopop">共有3家门店 ></span>
        </view>
        <view class="store-info-item info">
          {{ storeList[0].chinaRegionName }}
          <span class="distans">{{ storeList[0].distance }}</span>
        </view>
        <view class="store-info-item info address">
          <image class="img" :src="localImageUrl('images/address_icon.svg')"></image>
          <view class="addresstext">{{ storeList[0].storeAddress }}</view>
        </view>
      </view>
      <view class="image-list">
        <image
          v-for="item in organizationDetailInfo.publicityPictureUrls"
          :key="item"
          src="https://picsum.photos/200/200?random=2"
          mode="widthFix"
          class="item"
        />
      </view>
    </view>
  </view>
  <uni-popup ref="popup" type="bottom" :safe-area="false" @touchmove.stop.prevent>
    <view class="popup-content" v-if="isNotEmpty(storeList)">
      <view class="title">
        全部门店（{{ storeList.length }}）
        <image
          src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon.png"
          @click="popup.close()"
        />
      </view>

      <view class="store-info" v-for="item in storeList" :key="item.storeId">
        <view class="store-info-item title" style="margin-bottom: 0">
          {{ item.storeName }}
        </view>
        <view class="store-info-item info">
          {{ item.chinaRegionName }}
          <span class="distans">{{ item.distance }}</span>
        </view>
        <view class="store-info-item info address">
          <image class="img" :src="localImageUrl('images/address_icon.svg')"></image>

          <view class="addresstext">{{ item.storeAddress }}</view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { getActivityMerchantInfoAPI, getMerchantStoreRecordAPI } from '@/https/activity'
import { isNotEmpty, localImageUrl } from '@/utils/common'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { useLocationStore } from '@/stores/index'
import { ActivityMerchantInfoVo, MerchantStoreRecordVo } from '@/https/activity/index.d'

const { userLocation } = useLocationStore()

const organizationDetailInfo = ref<ActivityMerchantInfoVo>({} as ActivityMerchantInfoVo) // 商家详情
const merchantId = ref<string>() // 商家id
const storeList = ref<MerchantStoreRecordVo[]>([] as MerchantStoreRecordVo[]) // 门店列表
const popup = ref()

/**
 * 更多门店弹窗
 */
const showPopop = () => {
  popup.value.open()
}
/**
 * 返回上一页
 */
const prevPage = () => {
  uni.navigateBack()
}

/**
 * 初始化
 */
const init = async () => {
  const infoData = await getActivityMerchantInfoAPI(merchantId.value)
  organizationDetailInfo.value = infoData
  const { items } = await getMerchantStoreRecordAPI({
    merchantId: merchantId.value as unknown as string,
    lat: userLocation.latitude as unknown as string,
    lng: userLocation.longitude as unknown as string,
  })
  storeList.value = items
}

onLoad((options: any) => {
  if (options.merchantId) {
    merchantId.value = options.merchantId
    init()
  }
})
</script>

<style scoped lang="scss">
.custom-navigation-bar {
  width: 100%;
  display: flex;
  padding: 15 * 2rpx;
  .left_icon_back {
    width: 12 * 2rpx;
    height: 24 * 2rpx;
    color: rgba($color: #000, $alpha: 0.9);
  }

  .title {
    // 12 * 2rpx + 17 * 2rpx;
    margin-left: calc(50% - 50 * 2rpx);
    font-size: 17 * 2rpx;
    color: #000;
  }
}
.organization-content {
  width: 100%;
  padding: 20rpx;
  height: 100vh;

  .bg {
    width: 100%;
    height: 100vh;
    position: fixed;
    top: 0;
    left: 0;
    background: linear-gradient(180deg, #8041e6 0%, #f8f7fa 24%, #f8f7fa 100%);
    z-index: 0;
  }
}
.content {
  width: 100%;
  position: relative;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;

  .logo {
    width: 120rpx;
    height: 120rpx;
    background: #eaeaea;
    border: 1rpx solid #ffffff;
    border-radius: 8rpx;
    margin-bottom: 22rpx;
    overflow: hidden;
    background-color: #8041e6;
    display: flex;
    align-items: center;
    justify-content: center;
    .name {
      font-size: 32rpx;
      color: #fff;
    }
    image {
      width: 100%;
      height: 100%;
    }
  }
  .store-name {
    font-weight: bold;
    font-size: 32rpx;
    color: #0d0919;
  }

  .store-info {
    width: 710rpx;
    height: 185rpx;
    background: #ffffff;
    border-radius: 16rpx 16rpx 16rpx 16rpx;
    margin-top: 20rpx;
    margin-bottom: 22rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 20rpx;
    .store-info-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      &.title {
        font-weight: bold;
        font-size: 32rpx;
        color: #0d0919;
      }
      &.info {
        font-size: 28rpx;
        color: #333333;
      }
      &.address {
        width: 650rpx;
        overflow: hidden;
        justify-content: flex-start;
        .addresstext {
          flex: 1;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
      }
      .store-info-item-more {
        font-size: 28rpx;
        color: #999999;
      }
      .img {
        width: 24rpx;
        height: 24rpx;
        margin-right: 10rpx;
        flex-shrink: 0;
      }
      .distans {
        font-size: 28rpx;
        color: #008eff;
      }
    }
  }
  .image-list {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    .item {
      width: 100%;
      border-radius: 16rpx;
    }
  }
}
.popup-content {
  width: 750rpx;
  height: 1167rpx;
  background: #f8f7fa;
  border-radius: 32rpx 32rpx 0rpx 0rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 20rpx;
  overflow-y: auto;
  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
    font-size: 32rpx;
    color: #0d0919;
    margin-bottom: 30rpx;
    image {
      width: 50rpx;
      height: 50rpx;
    }
  }

  .store-info {
    width: 100%;
    height: 185rpx;
    background: #ffffff;
    border-radius: 16rpx 16rpx 16rpx 16rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 20rpx;
    margin-bottom: 20rpx;
    .store-info-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      &.title {
        font-weight: bold;
        font-size: 32rpx;
        color: #0d0919;
      }
      &.info {
        font-size: 28rpx;
        color: #333333;
      }
      &.address {
        width: 650rpx;
        justify-content: flex-start;

        overflow: hidden;

        .addresstext {
          flex: 1;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
      }
      .store-info-item-more {
        font-size: 28rpx;
        color: #999999;
      }
      .img {
        width: 24rpx;
        height: 24rpx;
        margin-right: 10rpx;
        flex-shrink: 0;
      }
      .distans {
        font-size: 28rpx;
        color: #008eff;
      }
    }
  }
}
</style>
