<template>
  <navigationBar
    :background="'linear-gradient( 180deg, rgba(28,162,255,0.6) 0%, rgba(255,255,255,0.5) 100%);'"
  ></navigationBar>
  <view class="index">
    <view class="index-header">
      <view class="index-position">
        <image class="index-position-icon" src="@/static/index/icon_position.png" mode="widthFix"></image
        >{{
          commonStore.commonData?.cityName && commonStore.commonData?.cityName
            ? `${commonStore.commonData?.cityName}-${commonStore.commonData?.cityName}`
            : ``
        }}</view
      >
      <view @click="openOtherProgram" class="index-shop">
        <image class="index-shop-icon" src="@/static/index/icon_shop.png" mode="widthFix"></image>申请入驻商家</view
      >
    </view>
    <view class="open-tab">
      <view
        class="open-tab-item"
        :class="{ active: activeIndex == index }"
        v-for="(item, index) in tabsList"
        :key="index"
        @click="tabClick(item, index)"
        >{{ item.categoryName }}</view
      >
    </view>
    <view class="list-content" v-if="myList.length > 0">
      <view class="list-content-title">我的</view>
      <listItem v-for="(item, index) in myList" :key="index" :item="item" type="my"></listItem>
    </view>
    <view class="list-content business-list">
      <view class="list-content-title">商家活动</view>
      <listItem v-for="(item, index) in activityList" :key="index" :item="item" type="other"></listItem>
    </view>
  </view>
  <tabber></tabber>
  <getPhone></getPhone>
</template>

<script setup lang="ts">
import { getPeddingRecords, apiActivityRecords, apiHomeCityPoint, apiHomeIndustryItems, apiCustomerRecords } from '@/api/activity'
import { getAgencyAppletParams } from "@/api/global";
import listItem from '@/components/common/listItem.vue'
import { onMounted, reactive, ref } from 'vue'
import { onHide, onLoad, onPageScroll, onShow } from '@dcloudio/uni-app'
import { getLocation } from '@/core/hooks/common'
import { useCommonStore } from '@/stores'
import refreshHooks from '@/core/hooks/refresh'
import { removeTrailingZeros, callbackTime } from "@/utils/common";

let timer = null
const commonStore = useCommonStore()
const title = ref('Hello')
const tabsList = ref([])
const activityList = ref([])
const myList = ref([
	{
		time: {
			minutes: 0,
			seconds: 0
		}
	}
])
const activeIndex = ref(0)
const tabClick = (item: Record<string, any>, index: number) => {
  activeIndex.value = index
  queryData.industryCategoryId = item.categoryId;
  queryData.pageIndex = 1;
  getList()
}
const queryData = reactive({
  activityType: '', // 活动类型
  agencyId: '', // 商家机构编号
  cityId: 0, // 城市编号
  industryCategoryId: 0, // 行业类目编号
  lat: 0, // 客户地理位置纬度
  lng: 0, // 客户地理位置经度
  pageIndex: 1, // 分页参数-页码
  pageSize: 10, // 分页参数-每页显示记录数量
})
const getList = () => {
  return Promise.all([getApiList(), getCustomerRecords()])
}
const reset = () => {
  queryData.pageIndex = 1
}
const { listInfo } = refreshHooks(getList, reset)
const getApiList = async () => {
  try {
    const res = await apiActivityRecords<Record<string, any>>(queryData)
    const { data, code } = res
    if (code == 2000) {
      data.items?.forEach(element => {
        element.priceAmount = element.price ? removeTrailingZeros(element.price)?.integer : 0;
        element.priceFlot = element.price ? removeTrailingZeros(element.price)?.fraction : '.00';
      });
      if (data.current != 1) {
        activityList.value = [...activityList.value, ...(data.items as never[])]
      } else {
        activityList.value = data.items as never[]
      }
      delete data.items
      queryData.pageIndex++
      listInfo.value = data
    } else {
      activityList.value = []
    }
  } catch (e) {
    console.log(e)
  }
}
// 根据坐标获取所属城市信息
const getHomeCityPoint = async () => {
  try {
    const res = await apiHomeCityPoint<Record<string, any>>({
      lat: commonStore.commonData?.lat,
      lng: commonStore.commonData?.lng,
    })
    const { data, code } = res
    if (code == 2000) {
      commonStore.setCommonData(data, [
        'cityId',
        'cityName',
        'districtId',
        'districtName',
        'provinceId',
        'provinceName',
        'streetName',
      ])
	  queryData.cityId = data?.cityId || 330100;
      await getHomeIndustryItems(data?.cityId)
    }
  } catch (e) {
    console.log(e)
  }
}
// 根据城市获取行业类目
const getHomeIndustryItems = async (cityId: number = commonStore.commonData?.cityId) => {
  try {
    const res = await apiHomeIndustryItems<Record<string, any>>({
      cityId: cityId || '',
    })
    const { data, code } = res
    if (code == 2000) {
      tabsList.value = data.items
      queryData.industryCategoryId = data?.items?.length ? data?.items?.[0]?.categoryId : 0;
      getList();
    } else {
      tabsList.value = []
    }
  } catch (e) {
    console.log(e)
    tabsList.value = []
  }
}
// 获取我的信息
const getCustomerRecords = async () => {
  // await new Promise<void>((resolve, reject) => {
  //   setTimeout(() => {
  //     resolve()
  //   }, 2000)
  // })
  try {
    const res = await getPeddingRecords<Record<string, any>>({
      orderState: '', // 订单状态
      pageIndex: 1, // 分页参数-页码
      pageSize: 10, // 分页参数-每页显示记录数量
    })
    const { data, code } = res
    if (code == 2000) {
	  timer = setInterval(() => {
		  myList.value = data.items?.map((items: any) => {
			  const amount = removeTrailingZeros(items.orderAmount);
			  return { ...items, price: items.orderAmount, priceAmount: amount?.integer, priceFlot: amount?.fraction, time: callbackTime(items?.paymentExpireTime) }
		  })
	  }, 1000)
    } else {
      myList.value = []
    }
  } catch (e) {
    console.log(e)
    myList.value = []
  }
}

