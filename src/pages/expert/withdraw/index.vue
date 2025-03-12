<template>
  <view class="page-container">
    <view class="notice">
      <image class="notice-icon" src="@/assets/images/error.svg" mode="widthFix" />
      <view class="notice-text"> 单日提现额度为200.00,单日额度2000.00 </view>
    </view>
    <view class="record-wrapper">
      <scroll-view
        class="scroll-warpper"
        scroll-y
        :enable-flex="true"
        :show-scrollbar="false"
        :lower-threshold="100"
        :refresher-enabled="true"
        :refresher-triggered="isRefreshing"
        @scrolltolower="loadExpertCommissionRecord(false)"
        @refresherrefresh="handlePullDownRefresh"
      >
        <view class="info-card" v-for="(item, index) in recordItems" :key="index" @click="handleRecordSelected(item)">
          <view class="body">
            <view class="check-box">
              <radio :checked="item.checked" color="#8041E6" />
            </view>
            <view class="info-box">
              <image class="img" :src="item.activityCoverPictureUrl" mode="aspectFill" />
              <view class="describe">
                <view class="name">{{ item.activityTitle }}</view>
                <view class="price">￥{{ formatterAmount(item.orderAmount) }}</view>
              </view>
            </view>
          </view>
          <view class="footer">
            <view class="item">
              <view class="label"> 下单客户 </view>
              <view class="value">
                <image class="avatar" :src="item.customerAvatarUrl" mode="aspectFill" v-if="item.customerAvatarUrl" />
                <view class="avatar empty" v-else>{{ handleFirstCharacter(item?.customerName) }}</view>
                <view class="text">{{ item.customerName }}</view>
              </view>
            </view>
            <view class="item">
              <view class="label"> 下单时间 </view>
              <view class="value">
                <view class="text">{{ item.orderTime }}</view>
              </view>
            </view>
            <view class="item">
              <view class="label"> 分佣金额 </view>
              <view class="value">
                <view class="text">¥{{ formatterAmount(item.rebateAmount) }}</view>
              </view>
            </view>
          </view>
        </view>
        <view class="load-more-text" v-if="isFinished && !isEmptyRecord"> 已加载全部数据 </view>
        <view class="empty-state" v-if="isEmptyRecord">
          <image class="empty-image" :src="emptyImg" />
          <text class="empty-text">暂无可提现记录~</text>
        </view>
      </scroll-view>
    </view>

    <view class="footer">
      <view class="operate-wrapper">
        <view class="all-box">
          <view
            ><radio :checked="isAllChecked" :disabled="isEmptyRecord" color="#8041E6" @click="handleAllCheckRecord"
          /></view>
          <view class="text">全选</view>
        </view>
        <view class="select-text">已选{{ calculateInfo.selectionTotal }}条 合计:</view>
        <view class="total-text">¥{{ formatterAmount(calculateInfo.selectionTotalAmount) }}</view>
      </view>
      <view :class="['btn-wrapper', { disabled: !allowApplyWithDraw }]" @click="handleApplyWithDraw">立即提现</view>
    </view>
  </view>
  <uni-popup ref="realNamePopupRef" type="dialog" style="width: 100%; height: 100%" :is-mask-click="false">
    <view class="confirm-modal">
      <view class="title">收款方身份确认</view>
      <view class="text">为了您的账户资金安全,请输入当前需要提现微信账户实名姓名</view>
      <view class="input">
        <input v-model="expertRealName" v-if="isShowRealNameInput" auto-focus placeholder="请输入微信账户实名姓名" />
      </view>
      <view class="button-group">
        <view class="btn" @click="closeRealNamePopup">取消</view>
        <view class="line"></view>
        <view class="btn" style="color: #8041e6" @click="submitExpertRealName">确定</view>
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { isEmpty, formatterAmount, handleFirstCharacter } from '@/utils/common'
import emptyImg from '@/assets/my/sub-empty.png'
import { onLoad, onShow, onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import { BillStateEnums } from '@/types/enums.d'
import { SearchMpExpertCommissionRecordRequest, MpExpertCommissionRecordResponse } from '@/https/expert/index.d'
import { applyWalletWithdrawRewardAPI, expertFullNameAPI, getMpExpertCommissionRecordAPI } from '@/https/expert'

const isAllChecked = ref<boolean>(false)

/**
 * 记录查询条件
 */
const recordQuery = reactive<SearchMpExpertCommissionRecordRequest>({
  billState: BillStateEnums.PendingExtract,
  pageIndex: 0,
  pageSize: 10,
})

/**
 * 记录数据
 */
const recordItems = ref<MpExpertCommissionRecordResponse[]>([])

/**
 * 记录数据是否返回结束
 */
const isFinished = ref<boolean>(false)

/**
 * 是否是刷新状态
 */
const isRefreshing = ref<boolean>(false)

/**
 * 是否是空记录
 */
const isEmptyRecord = computed(() => {
  if (isRefreshing.value) {
    return false
  }
  return isEmpty(recordItems.value)
})

/**
 * 加载可提现记录数据
 * @param refreshed 是否是刷新
 */
const loadExpertCommissionRecord = async (refreshed: boolean = false) => {
  if (refreshed) {
    recordQuery.pageIndex = 1
    isFinished.value = false
    recordItems.value = []
    handleCalculateInfo()
  } else {
    recordQuery.pageIndex += 1
  }
  if (isFinished.value) {
    isRefreshing.value = false
    return Promise.resolve()
  }
  try {
    uni.showLoading({ title: '数据加载中...' })
    const { items, finished } = await getMpExpertCommissionRecordAPI(recordQuery)
    recordItems.value = recordItems.value.concat(items.map((item) => ({ ...item, checked: false })))
    console.log('loadExpertCommissionRecord>>>recordItems.value>>>>', recordItems.value)
    isRefreshing.value = false
    isFinished.value = finished
    uni.hideLoading()
  } catch (error) {
    uni.hideLoading()
    isRefreshing.value = false
  }
}

/**
 * 处理下拉刷新
 */
const handlePullDownRefresh = () => {
  isRefreshing.value = true
  loadExpertCommissionRecord(true)
}

onShow(async () => {
  loadExpertCommissionRecord(true)
})

onLoad(() => {
  // 隐藏当前页面小程序分享功能
  wx.hideShareMenu({
    menus: ['shareAppMessage', 'shareTimeline'],
  })
})

/**
 * 处理记录选中
 * @param item
 */
const handleRecordSelected = (item: MpExpertCommissionRecordResponse) => {
  item.checked = !item.checked
  handleCalculateInfo()
}

/**
 * 处理全选操作
 */
const handleAllCheckRecord = () => {
  isAllChecked.value = !isAllChecked.value
  recordItems.value = recordItems.value.map((item) => ({ ...item, checked: isAllChecked.value }))
  handleCalculateInfo()
}

/**
 * 汇总计算信息
 */
const calculateInfo = reactive<{
  selectionTotal: number
  selectionTotalAmount: number
}>({
  selectionTotal: 0,
  selectionTotalAmount: 0,
})

/**
 * 处理汇总计算信息
 */
const handleCalculateInfo = () => {
  if (isEmpty(recordItems.value)) {
    calculateInfo.selectionTotal = 0
    calculateInfo.selectionTotalAmount = 0
    isAllChecked.value = false
  } else {
    calculateInfo.selectionTotal = recordItems.value.filter((item) => item.checked).length
    calculateInfo.selectionTotalAmount = recordItems.value
      .filter((item) => item.checked)
      .reduce((accumulator, currentItem) => accumulator + currentItem.rebateAmount, 0)
    isAllChecked.value = recordItems.value.every((item) => item.checked)
  }
}

/**
 * 是否允许进行提现操作
 */
const allowApplyWithDraw = computed(() => {
  return calculateInfo.selectionTotalAmount <= 200 && calculateInfo.selectionTotalAmount > 0
})

/**
 * 处理申请提现
 */
const handleApplyWithDraw = async () => {
  if (!allowApplyWithDraw.value) {
    return
  }
  try {
    uni.showLoading()
    const recordIds = recordItems.value.filter((item) => item.checked).map((item) => item.recordId)
    const { successful, message, realName, appId, mchId, packageInfo } = await applyWalletWithdrawRewardAPI({
      recordIds,
    })
    uni.hideLoading()
    if (!realName) {
      return showRealNamePopup()
    }
    if (!successful) {
      return uni.showToast({ title: message, icon: 'none' })
    }
    if (successful && wx.canIUse('requestMerchantTransfer')) {
      wx.requestMerchantTransfer({
        mchId: mchId,
        appId: appId,
        package: packageInfo,
        success: (res) => {
          console.log('requestMerchantTransfer>>>success>>>', res)
        },
        fail: (res) => {
          console.log('requestMerchantTransfer>>>fail>>>', res)
        },
        complete: (res: any) => {
          loadExpertCommissionRecord(true)
        },
      })
    } else {
      wx.showModal({
        content: '你的微信版本过低，请更新至最新版本。',
      })
    }
  } catch (e) {
    uni.hideLoading()
  }
}

const realNamePopupRef = ref(null)
const isShowRealNameInput = ref<boolean>(false)
const expertRealName = ref<string>('')

/**
 * 显示实名填写弹窗
 */
const showRealNamePopup = () => {
  realNamePopupRef.value?.open()
  isShowRealNameInput.value = true
}

/**
 * 关闭实名填写弹窗
 *
 */
const closeRealNamePopup = () => {
  realNamePopupRef.value?.close()
  isShowRealNameInput.value = false
}

/**
 * 提交用户实名操作
 */
const submitExpertRealName = async () => {
  if (isEmpty(expertRealName.value)) {
    return uni.showToast({ title: '请输入实名姓名', icon: 'none' })
  }
  const {
    data: { state },
    msg,
  } = await expertFullNameAPI({ fullName: expertRealName.value })
  closeRealNamePopup()
  if (state) {
    uni.showToast({
      title: '实名成功',
      icon: 'none',
      success: () => {
        handleApplyWithDraw()
      },
    })
  } else {
    uni.showToast({
      title: msg,
      icon: 'none',
    })
  }
}
</script>

<style scoped lang="scss">
.page-container {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100%;
  background-color: #f8f7fa;

  .notice {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    width: 100%;
    height: 28 * 2rpx;
    margin: 10 * 2rpx;
    border-radius: 2 * 2rpx;
    margin-top: 13 * 2rpx;
    background-color: #edf6ff;

    .notice-icon {
      width: 16 * 2rpx;
      height: 16 * 2rpx;
      margin: auto 10 * 2rpx;
      margin-right: 8 * 2rpx;
    }

    .notice-text {
      font-size: 12 * 2rpx;
      color: #4cabfe;
    }
  }

  .record-wrapper {
    flex: 1;
    display: flex;
    flex-direction: column;
    width: 100vw;
    height: 100%;
    padding: 0rpx 10 * 2rpx;
    overflow-y: auto;
  }

  .scroll-warpper {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    .info-card {
      display: flex;
      flex-direction: column;
      height: 168 * 2rpx;
      margin-bottom: 10 * 2rpx;
      border-radius: 8 * 2rpx;
      background-color: #ffffff;
      .body {
        display: flex;
        height: 109 * 2rpx;
        padding: 10 * 2rpx;
        align-items: center;
        .check-box {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 36 * 2rpx;
        }
        .info-box {
          flex: 1;
          display: flex;

          .img {
            width: 116 * 2rpx;
            height: 87 * 2rpx;
            border-radius: 2 * 2rpx;
            overflow: hidden;
          }
          .describe {
            margin: 8 * 2rpx;
            width: calc(100% - 124 * 2rpx);
            .name {
              font-size: 14 * 2rpx;
              font-weight: 400 * 2rpx;
              color: #0d0919;

              overflow: hidden;
              text-overflow: ellipsis;
              display: -webkit-box;
              -webkit-box-orient: vertical;
              -webkit-line-clamp: 2;
            }
            .price {
              font-size: 14 * 2rpx;
              font-weight: 500 * 2rpx;
              margin-top: 14 * 2rpx;
              color: #8041e6;
            }
          }
        }
      }

      .footer {
        display: flex;
        align-items: center;
        width: 100%;
        height: 59 * 2rpx;
        margin-top: 2 * 2rpx;
        padding: 12 * 2rpx;
        border-top: 2rpx solid #f5f5f5;

        .item {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          height: 100%;
          margin: auto;
          font-size: 12 * 2rpx;
          color: #999999;

          .value {
            display: flex;
            align-items: center;
            justify-content: center;
            .avatar {
              width: 16 * 2rpx;
              height: 16 * 2rpx;
              border-radius: 50%;
              margin-right: 4 * 2rpx;
            }
            .empty {
              display: flex;
              align-items: center;
              justify-content: center;
              background-color: #8041e6;
              color: #ffffff;
              font-size: 10 * 2rpx;
            }
          }
        }
      }
    }
  }

  .footer {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    width: 100vw;
    height: calc(env(safe-area-inset-bottom) + 49 * 2rpx);
    padding: 0rpx 10 * 2rpx;
    padding-bottom: env(safe-area-inset-bottom);
    background-color: #ffffff;

    .operate-wrapper {
      flex: 1;
      display: flex;
      align-items: center;

      font-size: 12 * 2rpx;
      color: #13111a;
      .all-box {
        display: flex;
        align-items: center;
        margin-right: 8 * 2rpx;
      }
      .total-text {
        font-size: 18 * 2rpx;
        font-weight: 500 * 2rpx;
      }
    }

    .btn-wrapper {
      width: 138 * 2rpx;
      height: 44 * 2rpx;
      line-height: 44 * 2rpx;
      border-radius: 24 * 2rpx;
      background-color: #8041e6;
      font-size: 14 * 2rpx;
      color: #ffffff;
      text-align: center;
      &.disabled {
        background-color: #c5c5c5;
      }
    }
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 200rpx 0;

    .empty-image {
      width: 230rpx;
      height: 186rpx;
    }

    .empty-text {
      font-size: 28rpx;
      color: #0d0919;
    }
  }
  .load-more-text {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.confirm-modal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 640rpx;
  height: 485rpx;
  padding-top: 64rpx;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 16rpx;
  .title {
    font-size: 34rpx;
    font-weight: 500;
    color: #0d0919;
    width: 100%;
    text-align: center;
    margin-bottom: 48rpx;
  }
  .text {
    width: 100%;
    font-size: 28rpx;
    color: #4d4b53;
    padding: 0 48rpx;
    margin-bottom: 52rpx;
  }
  .input {
    width: 100%;
    padding: 0 48rpx;
    margin-bottom: 40rpx;
    display: flex;
    input {
      width: 100%;
      border-bottom: 1px solid #edebf2;
      padding-bottom: 20rpx;
    }
  }
  .button-group {
    display: flex;
    align-items: center;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 96rpx;
    border-top: 1px solid #edebf2;
    .line {
      width: 1px;
      height: 100%;
      background-color: #edebf2;
    }
    .btn {
      width: 49%;
      font-size: 34rpx;
      color: #0d0919;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
