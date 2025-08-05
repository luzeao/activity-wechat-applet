<template>
  <view class="server-list">
    <view class="server-item" v-for="(item, index) in list" :key="index">
      <view class="left">
        <view class="item">联系人：{{ item.serviceName }}</view>
        <view class="item" @click="callPhone(item.phoneNumber)">
          手机号：{{ phone(item.phoneNumber || '') }}
          <image
            src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/store/phone-icon.png"
            style="width: 40rpx; height: 40rpx"
          />
        </view>
        <view class="item">城市名：{{ item.cityName }}</view>
      </view>
      <view class="right" v-if="item.existedQrCode" @click="showQrCode(item.cityId)">
        <view class="qr-code">
          <image
            src="https://oss-test.qieziyk.com/project/customer-wechat-applet/index/qrcode-empty.png"
            mode="scaleToFill"
          />
        </view>
        点击查看二维码
      </view>
    </view>
  </view>
  <uni-popup ref="popup" type="dialog">
    <view class="qrcode-content">
      <image
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-white.png"
        class="close-icon"
        @click="popup.close()"
      />
      <image :src="qrCode" class="qr-code" />
      <view class="qr-code-text">扫码联系客服</view>
    </view>
  </uni-popup>
</template>
<script setup lang="ts">
import { getSettledCityServiceQrcodeAPI, getSettledCityServicesAPI } from '@/https/component'
import { SettledCityServiceRecordVo } from '@/https/component/index.d'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { useLocationStore } from '@/stores/index'

const { userLocation } = useLocationStore()

const list = ref<SettledCityServiceRecordVo[]>([])

const qrCode = ref<string>('')
const popup = ref()
/**
 * 手机号脱敏
 * @param phone 电话号
 */
const phone = (phone: string) => {
  return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1****$2')
}

/**
 * 获取列表数据
 */
const getList = async () => {
  const { items } = await getSettledCityServicesAPI({ cityId: userLocation.cityId?.toString() || '' })
  list.value = items
}

/**
 * 点击查看二维码
 *
 */
const showQrCode = async (cityId: string) => {
  const { data } = await getSettledCityServiceQrcodeAPI(cityId)
  qrCode.value = data
  popup.value.open()
}
/**
 * 点击联系客服电话
 * @param phone 电话号
 */
const callPhone = (phone: string) => {
  uni.makePhoneCall({
    phoneNumber: phone,
  })
}

onLoad(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.server-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20rpx;
  padding-top: 20rpx;
}
.server-item {
  width: 710rpx;
  height: 222rpx;
  background: #ffffff;
  border-radius: 16rpx 16rpx 16rpx 16rpx;
  display: flex;
  align-items: center;
  padding: 30rpx 20rpx;
  .left {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 17rpx;
    .item {
      display: flex;
      align-items: center;
      font-weight: normal;
      font-size: 32rpx;
      color: #0d0919;
    }
  }
  .right {
    width: 200rpx;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rpx;
    font-weight: normal;
    font-size: 28rpx;
    color: #8041e6;
    line-height: 40rpx;
    .qr-code {
      width: 120rpx;
      height: 120rpx;
      image {
        width: 100%;
        height: 100%;
      }
    }
  }
}
.qrcode-content {
  width: 640rpx;
  height: 715rpx;
  background: #ffffff;
  border-radius: 24rpx 24rpx 24rpx 24rpx;
  border: 1rpx solid #707070;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx;
  gap: 30rpx;
  .qr-code {
    width: 560rpx;
    height: 560rpx;
  }
  .qr-code-text {
    font-weight: normal;
    font-size: 32rpx;
    color: #8041e6;
    line-height: 45rpx;
  }
  .close-icon {
    width: 60rpx;
    height: 60rpx;
    position: absolute;
    bottom: -138rpx;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
