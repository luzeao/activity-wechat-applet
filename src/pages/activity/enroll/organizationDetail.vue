<template>
  <div>
    <view class="banner" v-if="organizationDetailInfo.publicityCoverPictureUrl">
      <image class="img" :src="organizationDetailInfo.publicityCoverPictureUrl" />
    </view>
    <view class="store-box">
      <view class="title">
        <view class="agencyName">{{ organizationDetailInfo.agencyName }}</view>
        <view class="callBtn" v-if="isAllowContact" @click="callMerchant">
          <image src="https://oss.qieziyk.com/project/customer-wechat-applet/icons/call-icon-fff.png" class="img" />
          联系商家
        </view>
      </view>
      <view class="agencyList">
        <view class="agencyItem" v-for="item in storeList" :key="item.storeId">
          <view class="name">{{ item.storeName }}</view>
          <view class="address">
            <view class="icon">
              <image class="img" src="https://oss.qieziyk.com/project/customer-wechat-applet/images/address_icon.svg" />
            </view>

            <view class="area">
              {{ item.storeAddress }}
              <span class="distance" v-if="item.distance">距您{{ item.distance }}m</span>
            </view>
          </view>
        </view>
      </view>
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
import { isNotEmpty, parseBoolean } from '@/utils/common'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'

const organizationDetailInfo = ref<any>({})
const storeList = ref<any>()
const callMerchant = () => {
  uni.makePhoneCall({
    phoneNumber: organizationDetailInfo.value.phoneNumber,
  })
}
const init = async () => {
  const infoData = await getActivityMerchantInfoAPI(merchantId.value)
  organizationDetailInfo.value = infoData
  uni.setNavigationBarTitle({
    title: organizationDetailInfo.value.agencyName,
  })

  const { items } = await getActivityMerchantStoreRecordAPI({
    agencyId: merchantId.value,
  })
  storeList.value = items
}
const merchantId = ref<string>()
const isAllowContact = ref<boolean>(false)

onLoad((options: any) => {
  const { agencyId, allowContact } = options
  isAllowContact.value = parseBoolean(allowContact)
  merchantId.value = agencyId
  init()
})
</script>

<style scoped lang="scss">
.banner {
  width: 100%;
  height: 562rpx;

  .img {
    width: 100%;
    height: 100%;
    display: block;
  }
}

.store-box {
  padding: 20rpx;

  .title {
    height: 96rpx;
    background-color: #fff;
    border-radius: 16rpx 16rpx 0 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20rpx 0 30rpx;

    .agencyName {
      color: rgb(19, 17, 26);
      font-weight: 500;
      font-size: 28rpx;
    }

    .callBtn {
      width: 196rpx;
      height: 64rpx;
      border-radius: 40rpx;
      color: #fff;
      background-color: rgb(64, 158, 255);
      display: flex;
      align-items: center;
      justify-content: center;

      .img {
        width: 24rpx;
        height: 24rpx;
        display: block;
        margin-right: 12rpx;
      }
    }
  }

  .agencyList {
    background-color: #fff;
    width: 100%;
    max-height: 341rpx;
    overflow-y: auto;
    border-radius: 0 0 16rpx 16rpx;
    padding: 10rpx 30rpx 30rpx 30rpx;

    .agencyItem {
      width: 100%;
      margin-bottom: 20rpx;

      .name {
        font-size: 24rpx;
        color: #4d4b53;
        line-height: 36rpx;
      }

      .address {
        display: flex;
        line-height: 36rpx;

        .icon {
          width: 36rpx;
          height: 36rpx;
          flex-shrink: 0;

          image {
            width: 100%;
            height: 100%;
          }
        }

        .area {
          font-size: 24rpx;
          color: #4d4b53;

          .distance {
            margin-left: 48rpx;
            font-size: 20rpx;
            color: #999999;
          }
        }
      }
    }
  }
}

.storeDetail {
  display: flex;
  flex-direction: column;
  align-items: center;

  .img {
    width: 100vw;
    display: block;
  }
}
</style>
