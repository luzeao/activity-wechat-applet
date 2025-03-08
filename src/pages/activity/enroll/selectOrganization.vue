<template>
  <view class="page">
    <EtalyaTabs :type="1" :tabsList="tabsList_course" v-model:currentTab="currentTab_course" :bottom-line="true" />
    <EtalyaTabs :type="2" :tabsList="tabsList_area" v-model:currentTab="currentTab_area" />

    <scroll-view class="content" scroll-y :lower-threshold="100" :show-scrollbar="false" @scrolltolower="loadMore">
      <EtalyaMerchantCard
        :filterList="merchantList"
        :gap="20"
        :selectMerchantList="selectMerchantListIndex"
        @selectMerchant="selectMerchant"
        @merchantDetail="merchantDetail"
      />
      <view class="loadMore">
        {{ loadMoreStateText }}
      </view>
    </scroll-view>

    <view :class="['subTab', { openPopup: subTabPopupFlag }]">
      <view class="toHome" @click="toHome">
        <view class="icon">
          <image class="img" src="@/static/home.png" mode="widthFix" />
        </view>
        <view class="text">首页</view>
      </view>
      <view class="actionAndDescribe">
        <view class="describe" v-if="endActivityDate"> 截止{{ endActivityDate }}前可报名 </view>
        <view class="describe" v-else> 不可报名</view>
        <view class="actions">
          <view class="selected btn" @click="subTabPopupFlag = !subTabPopupFlag">
            <view class="icon">
              <image class="img" src="@/assets/images/selectedOrganization.svg" mode="widthFix" />
            </view>
            <view class="text">已选 {{ selectMerchantListIndex.length }} / {{ courseNum }}</view>
          </view>
          <view
            :class="['toPay', 'btn', { active: selectMerchantListIndex.length === Number(courseNum) }]"
            @click="toPay"
          >
            去支付
          </view>
        </view>
      </view>
    </view>
    <view class="mask" v-show="subTabPopupFlag" @click="subTabPopupFlag = false"> </view>
    <view :class="['subTabPopup', { active: subTabPopupFlag }]">
      <view class="title"> 已选商家 </view>
      <selectMerchantCardList :selectMerchantList="selectMerchantList" @deleteMerchant="deleteMerchant" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import EtalyaTabs, { TabItem } from '@/components/Etalya/tabs.vue'
import EtalyaMerchantCard, { MerchantItem } from '@/components/Etalya/merchantCard.vue'
import selectMerchantCardList from '@/components/Etalya/selectMerchantCardList.vue'
import { useCustomLocation } from '@/core/hooks/common'
import { getActivityManyMerchantHandle, getActivityManyMerchantApplyHandle } from '@/api/activity'
import { payment } from '@/utils/common'
import { getSelectOptionsHandle } from '@/api/common'

const { getHomeCityPoint } = useCustomLocation()

const activityId = ref(0) //活动id
const shareRecordId = ref(0) //分享id
const courseNum = ref(0) //可选课程数量
const endActivityDate = ref('')
const activityCityId = ref(0) //活动城市id
const pageIndex = ref(1) //页码
const pageSize = ref(10) //每页显示
const finished = ref(false) //是否结束

enum LoadMoreState {
  LOADING_MORE = 0, // 下拉加载更多
  LOADING = 1, // 加载中
  NO_MORE_DATA = 2, // 暂无更多数据
}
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
const currentTab_course = ref(-1) //课程列表选中值
const tabsList_course = ref<TabItem[]>([
  {
    keyId: -1,
    value: '全部',
    disabled: false,
    children: null,
  },
])
const currentTab_area = ref(-1) //地区列表选中值
const tabsList_area = ref<TabItem[]>([
  //地区列表原始值
  {
    keyId: -1,
    value: '全部',
    disabled: false,
    children: null,
  },
])

const subTabPopupFlag = ref(false) //查看选中商家

const merchantList = ref<MerchantItem[]>([])

