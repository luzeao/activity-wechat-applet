<template>
  <view class="page">
    <DaDropdown
      v-if="isRefreshDropDownMenu"
      :dropdownMenu="dropdownMenuList"
      themeColor="#000"
      textColor="#333333"
      :duration="300"
      fixedTop
      @confirm="handleConfirm"
      @open="handleOpen"
      @reset="handlerReast"
    >
    </DaDropdown>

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
      <image class="empty-image" src="https://oss.qieziyk.com/project/customer-wechat-applet/my/class-empty.png" />
      <view class="empty-text">暂无商家</view>
    </view>

    <view :class="['subTab', { openPopup: subTabPopupFlag }]">
      <view class="toHome" @click="toHome">
        <view class="icon">
          <image class="img" src="@/static/home.png" mode="widthFix" />
        </view>
        <view class="text">首页</view>
      </view>
      <view class="actionAndDescribe">
        <view class="actions">
          <view class="selected btn" @click="subTabPopupFlag = !subTabPopupFlag">
            <view class="icon">
              <image
                class="img"
                src="https://oss.qieziyk.com/project/customer-wechat-applet/images/selectedOrganization.svg"
                mode="widthFix"
              />
            </view>
            <view class="text">已选 {{ selectMerchantList.length }} / {{ courseNum }}</view>
          </view>
          <view
            :class="['toPay', 'btn', { active: selectMerchantList.length === Number(courseNum) && !canPay }]"
            @click="toPay"
          >
            {{ canPay ? '已报名' : '去支付' }}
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
        <image
          class="empty-image"
          src="https://oss.qieziyk.com/project/customer-wechat-applet/my/group-active-empty.png"
        />
        <view class="empty-text">暂无已选商家</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import EtalyaMerchantCard, { MerchantItem } from '@/components/Etalya/merchantCard.vue'
import selectMerchantCardList from '@/components/Etalya/selectMerchantCardList.vue'
import { payment, parseBoolean, isNotEmpty, isEmpty } from '@/utils/common'
import { getActivityMerchantRecordAPI } from '@/https/activity'
import {
  getCustomerActivityRegistrationStateAPI,
  optionalMerchantActivityRegistrationAPI,
} from '@/https/activity/registration'
import { getSelectorOptionsAPI } from '@/https/component'
import { SelectorTypeEnums } from '@/types/enums.d'
import { formatClassifications } from '@/utils/select'

const activityId = ref(0) //活动id
const shareRecordId = ref(0) //分享id
const courseNum = ref(0) //可选课程数量
const endActivityDate = ref('')
const activityCityId = ref(0) //活动城市id
const pageIndex = ref(1) //页码
const pageSize = ref(20) //每页显示
const finished = ref(false) //是否结束
const allowDuplicate = ref(false) //是否允许重复报名
const canPay = ref<boolean>(false) //是否可以支付
enum LoadMoreState {
  LOADING_MORE = 0, // 下拉加载更多
  LOADING = 1, // 加载中
  NO_MORE_DATA = 2, // 暂无更多数据
}
const businessRecordIds = ref<any>([])
const industryCategoryIds = ref<any>([])
const loadMoreState = ref<LoadMoreState>(LoadMoreState.LOADING_MORE)
const loadMoreStateText = computed(() => {
  //下拉加载更多组合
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

const loadMore = () => {
  loadMoreState.value = LoadMoreState.LOADING
  pageIndex.value++
  getMerchantList()
}

const subTabPopupFlag = ref(false) //查看选中商家

const merchantList = ref<MerchantItem[]>([])

const getMerchantList = async (flag: boolean = false) => {
  if (flag) {
    pageIndex.value = 1
    finished.value = false
    merchantList.value = []
  }
  uni.showLoading()
  //获取商家列表
  const params: any = {
    activityId: activityId.value,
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

const merchantDetail = (item: MerchantItem) => {
  if (item.existedDetails) {
    uni.navigateTo({
      url: `/pages/activity/enroll/organizationDetail?agencyId=${item.agencyId}`,
    })
  }
}

const selectMerchantList = ref<MerchantItem[]>([])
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

const deleteMerchant = (item: any) => {
  //删除已选商家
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

const toHome = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}

const init = async () => {
  try {
    if (!allowDuplicate.value) {
      const { data } = await getCustomerActivityRegistrationStateAPI(activityId.value)
      canPay.value = data
    }
    loadDropDownMenuRecord()
    getMerchantList(true)
  } catch (error) {
    console.error('init>>>', error)
  }
}

const toPay = async () => {
  if (selectMerchantList.value.length === Number(courseNum.value)) {
    if (canPay.value) {
      uni.showToast({
        title: '该活动限购一次,您已购买过该活动,不可重复购买!',
        icon: 'none',
      })
      return
    }
    uni.showLoading()
    const data = await optionalMerchantActivityRegistrationAPI({
      activityId: activityId.value,
      shareRecordId: shareRecordId.value,
      businessItems: selectMerchantList.value.map((item: any) => {
        return {
          agencyId: item.agencyId,
          storeId: item.storeId,
        }
      }),
    })
    const { message, successful } = data
    if (!successful) {
      uni.showToast({
        title: message,
        icon: 'none',
      })
      return
    }

    payment(data, '支付成功', '支付已取消', (isPaid) => {
      if (isPaid) {
        // 支付成功后的业务逻辑
        uni.navigateTo({
          url: '/pages/activity/enroll/successful',
        })
      } else {
        // 支付失败后的业务逻辑
        uni.showToast({
          title: '支付未完成',
        })
        // TODO:跳到订单列表页之后传值，让订单列表页得返回是返回到个人中心
        uni.navigateTo({
          url: '/pages/my/order-details/index',
        })
      }
      uni.hideLoading()
    })
  }
}

onLoad((options: any) => {
  activityCityId.value = options.cityId
  activityId.value = options.activityId
  shareRecordId.value = options.shareRecordId
  courseNum.value = options.courseNum
  endActivityDate.value = options.endActivityDate
  allowDuplicate.value = parseBoolean(options.allowDuplicate)
  init()
})
const districtTitle = ref<string>('选择商圈')
const categoryTitle = ref<string>('选择分类')
const openIndex = ref<number | null>(null)
const isRefreshDropDownMenu = ref<boolean>(false)
const dropdownMenuList = ref()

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
const districtIds = ref<any>([])
const primaryIndustryCategoryId = ref<number | null>()
/**
 * 筛选组件确认按钮回调
 * @param v 筛选组件返回值
 */
const handleConfirm = ({ data, index, pickerItem, parentItem }) => {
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
</script>

<style scoped lang="scss">
.page {
  position: relative;
  background-color: #f8f6fe;

  .content {
    height: 83vh;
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

    .toHome {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6rpx;

      .icon {
        width: 44rpx;

        .img {
          width: 100%;
          display: block;
        }
      }

      .text {
        font-size: 20rpx;
        color: #13111a;
      }
    }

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

      .toHome {
        display: none;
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
}
</style>
