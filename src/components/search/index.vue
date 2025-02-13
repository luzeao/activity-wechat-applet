<script setup lang="ts">
import { useCommonStore } from '@/stores'
import { getSearchAddress } from '@/api/activity'
import { reactive } from 'vue'

const commonStore = useCommonStore()
const emits = defineEmits(['changeVal'])
const props = defineProps({
  defaultVal: {
    type: String,
    default: '',
  },
  inpType: {
    type: String,
    default: 'input',
  },
  type: {
    type: String,
    default: 'text',
  },
  parentStyle: {
    type: String,
    default: 'width: 100%; height: 80rpx;',
  },
  style: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '请输入',
  },

  // 针对搜索的数据源在外部情况
  sourceData: {
    type: Array,
    default: () => [],
  },
})
const state = reactive({
  keyword: '',
  searchData: [],
  // 地址时 处理下拉框状态
  addressPopup: false,
}) as any

// input 事件
const searchKeyword = async (ev: any) => {
  state.keyword = ev.target.value
  await handleSearchType(ev.target.value)
  state.addressPopup = state.keyword && state.searchData?.length ? true : false
}

// 处理不同类型的搜索逻辑
const handleSearchType = async (keyword: string) => {
  switch (props.inpType) {
    case 'SelectAddress':
      await fetchAddress(keyword)
      break
    case 'GroupMapSearch':
      filterGroupMapSearch(keyword)
      break
    default:
      break
  }
}

// 获取地址数据
const fetchAddress = async (keyword: string) => {
  const addressRes = await getSearchAddress({
    cityCode: commonStore.commonData?.cityId || '',
    keyword,
  })
  state.searchData =
    addressRes.data?.items?.map((items: any) => ({
      ...items,
      text: items.title,
      value: items.title,
    })) || []
}

// 过滤 GroupMapSearch 数据
const filterGroupMapSearch = (keyword: string) => {
  state.searchData = props.sourceData?.filter((items: any) => items?.clueAddress?.indexOf(keyword) > -1) || []
}

// 选择下拉框数据
const selectRow = (row: any) => {
  state.addressPopup = false
  emits('changeVal', row)
}
</script>

<template>
  <view class="my-search" :style="props.parentStyle">
    <input v-if="props.inpType === 'input'" :style="props.style" :type="props.type" :placeholder="props.placeholder" />

    <view class="address-views" v-if="props.inpType === 'SelectAddress'" :style="props.parentStyle">
      <input @input="searchKeyword" :style="props.style" :type="props.type" :placeholder="props.placeholder" />
      <view v-if="state.addressPopup" class="address-items">
        <view @click="selectRow(items)" class="address-item" v-for="(items, index) in state.searchData" :key="index">
          <image src="@/assets/images/pos.svg" />
          <view>
            <view>{{ items.address }}</view>
            <view>{{ items.text }}</view>
          </view>
        </view>
      </view>
    </view>

    <view class="address-views" v-if="props.inpType === 'GroupMapSearch'" :style="props.parentStyle">
      <input @input="searchKeyword" :style="props.style" :type="props.type" :placeholder="props.placeholder" />
      <view v-if="state.addressPopup" class="address-items">
        <view @click="selectRow(items)" class="address-item" v-for="(items, index) in state.searchData" :key="index">
          <view>
            <view style="color: black; font-size: 16px">{{ items.industryCategoryName }}</view>
            <view style="color: #333333; font-size: 12px">{{ items.clueAddress }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.my-search {
  width: 100%;
  .address-views {
    width: 100%;
    background: white;
    > input {
      height: 80rpx;
      width: 100%;
      display: inline-block;
      padding-left: 12px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    }
    .address-items {
      width: calc(100% - 48rpx);
      max-height: 600rpx;
      overflow-y: auto;
      background: white;
      padding: 0 24rpx;
      .address-item {
        width: 100%;
        height: 98rpx;
        display: flex;
        align-items: center;
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        flex: 1;
        image {
          width: 48rpx;
          height: 48rpx;
          margin-right: 24rpx;
        }
        > view {
          width: calc(100% - 72rpx);
          > view:nth-child(1) {
            width: 100%;
            font-size: 12px;
            color: #999999;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          > view:nth-child(2) {
            width: 100%;
            font-size: 14px;
            margin-top: 8rpx;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
    }
  }
}
</style>