const getMerchantList = async (type = 1) => {
  uni.showLoading()
  //获取商家列表
  const params: any = {
    activityId: activityId.value,
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
  }
  if (currentTab_area.value !== -1) {
    params.districtIds = tabsList_area.value
      .filter((item) => item.keyId === currentTab_area.value)
      .map((item) => item.keyId)
      .join(',')
  }
  if (currentTab_course.value !== -1) {
    params.industryCategoryIds = tabsList_course.value
      .filter((item) => item.keyId === currentTab_course.value)
      .map((item) => item.keyId)
      .join(',')
  }
  if (finished.value) {
    loadMoreState.value = LoadMoreState.NO_MORE_DATA
    uni.hideLoading()
    return
  }
  loadMoreState.value = LoadMoreState.LOADING_MORE

  const res: any = await getActivityManyMerchantHandle(params)
  uni.hideLoading()
  if (res.code === 2000) {
    if (type === 1) {
      merchantList.value.push(...res.data.items)
    } else {
      merchantList.value = res.data.items
    }
  }
  finished.value = res.data.finished
  if (res.data.total === '0') {
    merchantList.value = []
  }
  if (res.data.finished) {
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

watch(
  [currentTab_course, currentTab_area],
  () => {
    pageIndex.value = 1
    finished.value = false
    getMerchantList(2)
  },
  { immediate: false },
)

const selectMerchantListIndex = ref<{ agencyId: number; storeId: number }[]>([]) // 已选商家索引
const selectMerchant = (item: any) => {
  const existingIndex = selectMerchantListIndex.value.findIndex(
    (selected) => selected.agencyId === item.agencyId && selected.storeId === item.storeId,
  )
  if (existingIndex !== -1) {
    selectMerchantListIndex.value.splice(existingIndex, 1)
  } else {
    selectMerchantListIndex.value = selectMerchantListIndex.value.filter(
      (selected) => selected.agencyId !== item.agencyId,
    )
    if (selectMerchantListIndex.value.length < courseNum.value) {
      selectMerchantListIndex.value.push({ agencyId: item.agencyId, storeId: item.storeId })
    }
  }
}

const selectMerchantList = computed(() => {
  //已选商家列表
  let data: any = []

  if (selectMerchantListIndex.value.length > 0) {
    data = merchantList.value.filter((item: any) =>
      selectMerchantListIndex.value.some(
        (selected) => selected.agencyId === item.agencyId && selected.storeId === item.storeId,
      ),
    )
  }

  return data
})

const deleteMerchant = (item: any) => {
  //删除已选商家
  uni.showModal({
    title: '提示',
    content: '确定要删除吗？',
    success: (res) => {
      if (res.confirm) {
        selectMerchantListIndex.value = selectMerchantListIndex.value.filter(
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
    // const { cityId } = await getHomeCityPoint()
    const area: any = await getSelectOptionsHandle({
      cityIds: activityCityId.value,
      selectorType: 3,
    })
    if (area.code === 2000) {
      tabsList_area.value.push(...area.data.items)
      console.log(tabsList_area.value)
    }
    const course: any = await getSelectOptionsHandle({
      selectorType: 4,
    })
    if (course.code === 2000) {
      tabsList_course.value.push(...course.data.items)
    }

    getMerchantList()
  } catch (error) {
    console.log(error)
  }
}

const toPay = async () => {
  if (selectMerchantListIndex.value.length === Number(courseNum.value)) {
    uni.showLoading()
    const res = await getActivityManyMerchantApplyHandle({
      activityId: activityId.value,
      shareRecordId: shareRecordId.value,
      businessItems: selectMerchantListIndex.value.map((item: any) => {
        return {
          agencyId: item.agencyId,
          storeId: item.storeId,
        }
      }),
    })
    console.log(res)
    if (res.code === 2000) {
      payment(res.data, '支付成功', '支付已取消', (isPaid) => {
        if (!res.data.successful) {
          uni.showToast({
            title: res.data.message,
            icon: 'none',
          })
          return
        }
        if (isPaid) {
          // 支付成功后的业务逻辑
          uni.navigateTo({
            url: '/pages/activity/enroll/successful',
          })
          console.log('用户完成支付')
        } else {
          // 支付失败后的业务逻辑
          uni.showToast({
            title: '支付未完成',
          })
          uni.reLaunch({
            url: '/pages/my/order-details/index',
          })
        }
        uni.hideLoading()
      })
    }
  } else {
    uni.showToast({
      title: '请选择商家',
      icon: 'none',
    })
  }
}

onLoad((options: any) => {
  // console.log(options.cityId);
  activityCityId.value = options.cityId

  activityId.value = options.activityId
  shareRecordId.value = options.shareRecordId
  courseNum.value = options.courseNum
  endActivityDate.value = options.endActivityDate
  init()
})
</script>

<style scoped lang="scss">
.page {
  position: relative;
  background-color: #f8f6fe;

  .content {
    height: calc(100vh - 176rpx - 98rpx - env(safe-area-inset-bottom));
    overflow-x: scroll;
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
      display: flex;
      gap: 20rpx;
      align-items: center;
      flex: 1;
      justify-content: flex-end;

      .describe {
        width: 196rpx;
        font-size: 20rpx;
        color: #5c5869;
        line-height: 32rpx;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .actions {
        display: flex;
        flex: 1;
        max-width: 416rpx;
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
