<template>
  <view class="page">
    <view class="search-container">
      <view class="input">
        <view class="city">襄阳</view>
        <input type="text" placeholder="搜索商家" class="search-input" />
        <view class="change-icon" v-if="contentType === 'list'" @click="changeType('map')">
          <image class="icon" src="@/assets/activity/icons/map-icon.png" />
          地图
        </view>
        <view class="change-icon" v-else @click="changeType('list')">
          <image class="icon" src="@/assets/activity/icons/list-icon.png" />
          列表
        </view>
      </view>
    </view>
    <DaDropdown
      v-if="isRefreshDropDownMenu"
      :dropdownMenu="dropdownMenuList"
      themeColor="#000"
      textColor="#333333"
      :duration="300"
      @confirm="handleConfirm"
      @open="handleOpen"
      @reset="handlerReast"
    >
    </DaDropdown>

    <view v-if="contentType === 'list'">
      <scroll-view
        class="content"
        scroll-y
        :lower-threshold="100"
        :show-scrollbar="false"
        @scrolltolower="loadMore"
        v-if="isNotEmpty(merchantList)"
      >
        <EtalyaMerchantCard
          :filterList="merchantList"
          :gap="20"
          :showCheckBox="true"
          :selectMerchantList="selectMerchantList"
          @selectMerchant="selectMerchant"
          @merchantDetail="merchantDetail"
        />
        <view class="loadMore">
          {{ loadMoreStateText }}
        </view>
      </scroll-view>
      <view v-else class="empty">
        <image class="empty-image" :src="localImageUrl('my/class-empty.png')" />
        <view class="empty-text">暂无商家</view>
      </view>
    </view>

    <view v-else class="map-container">
      <map name="storeListMap" :longitude="114.0406" :latitude="33.97113" style="width: 100%; height: 100%"></map>
    </view>

    <view :class="['subTab', { openPopup: subTabPopupFlag }]">
      <view class="actionAndDescribe">
        <view class="actions">
          <view class="selected btn" @click="subTabPopupFlag = !subTabPopupFlag">
            <view class="icon">
              <image class="img" :src="localImageUrl('images/selectedOrganization.svg')" mode="widthFix" />
            </view>
            <view class="text">已选 {{ selectMerchantList.length }} / {{ courseNum }}</view>
          </view>
          <view :class="['toPay', 'btn', { active: selectMerchantList.length === Number(courseNum) }]" @click="toPay">
            去支付
          </view>
        </view>
      </view>
    </view>
    <view class="mask" v-show="subTabPopupFlag" @click="subTabPopupFlag = false"> </view>
    <view :class="['subTabPopup', { active: subTabPopupFlag }]">
      <view class="title"> 已选商家 </view>
      <selectMerchantCardList
        :selectMerchantList="selectMerchantList"
        @deleteMerchant="deleteMerchant"
        v-if="isNotEmpty(selectMerchantList)"
      />
      <view v-else class="select-empty">
        <image class="empty-image" :src="localImageUrl('my/group-active-empty.png')" />
        <view class="empty-text">暂无已选商家</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import EtalyaMerchantCard, { MerchantItem } from './components/merchantCard.vue'
import selectMerchantCardList from './components/selectMerchantCardList.vue'
import { isNotEmpty, localImageUrl } from '@/utils/common'
import { getActivityMerchantRecordAPI } from '@/https/activity'
import { getSelectorOptionsAPI } from '@/https/component'
import { SelectorTypeEnums } from '@/types/enums.d'
import { formatClassifications } from '@/utils/select'

/**
 * 加载状态
 */
enum LoadMoreState {
  LOADING_MORE = 0, // 下拉加载更多
  LOADING = 1, // 加载中
  NO_MORE_DATA = 2, // 暂无更多数据
}
const contentType = ref<'list' | 'map'>('list') // 内容类型
const activityId = ref(0) //活动id
const shareRecordId = ref(0) //分享id
const courseNum = ref(3) //可选商家数量
const activityCityId = ref(0) //活动城市id
const pageIndex = ref(1) //页码
const pageSize = ref(20) //每页显示
const finished = ref(false) //是否结束
const districtTitle = ref<string>('选择商圈') // 商圈标题
const categoryTitle = ref<string>('选择分类') // 分类标题
const openIndex = ref<number | null>(null) // 打开的筛选组件下标
const isRefreshDropDownMenu = ref<boolean>(false) // 是否刷新筛选组件
const dropdownMenuList = ref() // 筛选组件列表
const districtIds = ref<any>([]) // 商圈id
const primaryIndustryCategoryId = ref<number | null>() // 分类id
const businessRecordIds = ref<any>([]) // 商圈id
const industryCategoryIds = ref<any>([]) // 分类id
const loadMoreState = ref<LoadMoreState>(LoadMoreState.LOADING_MORE) // 加载状态
const subTabPopupFlag = ref(false) //查看选中商家弹窗
const merchantList = ref<MerchantItem[]>([]) // 商家列表
// 加载状态文本
const loadMoreStateText = computed(() => {
  switch (loadMoreState.value) {
    case LoadMoreState.LOADING_MORE:
      return '上拉加载更多'
    case LoadMoreState.LOADING:
      return '加载中'
    case LoadMoreState.NO_MORE_DATA:
      return '暂无更多数据'
    default:
      return ''
  }
})
// 地图标记点
const markers = ref(
  [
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
  ]
)

