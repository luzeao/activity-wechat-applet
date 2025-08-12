<template>
  <view class="page">
    <view class="search-container">
      <view class="input">
        <input
          type="text"
          v-model="keyword"
          @input="getMerchantList(true)"
          placeholder="搜索商家"
          class="search-input"
          placeholder-style="font-size: 28rpx; color: #c9c9c9;line-height: 40rpx; "
        />
        <view class="change-icon" v-if="contentType === 'list'" @click="changeType('map')">
          <image
            class="icon"
            src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/map-icon.png"
          />
          地图
        </view>
        <view class="change-icon" v-else @click="changeType('list')">
          <image
            class="icon"
            src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/list-icon.png"
          />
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
      <map
        name="storeListMap"
        :markers="markers"
        :longitude="center.longitude"
        :latitude="center.latitude"
        style="width: 100%; height: 100%"
        :scale="mapScale"
      ></map>

      <swiper
        class="swiper"
        :indicator-dots="false"
        :autoplay="false"
        :circular="true"
        :current="currentIndex"
        @change="changeCurrentIndex"
      >
        <swiper-item v-for="(item, index) in merchantList" :key="index">
          <view class="map-info">
            <view class="map-info-item-title" @click="selectMerchant(item)">
              <view class="map-info-item-title-text">{{ item.merchantName }}</view>
              <image
                :src="localImageUrl('merchant/checkbox-active.png')"
                class="image"
                v-if="isActive(item.merchantId, item.storeId)"
              />
              <view v-else class="map-info-item-title-checkbox"></view>
            </view>
            <view class="map-info-item-content">
              <view class="map-info-item-content-title">
                <view class="map-info-item-content-title-text">{{ item.storeName }}</view>
                <view class="map-info-item-content-title-businessDistrictName">{{ item.businessDistrictName }}</view>
                <view class="actions" @click.stop="merchantDetail(item)" v-if="item.existedDetails">
                  简介
                  <image class="icon" mode="widthFix" :src="localImageUrl('images/right.svg')" />
                </view>
              </view>
              <view class="map-info-item-content-tags">
                <view class="map-info-item-content-tag age" v-if="item.ageRange">{{ item.ageRange }}</view>
                <view class="map-info-item-content-tag" v-for="(tag, index) in item.industryCategoryNames" :key="index">
                  {{ tag }}
                </view>
              </view>
              <view class="map-info-item-content-class">
                单节课{{ item.singleCourseDuration || '--' }}分钟 共{{ item.courseQuantity || '--' }}节课
              </view>
              <view class="map-info-item-content-address">
                <image class="img" :src="localImageUrl('images/address_icon.svg')"></image>
                <view class="text">{{ item.storeAddress }}</view>
              </view>
            </view>
          </view>
        </swiper-item>
      </swiper>
    </view>

    <view :class="['subTab', { openPopup: subTabPopupFlag }]" v-if="showAction">
      <view class="actionAndDescribe">
        <view class="actions">
          <view class="selected btn" @click="subTabPopupFlag = !subTabPopupFlag">
            <view class="icon">
              <image class="img" :src="localImageUrl('images/selectedOrganization.svg')" mode="widthFix" />
            </view>
            <view class="text"
              >已选 {{ selectMerchantList.length }} / {{ activityParams.optionalMerchantQuantity }}</view
            >
          </view>
          <view
            :class="['toPay', 'btn', { active: selectMerchantList.length == activityParams.optionalMerchantQuantity }]"
            @click="payHandler"
          >
            去支付
          </view>
        </view>
      </view>
    </view>
    <view class="mask" v-show="subTabPopupFlag" @click="subTabPopupFlag = false"> </view>
    <view :class="['subTabPopup', { active: subTabPopupFlag }]" v-if="showAction">
      <view class="title">
        <view>已选商家</view>
        <image
          src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon.png"
          @click="subTabPopupFlag = false"
        />
      </view>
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
  <uni-popup ref="informationPopup" type="bottom" :safe-area="false" :is-mask-click="false">
    <Information :formValue="formValue" @closePopup="closeInformationPopup" @confirm="confirmInformation" />
  </uni-popup>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import EtalyaMerchantCard from './components/merchantCard.vue'