// 跳转商家小程序
const openOtherProgram = async () => {
  const { data } = await getAgencyAppletParams() as any;
  uni.navigateToMiniProgram({
    appId: data?.appId,
    path: data?.path || "",
    extraData: data?.extraData || {},
    envVersion: data?.envVersion || "develop",
    shortLink: data?.shortLink || "",
    fail: function () {
      uni.showToast({
        title: "入驻失败"
      })
    }
  });
}

onLoad(async () => {
  try {
    await getLocation()
    queryData.lat = commonStore.commonData?.lat || 0
    queryData.lng = commonStore.commonData?.lng || 0
    await getHomeCityPoint()
	// uni.navigateTo({
	// 	url: `/pages/scan-code/list?id=E6076B5362D509FA`
	// })
  } catch (e) {
    console.log(e)
    getList()
  }
})
onHide(() => {
	if (timer) {
		clearInterval(timer);
	}
})
onPageScroll((res) => {
  uni.$emit('onPageScroll', res.scrollTop)
})
// onShow(() => {
//   getList()
// })
</script>

<style lang="scss">
.index {
  overflow: hidden;
  &-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 30rpx;
    margin-bottom: 40rpx;
  }
  &-position {
    display: flex;
    align-items: center;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 600;
    font-size: 32rpx;
    color: #222222;
    line-height: 36rpx;
    &-icon {
      width: 36rpx;
      height: 36rpx;
      margin-right: 10rpx;
    }
  }
  &-shop {
    width: 218rpx;
    height: 56rpx;
    background: #a9dd34;
    padding-left: 12rpx;
    border-radius: 28rpx 0rpx 0rpx 28rpx;
    display: flex;
    align-items: center;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 500;
    font-size: 24rpx;
    color: #ffffff;
    line-height: 34rpx;
    &-icon {
      width: 44rpx;
      height: 38rpx;
      margin-right: 2rpx;
      margin-top: -6rpx;
    }
  }
  .list-content {
    padding-bottom: 32rpx;
    &-title {
      padding: 10rpx 10rpx 10rpx 30rpx;
      box-sizing: border-box;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 32rpx;
      color: #222222;
      line-height: 44rpx;
    }
  }
  .business-list{
	  padding-bottom: 176rpx;
  }
}
</style>