/**
 * 切换主视图类型
 */
const changeType = (type: 'list' | 'map') => {
  contentType.value = type
}

/**
 * 上拉加载更多
 */
const loadMore = () => {
  loadMoreState.value = LoadMoreState.LOADING
  pageIndex.value++
  getMerchantList()
}

/**
 * 获取商家列表
 * @param flag 是否刷新
 */
const getMerchantList = async (flag: boolean = false) => {
  if (flag) {
    pageIndex.value = 1
    finished.value = false
    merchantList.value = []
  }
  uni.showLoading()
  //获取商家列表
  const params: any = {
    // activityId: activityId.value,
    activityId: '77604374315009',
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
    businessRecordIds: businessRecordIds.value,
    industryCategoryIds: industryCategoryIds.value,
    districtIds: districtIds.value,
    primaryIndustryCategoryId: primaryIndustryCategoryId.value,
  }
  if (finished.value) {
    loadMoreState.value = LoadMoreState.NO_MORE_DATA
    uni.hideLoading()
    return
  }
  loadMoreState.value = LoadMoreState.LOADING_MORE
  const { items, finished: finish, total } = await getActivityMerchantRecordAPI(params)
  uni.hideLoading()
  merchantList.value = merchantList.value.concat(...items)
  finished.value = finish
  if (total <= 0) {
    merchantList.value = []
  }
  if (finish) {
    loadMoreState.value = LoadMoreState.NO_MORE_DATA
  }
}

/**
 * 商家详情
 * @param item 商家信息
 */
const merchantDetail = (item: MerchantItem) => {
  if (item.existedDetails) {
    uni.navigateTo({
      url: `/pages/activity/activityDetail/components/selectStore/organizationDetail?agencyId=${item.agencyId}`,
    })
  }
}

const selectMerchantList = ref<MerchantItem[]>([]) // 已选商家列表
/**
 * 选择商家
 * @param item 商家信息
 */
const selectMerchant = (item: MerchantItem) => {
  const existingIndex = selectMerchantList.value?.findIndex((selected) => {
    return selected.agencyId === item.agencyId && selected.storeId === item.storeId
  })
  if (existingIndex !== -1) {
    selectMerchantList.value.splice(existingIndex, 1)
  } else {
    selectMerchantList.value = selectMerchantList.value.filter((selected) => selected.agencyId !== item.agencyId)
    if (selectMerchantList.value.length < courseNum.value) {
      selectMerchantList.value.push(item)
    }
  }
}

/**
 * 删除已选商家
 * @param item 商家信息
 */
const deleteMerchant = (item: any) => {
  uni.showModal({
    title: '提示',
    content: '确定要删除吗？',
    success: (res) => {
      if (res.confirm) {
        selectMerchantList.value = selectMerchantList.value.filter(
          (e: any) => e.agencyId !== item.agencyId && e.storeId !== item.storeId,
        )
      }
    },
  })
}

/**
 * 支付方法
 */
const toPay = async () => {}

/**
 * 加载筛选组件数据
 */
const loadDropDownMenuRecord = async () => {
  dropdownMenuList.value = [
    {
      title: districtTitle.value,
      type: 'picker',
      prop: 'area',
      showAll: false,
      showIcon: true,
      field: {
        label: 'label',
        value: 'value',
        children: 'children',
      },
      value: null,
      syncDataFn: async function () {
        const { items } = await getSelectorOptionsAPI({
          cityIds: [activityCityId.value],
          selectorType: SelectorTypeEnums.CityBusinessDistrict,
        })

        const list = formatClassifications(items, 1)
        return list
      },
    },
    {
      title: categoryTitle.value,
      type: 'picker',
      prop: 'category',
      showAll: false,
      showIcon: true,
      field: {
        label: 'label',
        value: 'value',
        children: 'children',
      },
      value: null,
      syncDataFn: async function () {
        const { items } = await getSelectorOptionsAPI({
          selectorType: SelectorTypeEnums.MultilevelIndustryCategory,
        })

        return formatClassifications(items, 2)
      },
    },
  ]
  isRefreshDropDownMenu.value = true
}

/**
 * 筛选组件确认按钮回调
 * @param v 筛选组件返回值
 */