import selectMerchantCardList from './components/selectMerchantCardList.vue'
import { isNotEmpty, localImageUrl, payment } from '@/utils/common'
import { getSelectorOptionsAPI } from '@/https/component'
import { InformationTypeEnums, SelectorTypeEnums } from '@/types/enums.d'
import { formatClassifications } from '@/utils/select'
import Information from '../information/index.vue'
import { ActivityInformationFormRecordVo, ActivityMerchantRecordVo } from '@/https/activity/index.d'
import {
  activityGroupCreateAPI,
  activityGroupJoinAPI,
  getActivityInformationFormAPI,
  getActivityMerchantRecordAPI,
  originBuyAPI,
} from '@/https/activity'
/**
 * 加载状态
 */
enum LoadMoreState {
  LOADING_MORE = 0, // 下拉加载更多
  LOADING = 1, // 加载中
  NO_MORE_DATA = 2, // 暂无更多数据
}

const payAPI = reactive({
  origin: originBuyAPI,
  opengroup: activityGroupCreateAPI,
  joinGroup: activityGroupJoinAPI,
})
const contentType = ref<'list' | 'map'>('list') // 内容类型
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
const merchantList = ref<ActivityMerchantRecordVo[]>([]) // 商家列表
const currentIndex = ref(0) // 当前显示的商家下标
const informationPopup = ref() // 信息表单弹窗
const mapScale = ref(13) // 地图缩放比例
const selectMerchantList = ref<ActivityMerchantRecordVo[]>([]) // 已选商家列表
const keyword = ref('') // 搜索关键词
const showAction = ref(true)
// 活动页面跳转过来携带的
const activityParams = reactive({
  activityId: '',
  productId: '',
  type: '',
  informationEnabled: false,
  optionalMerchantQuantity: 0,
  groupId: '',
  stageId: '',
})
// 信息收集表单
const formValue = ref<ActivityInformationFormRecordVo[]>([])
// 提交的表单数据
const submitForm = ref<any[]>([])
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

// 地图中心点
const center = computed(() => {
  return {
    longitude: merchantList.value[currentIndex.value].storeAddressLng,
    latitude: merchantList.value[currentIndex.value].storeAddressLat,
  }
})

// 是否选中
const isActive = computed(
  () => (merchantId: string, storeId: string) =>
    selectMerchantList.value.some(
      (item: ActivityMerchantRecordVo) => item.merchantId === merchantId && item.storeId === storeId,
    ),
)
// 地图标记点
const markers = computed(() => {
  return merchantList.value.map((item: ActivityMerchantRecordVo) => {
    return {
      id: item.storeId,
      latitude: item.storeAddressLat,
      longitude: item.storeAddressLng,
      iconPath: '/static/map-location.png',
      width: 30,
      height: 30,
      callout: {
        content: item.storeName,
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
    }
  })
})

/**
 * 切换当前显示的商家
 */
const changeCurrentIndex = (e: any) => {
  currentIndex.value = e.detail.current
  mapScale.value = 20
}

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
    activityId: activityParams.activityId,
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
    businessDistrictIds: businessRecordIds.value,
    industryCategoryIds: industryCategoryIds.value,
    districtIds: districtIds.value,
    primaryIndustryCategoryId: primaryIndustryCategoryId.value,
    keyword: keyword.value,
  }
  if (finished.value) {
    loadMoreState.value = LoadMoreState.NO_MORE_DATA
    uni.hideLoading()
    return
  }
  loadMoreState.value = LoadMoreState.LOADING_MORE
  try {
    const { items, finished: finish, total } = await getActivityMerchantRecordAPI(params)
    uni.hideLoading()
    merchantList.value = merchantList.value.concat(...items)
    merchantList.value = merchantList.value.map((item: ActivityMerchantRecordVo) => {
      return {
        ...item,
        latitude: Math.random() + 32,
        longitude: Math.random() + 112,
      }
    })
    currentIndex.value = 0
    finished.value = finish
    if (total <= 0) {
      merchantList.value = []
    }
    if (finish) {
      loadMoreState.value = LoadMoreState.NO_MORE_DATA
    }
  } catch (err) {
    merchantList.value = []
    loadMoreState.value = LoadMoreState.NO_MORE_DATA
    uni.hideLoading()
    finished.value = true
  }
}

/**
 * 商家详情
 * @param item 商家信息
 */
