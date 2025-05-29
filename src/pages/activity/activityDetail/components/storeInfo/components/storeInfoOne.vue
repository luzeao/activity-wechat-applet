<template>
  <view class="store-container">
    <view class="top-container">
      <view class="top-container-title">共有3家门店，看看哪家离你更近</view>
      <view class="view-all-store" @click="viewAllStore">查看全部门店 ></view>
    </view>
    <view class="bottom-container">
      <view class="store-info-item">
        <view class="store-info-name">
          <image class="store-info-icon" :src="storeInfo.icon" />
          <view class="store-info-name-text">{{ storeInfo.name }}</view>
        </view>
        <view class="store-info-phone">
          联系门店
          <image src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/store/phone-icon.png" />
        </view>
      </view>
      <view class="tags-list">
        <view class="tags" v-for="(item, index) in storeInfo.tags" :key="index">
          {{ item }}
        </view>
      </view>
      <view class="store-info-item">
        {{ storeInfo.storeName }}
      </view>
      <view class="store-info-item">
        <view class="store-info-address">
          <image src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/store/location-icon.png" />
          {{ storeInfo.address }}
        </view>
        <view class="store-info-distance">
          {{ storeInfo.distance }}
        </view>
      </view>
      <map
        name="map"
        class="map"
        :latitude="currentLocation.latitude"
        :longitude="currentLocation.longitude"
        :markers="storeInfo.markers"
        :enable-zoom="false"
        :enable-scroll="false"
        :scale="14"
      ></map>
    </view>
  </view>
  <uni-popup ref="popup" type="bottom" :safe-area="false">
    <view class="popup-container">
      <view class="popup-title">
        联系商家
        <image src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/close-icon.png" @click="popup.close()" />
      </view>
      <view class="popup-content">
        <view class="store-contianer">
          <view class="store-item" v-for="(item, index) in storeList" :key="index">
            <view class="store-info-item">
              <view class="store-info-name">
                <image class="store-info-icon" :src="item.icon" />
                <view class="store-info-name-text">{{ item.name }}</view>
              </view>
              <view class="store-info-phone">
                联系门店
                <image src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/store/phone-icon.png" />
              </view>
            </view>
            <view class="tags-list">
              <view class="tags" v-for="(tag, index) in item.tags" :key="index">
                {{ tag }}
              </view>
            </view>
            <view class="store-info-item">
              {{ item.storeName }}
            </view>
            <view class="store-info-item">
              <view class="store-info-address">
                <image src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/store/location-icon.png" />
                {{ item.address }}
              </view>
              <view class="store-info-distance">
                {{ item.distance }}
              </view>
            </view>
            <map
              name="map"
              class="map"
              :latitude="item.latitude"
              :longitude="item.longitude"
              :markers="item.markers"
              :enable-zoom="false"
              :enable-scroll="false"
              :scale="14"
            ></map>
          </view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'

defineProps<{
  activityId: string
}>()
// 联系商家弹窗
const popup = ref<any>()

// 当前经纬度
const currentLocation = reactive<any>({
  latitude: 33.97113, // 纬度
  longitude: 114.0406, // 经度
})

// 展示出来的门店信息数据
const storeInfo = ref<any>({
  name: '门店名称',
  phone: '门店电话',
  icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  tags: ['标签1', '标签2', '标签3'],
  address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
  storeName: '安徽省淮北市濉溪县恒大名都店',
  distance: '1.2km',
  storeId: '1234567890',
  latitude: 32.04487,
  longitude: 112.13555,
  markers: [
    {
      id: '1234567890',
      latitude: 32.04487,
      longitude: 112.13555,
      iconPath: '/static/map-location.png',
      width: 30,
      height: 30,
      callout: {
        content: '门店名称',
        color: '#333333',
        fontSize: 14,
        borderWidth: 0,
        borderRadius: 5,
        borderColor: '#000000',
        bgColor: '#fff',
        padding: 5,
        display: 'ALWAYS',
        textAlign: 'center',
      },
    },
  ],
})

// 门店列表
const storeList = ref<any[]>([
  {
    name: '门店名称',
    phone: '门店电话',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    tags: ['标签1', '标签2', '标签3'],
    address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
    storeName: '安徽省淮北市濉溪县恒大名都店',
    distance: '1.2km',
    storeId: '1234567890',
    latitude: 32.04487,
    longitude: 112.13555,
    markers: [
      {
        id: '1234567890',
        latitude: 32.04487,
        longitude: 112.13555,
        iconPath: '/static/map-location.png',
        width: 30,
        height: 30,
        callout: {
          content: '门店名称',
          color: '#333333',
          fontSize: 14,
          borderWidth: 0,
          borderRadius: 5,
          borderColor: '#000000',
          bgColor: '#fff',
          padding: 5,
          display: 'ALWAYS',
          textAlign: 'center',
        },
      },
    ],
  },
  {
    name: '门店名称',
    phone: '门店电话',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    tags: ['标签1', '标签2', '标签3'],
    address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
    storeName: '安徽省淮北市濉溪县恒大名都店',
    distance: '1.2km',
    storeId: '1234567890',
    latitude: 32.04487,
    longitude: 112.13555,
    markers: [
      {
        id: '1234567890',
        latitude: 32.04487,
        longitude: 112.13555,
        iconPath: '/static/map-location.png',
        width: 30,
        height: 30,
        callout: {
          content: '门店名称',
          color: '#333333',
          fontSize: 14,
          borderWidth: 0,
          borderRadius: 5,
          borderColor: '#000000',
          bgColor: '#fff',
          padding: 5,
          display: 'ALWAYS',
          textAlign: 'center',
        },
      },
    ],
  },
  {
    name: '门店名称',
    phone: '门店电话',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    tags: ['标签1', '标签2', '标签3'],
    address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
    storeName: '安徽省淮北市濉溪县恒大名都店',
    distance: '1.2km',
    storeId: '1234567890',
    latitude: 32.04487,
    longitude: 112.13555,
    markers: [
      {
        id: '1234567890',
        latitude: 32.04487,
        longitude: 112.13555,
        iconPath: '/static/map-location.png',
        width: 30,
        height: 30,
        callout: {
          content: '门店名称',
          color: '#333333',
          fontSize: 14,
          borderWidth: 0,
          borderRadius: 5,
          borderColor: '#000000',
          bgColor: '#fff',
          padding: 5,
          display: 'ALWAYS',
          textAlign: 'center',
        },
      },
    ],
  },
])