const handleConfirm = ({ data, index, pickerItem, parentItem }: any) => {
  const [parentId, childId] = pickerItem
  const isAll = 'parantId' + childId === parentId

  const { label, value } = data
  const { label: parentLabel } = parentItem
  dropdownMenuList.value[index].value = pickerItem
  dropdownMenuList.value[index].title = isAll ? parentLabel : label

  switch (index) {
    case 0:
      businessRecordIds.value = isAll ? [] : [value]
      districtIds.value = isAll ? [value] : []
      break
    case 1:
      industryCategoryIds.value = isAll ? [] : [value]
      primaryIndustryCategoryId.value = isAll ? value : null
      break
  }

  getMerchantList(true)
}
/**
 * 筛选组件重置按钮回调
 */
const handlerReast = () => {
  if (openIndex.value === null) return

  dropdownMenuList.value[openIndex.value].title = openIndex.value == 0 ? '选择商圈' : '选择分类'
  dropdownMenuList.value[openIndex.value].value = null
  if (openIndex.value === 0) {
    businessRecordIds.value = []
    districtIds.value = []
  } else {
    industryCategoryIds.value = []
    primaryIndustryCategoryId.value = null
  }
  getMerchantList(true)
}

/**
 * 筛选组件打开回调
 * @param v 下标
 */
const handleOpen = (v: any) => {
  openIndex.value = v
}

onLoad((options: any) => {
  activityId.value = options.activityId
  shareRecordId.value = options.shareRecordId
  loadDropDownMenuRecord()
  getMerchantList(true)
})
</script>

<style scoped lang="scss">
.page {
  position: relative;
  background-color: #f8f6fe;
  .search-container {
    width: 100%;
    height: 80rpx;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    .input {
      width: 710rpx;
      height: 80rpx;
      background: #f8f6fe;
      border-radius: 100rpx 100rpx 100rpx 100rpx;
      margin: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20rpx 30rpx;
      .search-input {
        flex: 1;
        height: 100%;
        margin-left: 40rpx;
      }
      .change-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8rpx;
        font-weight: normal;
        font-size: 24rpx;
        color: #8041e6;
        .icon {
          width: 28rpx;
          height: 28rpx;
        }
      }
    }
  }

  .content {
    height: 77vh;
    padding: 20rpx 26rpx 0;
    box-sizing: border-box;

    .loadMore {
      font-size: 20rpx;
      text-align: center;
      padding: 30rpx 0;
      color: #13111a;
    }

    &::-webkit-scrollbar {
      width: 0;
      display: none;
    }
  }
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 200rpx 0;

    .empty-image {
      width: 186rpx;
      height: 200rpx;
      margin-bottom: 32rpx;
    }

    .empty-text {
      font-size: 28rpx;
      color: #0d0919;
    }
  }
  .select-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 40rpx;

    .empty-image {
      width: 106rpx;
      height: 82rpx;
      margin-bottom: 8rpx;
    }

    .empty-text {
      font-size: 20rpx;
      color: #0d0919;
    }
  }
  .subTab {
    position: fixed;
    bottom: 0;
    padding: 12rpx 20rpx 0;
    padding-bottom: calc(82rpx);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 34rpx;
    background-color: #fff;
    width: 100%;
    z-index: 99;

    .actionAndDescribe {
      flex: 1;
      .actions {
        width: 100%;
        display: flex;

        transition: all 0.6s ease;

        .btn {
          height: 72rpx;
          display: flex;
          align-items: center;
          justify-content: center;

          &:active {
            opacity: 0.8;
          }
        }

        .selected {
          border-radius: 36rpx 0 0 36rpx;
          background-color: #f6f4ff;
          width: 224rpx;
          gap: 6rpx;

          .icon {
            width: 48rpx;

            .img {
              width: 100%;
              display: block;
            }
          }

          .text {
            font-size: 28rpx;
            color: #8b6ef9;
          }
        }

        .toPay {
          border-radius: 0 36rpx 36rpx 0;
          color: #fff;
          font-size: 28rpx;
          min-width: 196rpx;
          flex: 1;
          transition: all 0.6s;
          background-color: #c5c5c5;

          &.active {
            background-color: #8b6ef9;
          }
        }
      }
    }

    .popup {
      max-height: 0;
      overflow: hidden;
    }

    &.openPopup {
      .popup {
        max-height: 100vh;
      }

      .actionAndDescribe {
        .describe {
          display: none;
        }

        .actions {
          max-width: 100vw;
        }
      }
    }
  }

  .mask {
    position: fixed;
    z-index: 1;
    background-color: #3e3b41;
    opacity: 0.52;
    width: 100vw;
    height: 100vh;
    left: 0;
    top: 0;
  }

  .subTabPopup {
    position: fixed;
    width: 100%;
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    z-index: 2;
    bottom: 154rpx;
    left: 0;
    transition: all 0.6s;
    transform: translateY(100%);

    &.active {
      transform: translateY(0);
      padding: 40rpx 0;
    }

    .title {
      position: relative;
      z-index: 3;
      text-align: center;
      color: #13111a;
      font-size: 36rpx;
      font-weight: 600;
      width: 100%;
    }
  }

  .map-container {
    width: 100%;
    height: 77vh;
  }
}
</style>