const merchantDetail = (item: ActivityMerchantRecordVo) => {
  if (item.existedDetails) {
    uni.navigateTo({
      url: `/pages/activity/activityDetail/components/selectStore/organizationDetail?merchantId=${item.merchantId}`,
    })
  }
}

/**
 * 选择商家
 * @param item 商家信息
 */
const selectMerchant = (item: ActivityMerchantRecordVo) => {
  const existingIndex = selectMerchantList.value?.findIndex((selected: ActivityMerchantRecordVo) => {
    return selected.merchantId === item.merchantId && selected.storeId === item.storeId
  })
  if (existingIndex !== -1) {
    selectMerchantList.value.splice(existingIndex, 1)
  } else {
    selectMerchantList.value = selectMerchantList.value.filter(
      (selected: ActivityMerchantRecordVo) => selected.merchantId !== item.merchantId,
    )
    if (selectMerchantList.value.length < activityParams.optionalMerchantQuantity) {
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
 * 点击去支付回调
 */
const payHandler = () => {
  if (selectMerchantList.value.length !== activityParams.optionalMerchantQuantity) {
    uni.showToast({
      title: `请选择${activityParams.optionalMerchantQuantity}家商户`,
      icon: 'none',
    })
    return
  }
  if (!activityParams.informationEnabled) {
    // 如果不需要信息收集表单，直接走支付流程
    toPay({
      activityId: activityParams.activityId,
      productId: activityParams.productId,
      type: activityParams.type,
      groupId: activityParams.groupId,
      stageId: activityParams.stageId,
      merchantItems: selectMerchantList.value.map((item: ActivityMerchantRecordVo) => {
        return {
          merchantId: item.merchantId,
          storeId: item.storeId,
        }
      }),
    })
  } else {
    // 如果需要信息收集表单，打开弹窗
    showAction.value = false
    informationPopup.value.open()
  }
}

/**
 * 关闭信息表单弹窗
 */
const closeInformationPopup = () => {
  informationPopup.value.close()
  showAction.value = true
}

/**
 * 确认信息表单
 */
const confirmInformation = (res: any) => {
  submitForm.value = res.map((item: any) => {
    if (
      item.formTypeCode === InformationTypeEnums.MultiChoice ||
      item.formTypeCode === InformationTypeEnums.SingleChoice
    ) {
      return {
        fieldId: item.fieldId,
        optionValues: Array.isArray(item.value) ? item.value : [item.value], // 确保是数组
      }
    }
    return {
      fieldId: item.fieldId,
      fieldValue: item.value,
    }
  })

  const merchantItems = selectMerchantList.value.map((item: ActivityMerchantRecordVo) => {
    return {
      merchantId: item.merchantId,
      storeId: item.storeId,
    }
  })
  closeInformationPopup()
  // 填写完信息后走支付流程
  toPay({
    activityId: activityParams.activityId,
    productId: activityParams.productId,
    type: activityParams.type,
    groupId: activityParams.groupId,
    stageId: activityParams.stageId,
    merchantItems,
    registerItems: submitForm.value,
  })
}

/**
 * 支付方法
 */
const toPay = async (params: any) => {
  console.log('toPay', params)

  let res
  if (params.type == 'opengroup') {
    delete params.type
    res = await payAPI.opengroup({ ...params })
  } else if (params.type == 'joinGroup') {
    delete params.type
    res = await payAPI.joinGroup({ ...params })
  } else {
    // 默认走原价购买
    delete params.type
    res = await payAPI.origin({ ...params })
  }

  if (res.successful) {
    if (res.data.freePay) {
      uni.showToast({
        title: '购买成功',
        icon: 'none',
        success() {
          uni.reLaunch({
            url: `/pages/my/order-details/index`,
          })
        },
      })
      return
    } else {
      payment(res.data, '支付成功', '支付已取消', (isPaid) => {
        if (isPaid) {
          // 订单记录页支付成功不需要跳转页面
          uni.reLaunch({
            url: `/pages/my/order-details/index`,
          })
        } else {
          // 支付失败只提示，不刷新页面
          uni.showToast({
            title: '支付未完成',
            icon: 'none',
          })
        }
      })
    }
  } else {
    console.log(123123)

    uni.showToast({
      title: res.message || '支付失败',
      icon: 'none',
    })
  }
}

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

/**
 * 获取信息收集表单
 */
const getInformation = async () => {
  const { items } = await getActivityInformationFormAPI(activityParams.activityId)
  formValue.value = items
}

onLoad((options: any) => {
  activityParams.activityId = options.activityId || ''
  activityParams.productId = options.productId || ''
  activityParams.type = options.type || ''
  activityParams.informationEnabled = options.informationEnabled === 'true'
  activityParams.optionalMerchantQuantity = Number(options.optionalMerchantQuantity) || 0
  activityParams.groupId = options.groupId || ''
  activityParams.stageId = options.stageId || ''
  if (activityParams.informationEnabled) {
    getInformation()
  }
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
        display: flex;
        align-items: center;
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
    z-index: 9999;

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
            color: #8041e6;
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
            background-color: #8041e6;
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
    z-index: 7777;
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
    z-index: 8888;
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
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding: 0 20rpx;
      view {
        color: #13111a;
        font-size: 36rpx;
        font-weight: 600;
      }
      image {
        width: 50rpx;
        height: 50rpx;
      }
    }
  }

  .map-container {
    width: 100%;
    height: 77vh;
    position: relative;
    .swiper {
      width: 710rpx;
      min-height: 354rpx;
      position: absolute;
      bottom: 0;
      left: 20rpx;
      swiper-item {
        .map-info {
          width: 710rpx;
          min-height: 354rpx;
          display: flex;
          flex-direction: column;
          .map-info-item-title {
            width: 100%;
            height: 100rpx;
            background: linear-gradient(180deg, #f1e8ff 0%, #f8f7fa 100%);
            border-radius: 24rpx 24rpx 0rpx 0rpx;
            border: 2rpx solid #ffffff;
            font-size: 32rpx;
            color: #121212;
            border-radius: 24rpx 24rpx 0rpx 0rpx;
            display: flex;
            align-items: center;
            padding: 0 20rpx;
            .map-info-item-title-text {
              font-weight: 600;
              font-size: 32rpx;
              color: #121212;
              flex: 1;
            }
            .map-info-item-title-checkbox {
              width: 36rpx;
              height: 36rpx;
              flex-shrink: 0;
              border-radius: 50%;
              background: #fff;
              border: 2rpx solid #eaeaea;
            }
            .image {
              width: 36rpx;
              height: 36rpx;
              flex-shrink: 0;
            }
          }
          .map-info-item-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 20rpx;
            padding: 20rpx;
            border-radius: 0 0 24rpx 24rpx;
            background-color: #fff;
            .map-info-item-content-title {
              display: flex;
              align-items: center;
              gap: 8rpx;

              .actions {
                font-size: 24rpx;
                color: #999999;
                display: flex;
                align-items: center;

                .icon {
                  width: 24rpx;
                }
              }

              .map-info-item-content-title-text {
                font-weight: bold;
                font-size: 30rpx;
                color: #333333;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
              .map-info-item-content-title-businessDistrictName {
                font-weight: normal;
                font-size: 24rpx;
                color: #333333;
                flex: 1;
              }
            }
            .map-info-item-content-tags {
              display: flex;
              align-items: center;
              gap: 16rpx;
              .map-info-item-content-tag {
                height: 34rpx;
                padding: 0 16rpx;
                background-color: #f2ebfd;
                border-radius: 4rpx;
                font-weight: 400;
                font-size: 24rpx;
                color: #8041e6;
                line-height: 34rpx;
                &.age {
                  color: #048aff;
                  background-color: #f1f8ff;
                }
              }
            }
            .map-info-item-content-address {
              display: flex;
              align-items: center;
              .img {
                width: 24rpx;
                height: 24rpx;
                flex-shrink: 0;
                margin-right: 8rpx;
              }
              .text {
                font-weight: normal;
                font-size: 24rpx;
                color: #999999;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
            }
            .map-info-item-content-class {
              font-weight: normal;
              font-size: 28rpx;
              color: #999999;
              display: flex;
              align-items: center;
            }
          }
        }
      }
    }
  }
}
:deep(.da-dropdown-menu-item--text) {
  font-size: 32rpx !important;
}
:deep(.da-dropdown) {
  z-index: 10 !important;
}
</style>