/**
 * 查看全部门店
 */
const viewAllStore = () => {
  popup.value?.open()
}

onMounted(() => {
  // 获取当前经纬度
  uni.getLocation({
    type: 'wgs84',
    success: (res) => {
      console.log(res)
      currentLocation.latitude = res.latitude
      currentLocation.longitude = res.longitude
    },
  })
})
</script>

<style lang="scss" scoped>
.store-container {
  width: 710rpx;
  padding: 20rpx;
  margin-bottom: 40rpx;
}
.top-container {
  width: 100%;
  height: 82rpx;
  background: rgba(255, 88, 88, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 16rpx 16rpx 0rpx 0rpx;
  padding: 0 20rpx;
  .top-container-title {
    font-weight: normal;
    font-size: 24rpx;
    color: #ff5858;
  }
  .view-all-store {
    font-weight: bold;
    font-size: 28rpx;
    color: #ff5858;
  }
}
.bottom-container {
  width: 100%;
  background: #fff;
  border-radius: 0rpx 0rpx 16rpx 16rpx;
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  .store-info-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 28rpx;
    color: #333333;
    .store-info-name {
      flex: 1;
      display: flex;
      align-items: center;
      .store-info-icon {
        width: 40rpx;
        height: 40rpx;
        flex-shrink: 0;
      }
      .store-info-name-text {
        font-weight: bold;
        font-size: 30rpx;
        color: #333333;
        flex: 1;
        margin-left: 20rpx;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
    .store-info-phone {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      font-size: 24rpx;
      color: #048aff;
      gap: 12rpx;
      image {
        width: 20rpx;
        height: 20rpx;
      }
    }

    .store-info-address {
      display: flex;
      align-items: center;
      font-weight: 400;
      font-size: 24rpx;
      color: #999999;
      image {
        width: 24rpx;
        height: 24rpx;
      }
    }
    .store-info-distance {
      font-size: 24rpx;
      color: #ff5858;
    }
  }
  .tags-list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16rpx;
    .tags {
      height: 34rpx;
      padding: 0 16rpx;
      background-color: #f2ebfd;
      font-weight: 400;
      font-size: 24rpx;
      color: #8041e6;
      line-height: 33rpx;
      border-radius: 4rpx;
    }
  }
  .map {
    width: 100%;
    height: 300rpx;
  }
}
.popup-container {
  width: 750rpx;
  height: 759rpx;
  background: #fff;
  border-radius: 32rpx 32rpx 0rpx 0rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .popup-title {
    width: 100%;
    height: 110rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 20rpx;
    font-weight: 600;
    font-size: 36rpx;
    color: #333333;
    image {
      width: 50rpx;
      height: 50rpx;
    }
  }
  .popup-content {
    width: 100vw;
    .store-contianer {
      display: flex;
      width: 100vw;
      overflow-x: auto;
      gap: 20rpx;
      padding: 0 20rpx;
      .store-item {
        flex-shrink: 0;
        width: 710rpx;
        background: #f8f7fa;
        border-radius: 24rpx;
        padding: 20rpx;
        display: flex;
        flex-direction: column;
        gap: 20rpx;
        .store-info-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 28rpx;
          color: #333333;
          .store-info-name {
            flex: 1;
            display: flex;
            align-items: center;
            .store-info-icon {
              width: 40rpx;
              height: 40rpx;
              flex-shrink: 0;
            }
            .store-info-name-text {
              font-weight: bold;
              font-size: 30rpx;
              color: #333333;
              flex: 1;
              margin-left: 20rpx;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
          .store-info-phone {
            flex-shrink: 0;
            display: flex;
            align-items: center;
            font-size: 24rpx;
            color: #048aff;
            gap: 12rpx;
            image {
              width: 20rpx;
              height: 20rpx;
            }
          }

          .store-info-address {
            display: flex;
            align-items: center;
            font-weight: 400;
            font-size: 24rpx;
            color: #999999;
            image {
              width: 24rpx;
              height: 24rpx;
            }
          }
          .store-info-distance {
            font-size: 24rpx;
            color: #ff5858;
          }
        }
        .tags-list {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16rpx;
          .tags {
            height: 34rpx;
            padding: 0 16rpx;
            background-color: #f2ebfd;
            font-weight: 400;
            font-size: 24rpx;
            color: #8041e6;
            line-height: 33rpx;
            border-radius: 4rpx;
          }
        }
        .map {
          width: 100%;
          height: 300rpx;
        }
      }
    }
  }
}
</style>
