<template>
  <!-- <navigationBar :background="'#ffffff'" :title="'开团'"></navigationBar> -->
  <view class="open">
    <cover-view class="open-tab open-tab-type1">
      <cover-view
        class="open-tab-item"
        :class="{ active: activeIndex == index }"
        v-for="(item, index) in tabsList"
        :key="index"
        @click="tabClick(item, index)"
        >{{ item }}</cover-view
      >
    </cover-view>
    <view v-show="activeIndex == 0" class="open-list-content list-content">
      <template v-if="listLoading">
        <listItem v-for="(item, index) in activityList" :key="index" :item="item" type="other"></listItem>
        <notdata v-if="activityList.length === 0" type="event"></notdata>
      </template>
    </view>
  </view>
  <tabber></tabber>
</template>

<script setup lang="ts">
import { apiBusinessActivityRecords } from '@/api/activity'
import listItem from '@/components/common/listItem.vue'
import { ref, reactive, onMounted } from 'vue'
import refreshHooks from '@/core/hooks/refresh'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { useCommonStore } from '@/stores'

const commonStore = useCommonStore()
const tabsList = ref(['商家活动开团', '自由需求开团'])
const activeIndex = ref(0)
const activityList = ref([])
const listLoading = ref(false)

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
const getList = async () => {
  try {
    await getApiList()
  } catch (e) {
    console.log(e)
  } finally {
    listLoading.value = true
  }
}
const reset = () => {
  queryData.pageIndex = 1
}
const { listInfo } = refreshHooks(getList, reset)
const getApiList = async () => {
  try {
    const res = await apiBusinessActivityRecords<Record<string, any>>({...queryData, activityTypes: 1})
    const { data, code } = res
    if (code == 2000) {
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

  
const tabClick = (item: any, index: number) => {
  if (index === 1) {
    uni.navigateTo({
      url: '/pages/index/freemap'
    })
  }
  activeIndex.value = index
}

onShow(() => {
	queryData.pageIndex = 1;
	activeIndex.value = 0;
	queryData.cityId = commonStore.commonData?.cityId;
	getList()
})
</script>

<style lang="scss">
body,
html {
  background: #f7f7f7;
}
.open {
  display: flex;
  flex-direction: column;
  position: relative;
  width: 750rpx;
  // height: calc(100vh - 124rpx);
  // // height: calc(100vh - 204rpx);
  // height: 100vh;
  background: #f7f7f7;
  box-sizing: border-box;
  &-tab {
    position: fixed;
    top: 0;
    left: 0;
    width: 750rpx;
    height: 100rpx;
    background: #ffffff;
    margin-bottom: 10rpx;
    z-index: 2;
    &-item {
      display: flex;
      align-items: center;
      justify-content: center;
    }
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
  .list-item {
    margin-top: 20rpx;
    padding-top: 30rpx;
    padding-bottom: 30rpx;
    background: #ffffff;
    border-radius: 32rpx;
  }
  .open-list-content{
	  padding-top: 100rpx;
	  padding-bottom: 70rpx;
  }
}
</style>
