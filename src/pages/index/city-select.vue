<template>
  <uni-popup
    ref="popupRef"
    @change="popupChange"
    :is-mask-click="true"
    :safe-area="false"
    mask-background-color="rgba(0,0,0,0.8)"
  >
    <view class="dialog-view" @click.stop.prevent>
      <view class="index-header flex items-center justify-between">
        <view class="index-position flex">
          <view>{{ commonStore.commonData?.cityName || '' }}</view>
        </view>
        <view class="index-search flex items-center">
          <uni-icons type="search" size="20"></uni-icons>
          <view class="index-search-input">
            <input
              type="text"
              placeholder="搜索城市"
              placeholder-style="color: #999999"
              placeholder-class="index-search-placeholder"
              confirm-type="search"
            />
          </view>
        </view>
      </view>

      <view class="refresh-pos flex justify-between">
        <view class="left">
          <view style="font-size: 12px"> 当前定位 </view>
          <view class="flex items-center">
            <uni-icons type="paperplane" size="15"></uni-icons>
            <view style="font-weight: bold; font-size: 16px">{{ commonStore.commonData?.cityName || '' }}</view>
          </view>
        </view>
        <view class="right" style="color: blue" @click="resetPos">重新定位</view>
      </view>

      <view class="hot-city city-group">
        <view class="city-group-title">热门城市</view>
        <view class="city-group-ul flex flex-wrap">
          <view class="city-group-li" v-for="item in hotCity" :key="item.cityId" @click="onClick(item)">
            {{ item.cityName }}
          </view>
        </view>
      </view>

      <view class="city-group" v-for="item in citys" :key="item.keyId">
        <view class="city-group-title">{{ item.value }}</view>
        <view class="city-group-ul flex flex-wrap">
          <view
            class="city-group-li"
            v-for="city in item.children"
            :key="city.keyId"
            @click="onClick({ cityId: city.keyId, cityName: city.value })"
          >
            {{ city.value }}
          </view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useCommonStore } from '@/stores'
import { onLoad } from '@dcloudio/uni-app'
import { getChinaCity, getPopularCity } from '@/api/common'
import { useCustomLocation } from '@/core/hooks/common'

const popupRef = ref<any>()
const commonStore = useCommonStore()

const { getHomeCityPoint } = useCustomLocation()

const hotCity = ref([])
const citys = ref([])

const emits = defineEmits(['update:visible', 'reset'])
const popupChange = (e: any) => {
  emits('update:visible', e.show)
}

const resetPos = async () => {
  await getHomeCityPoint()
  emits('reset')
}
const init = async () => {
  getCitys()
  getPopularCitys()
}

const getCitys = async () => {
  const { data } = await getChinaCity()
  citys.value = data.items
}
const getPopularCitys = async () => {
  const { data } = await getPopularCity()
  hotCity.value = data.items
}

const onClick = (item: any) => {
  console.log('onClick', item)
  commonStore.setCommonData(item, ['cityId', 'cityName'])
  emits('reset')
}

onLoad(() => {
  init()
})

defineExpose({
  show: (type: string) => {
    popupRef.value?.open(type)
  },
  close: () => {
    popupRef.value?.close()
  },
})
</script>

<style lang="scss" scoped>
.dialog-view {
  max-height: 800rpx;
  padding: 4px 8px 4px;
  background: white;
  font-size: 14px;
  overflow: auto;
}
.hot-city {
  border: 1px solid #e5e5e5;
}
.refresh-pos {
  padding: 16px 0;
}
.city-group {
  padding: 8px;
  .city-group-title {
    padding-bottom: 8px;
    font-size: 14px;
    color: #333;
  }
  .city-group-ul {
    gap: 8px;
  }
  .city-group-li {
    min-height: 40rpx;
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 4px 8px;
  }
}

.index-header {
  height: 80rpx;
  padding: 0 8px;
}
.index-search {
  margin-left: 16px;
  padding: 4px;
  height: 35px;
  line-height: 35px;
  flex: 1;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 14px;

  .index-search-input {
    margin-left: 8px;
  }
}
</style>
