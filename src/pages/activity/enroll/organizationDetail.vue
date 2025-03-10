<template>
  <div>
    <view class="banner" v-if="organizationDetailInfo.publicityCoverPictureUrl">
      <image class="img" mode="aspectFit" :src="organizationDetailInfo.publicityCoverPictureUrl || ''" />
    </view>
    <view class="agencyList">
      <!-- <swiper class="swiper" circular :indicator-dots="false" :autoplay="false" :duration="1500"> -->
      <!-- <swiper-item class="swiperItem" v-for="item in storeList" :key="item.storeId"> -->
      <view class="agencyItem" v-for="item in storeList" :key="item.storeId">
        <view class="logo">
          <image
            class="img"
            :src="organizationDetailInfo.agencyLogo"
            mode="aspectFit"
            v-if="organizationDetailInfo.agencyLogo"
          />
          <view class="empty" v-else>{{ organizationDetailInfo.agencyName[0] }}</view>
        </view>
        <view class="describe">
          <view class="name">{{ item.storeName }}</view>
          <view class="address">
            <view class="icon">
              <image class="img" mode="widthFix" src="@/assets/images/address_icon.svg" />
            </view>
            <view class="text">
              <view class="distance" v-if="item.distance">距您{{ item.distance }}m</view>
              <view class="area">{{ item.storeAddress }}</view>
            </view>
          </view>
        </view>
      </view>
      <!-- </swiper-item> -->

      <!-- </swiper> -->
    </view>
    <view class="storeDetail">
      <image
        class="img"
        mode="widthFix"
        :src="item"
        v-for="item in organizationDetailInfo.publicityPictureUrls"
        :key="item"
      />
    </view>
  </div>
</template>

<script setup lang="ts">
import { getActivityMerchantInfoAPI, getActivityMerchantStoreRecordAPI } from '@/https/activity'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'

const agencyId = ref()
const organizationDetailInfo = ref<any>({})
const storeList = ref<any>()

const init = async () => {
  const infoData = await getActivityMerchantInfoAPI(agencyId.value)
  organizationDetailInfo.value = infoData
  uni.setNavigationBarTitle({
    title: organizationDetailInfo.value.agencyName,
  })

  const { items } = await getActivityMerchantStoreRecordAPI({
    agencyId: agencyId.value,
  })
  storeList.value = items
}

onLoad((options: any) => {
  agencyId.value = options.agencyId
  init()
})
</script>

<style scoped lang="scss">
.banner {
  aspect-ratio: 430 / 235;
  width: 100%;
  height: auto;
  background-color: #eee;

  .img {
    width: 100%;
    height: 100%;
    display: block;
  }
}

.agencyList {
  margin: 20rpx;
  overflow-x: scroll;
  display: flex;
  gap: 20rpx;

  &::-webkit-scrollbar {
    display: none;
  }

  .swiper {
    .swiperItem {
      height: fit-content !important;
    }
  }

  .agencyItem {
    flex-shrink: 0;
    width: 100%;
    box-sizing: border-box;
    padding: 30rpx;
    display: flex;
    gap: 24rpx;
    overflow: hidden;
    background-color: #fff;
    border-radius: 16rpx;

    .logo {
      width: 72rpx;
      height: 72rpx;
      border-radius: 8rpx;

      .img {
        width: 100%;
        height: 100%;
      }

      .empty {
        width: 100%;
        height: 100%;
        background-color: #8b6ef9;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24rpx;
      }
    }

    .describe {
      display: flex;
      flex-direction: column;
      gap: 20rpx;

      .name {
        color: #13111a;
        font-size: 28rpx;
        line-height: 1;
      }

      .address {
        display: flex;
        gap: 10rpx;

        .icon {
          width: 20rpx;

          .img {
            width: 100%;
          }
        }

        .text {
          display: flex;
          gap: 16rpx;

          .distance {
            font-size: 24rpx;
            color: rgb(76, 171, 254);
          }

          .area {
            color: rgb(77, 75, 83);
            font-size: 24rpx;
          }
        }
      }
    }
  }
}

.storeDetail {
  display: flex;
  flex-direction: column;
  padding: 20rpx;
  gap: 20rpx;

  .img {
    width: 100%;
    border-radius: 16rpx;
    overflow: hidden;
  }
}
</style>
