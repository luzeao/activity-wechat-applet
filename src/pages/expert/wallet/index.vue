<template>
  <navigationBar :background="'transparent'">
    <template>
      <view class="custom-navigation-bar">
        <image class="left_icon_back" mode="widthFix" :src="localImageUrl('images/back.svg')" @click="prevPage"></image>
        <view class="title"> 钱包 </view>
      </view>
    </template>
  </navigationBar>
  <view class="page-container">
    <view class="wallet-wrapper">
      <view class="info-card">
        <view class="balance">
          <view class="label" @click="toggleViewAmount">
            可提现余额(元)
            <image
              class="icon"
              :src="isViewAmount ? localImageUrl('images/viewNum.svg') : localImageUrl('images/hideNum.svg')"
              mode="widthFix"
            />
          </view>
          <view class="value">
            {{ walletInfo.usableAmount }}
          </view>
        </view>
        <view class="subtotal">
          <view class="last item">
            <view class="label">昨日回报(元)</view>
            <view class="value">{{ walletInfo.yesterdayAmount }}</view>
          </view>
          <view class="split-line"></view>
          <view class="withdrawn item">
            <view class="label">已提现金额(元)</view>
            <view class="value">{{ walletInfo.extractedAmount }}</view>
          </view>
          <view class="split-line"></view>
          <view class="withdrawn item">
            <view class="label">待提现金额(元)</view>
            <view class="value">{{ walletInfo.pendingAmount }}</view>
          </view>
        </view>
        <view class="record-btn">
          <view class="btn" @click="navigateToPage('/pages/expert/commission/index')"> 分佣记录 </view>
          <view class="btn" @click="navigateToPage('/pages/expert/withdraw/record/index')"> 提现记录 </view>
        </view>
      </view>
      <view class="summary-card">
        <view class="title-switch-box">
          <view class="title">销售统计</view>
          <view class="actions">
            <view :class="['btn', activeDay === 7 && 'active']" @click="switchSummaryDays(7)">7天</view>
            <view :class="['btn', activeDay === 30 && 'active']" @click="switchSummaryDays(30)">30天</view>
          </view>
        </view>
        <view class="summary-chart">
          <l-echart ref="summaryChartRef" @finished="echartInitFinished"></l-echart>
        </view>
      </view>

      <view class="footer">
        <view class="btn" @click="goWithdraw">{{ btnText }}</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { onBackPress, onLoad, onShow } from '@dcloudio/uni-app'
import { navigateToPage, formatterAmount, localImageUrl } from '@/utils/common'
import { MpExpertWalletInfoResponse } from '@/https/expert/index.d'
import { getMpExpertWalletInfoAPI, getMpExpertDailyRewardRecordAPI } from '@/https/expert'
import dayjs from 'dayjs'
import { CertificationStateEnums } from '@/types/enums.d'

/**
 * 导航条高度
 */
const navBarHeight = computed(() => {
  return uni.getStorageSync('navBarHeight')
})

/**
 * 返回上一页
 */
const prevPage = () => {
  uni.reLaunch({ url: '/pages/index/my' })
}

onBackPress(() => {
  uni.reLaunch({ url: '/pages/index/my' })
})

/**
 * 是否显示金额
 */
const isViewAmount = computed({
  get() {
    return uni.getStorageSync('viewAmount')
  },
  set(value: boolean) {
    uni.setStorageSync('viewAmount', value)
  },
})

onLoad(() => {
  const viewAmount = uni.getStorageSync('viewAmount')
  if (viewAmount) {
    isViewAmount.value = viewAmount
  } else {
    isViewAmount.value = true
  }
})

/**
 * 切换是否显示金额
 */
const toggleViewAmount = () => {
  isViewAmount.value = !isViewAmount.value
  uni.setStorageSync('viewAmount', isViewAmount.value)
}

const isLoading = ref<boolean>(false)
const _walletInfo = ref<MpExpertWalletInfoResponse>({} as MpExpertWalletInfoResponse)
const walletInfo = computed((): MpExpertWalletInfoResponse => {
  const { usableAmount, yesterdayAmount, extractedAmount, pendingAmount } = _walletInfo.value
  if (isViewAmount.value) {
    return {
      usableAmount: `¥${formatterAmount(usableAmount)}` as unknown as number,
      yesterdayAmount: `+¥${formatterAmount(yesterdayAmount)}` as unknown as number,
      extractedAmount: `¥${formatterAmount(extractedAmount)}` as unknown as number,
      pendingAmount: `¥${formatterAmount(pendingAmount)}` as unknown as number,
      fullName: _walletInfo.value.fullName,
      idCardVerifyStateCode: _walletInfo.value.idCardVerifyStateCode,
      idCardVerifyStateDesc: _walletInfo.value.idCardVerifyStateDesc,
    }
  } else {
    return {
      usableAmount: '********' as unknown as number,
      yesterdayAmount: '********' as unknown as number,
      extractedAmount: '********' as unknown as number,
      pendingAmount: '********' as unknown as number,
      fullName: _walletInfo.value.fullName,
      idCardVerifyStateCode: _walletInfo.value.idCardVerifyStateCode,
      idCardVerifyStateDesc: _walletInfo.value.idCardVerifyStateDesc,
    }
  }
})

/**
 * 提现按钮文本
 */
const btnText = computed(() => {
  if (
    _walletInfo.value.idCardVerifyStateCode === CertificationStateEnums.Certified ||
    _walletInfo.value.idCardVerifyStateCode === CertificationStateEnums.IdentityInfoWillExpire
  ) {
    return '立即提现'
  }
  return '立即实名认证并提现'
})

/**
 * 提现
 */
const goWithdraw = () => {
  if (
    _walletInfo.value.idCardVerifyStateCode === CertificationStateEnums.Certified ||
    _walletInfo.value.idCardVerifyStateCode === CertificationStateEnums.IdentityInfoWillExpire
  ) {
    uni.reLaunch({ url: '/pages/expert/withdraw/index' })
  } else {
    uni.reLaunch({ url: '/pages/expert/realname/index' })
  }
}

/**
 * 钱包余额和收益
 */
const loadExpertWalletInfo = async () => {
  try {
    isLoading.value = true
    _walletInfo.value = await getMpExpertWalletInfoAPI()
    isLoading.value = false
  } catch (error) {
    isLoading.value = false
  }
}

onShow(async () => {
  loadExpertWalletInfo()
})

/**
 * echart组件
 */
const summaryChartRef = ref<any>(null)

/**
 * Echart挂载结束事件
 */
const echartInitFinished = () => {
  summaryChartRef.value?.init(echarts, () => {
    loadExepertDailyRewardCharts()
  })
}

const activeDay = ref<number>(7)
const switchSummaryDays = (days: number) => {
  activeDay.value = days
  loadExepertDailyRewardCharts()
}

const echarts = require('../../../uni_modules/lime-echart/static/echarts.min')
const chartOption = reactive({
  grid: {
    top: '4%',
    left: '3%',
    right: '4%',
    bottom: '3%',
    height: '45%',
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    data: ['1', '2', '3', '4', '5', '6', '7'],
    axisTick: {
      //刻度线
      show: false,
    },
    axisLabel: {
      //刻度标签
      color: '#c7c2ca',
      fontSize: 11,
    },
    axisLine: {
      //坐标轴
      lineStyle: {
        color: '#c7c2ca',
        type: 'solid',
        width: '1',
      },
    },
    splitLine: {
      show: false, // 去除 x 轴网格线
    },
  },
  yAxis: {
    type: 'value',
    splitLine: {
      //x网格样式
      show: true,
      lineStyle: {
        color: '#c7c2ca',
        type: 'dashed',
        width: '1',
      },
    },
    axisLabel: {
      //刻度标签
      color: '#c7c2ca',
      fontSize: 11,
      formatter: function (value: any) {
        return Number(value) + '元'
      },
    },
  },
  series: [
    {
      data: [500000, 750000, 1000000, 654000, 874000, 412000, 200000],
      type: 'line',
      smooth: true,
    },
  ],
})

/**
 * 加载达人分佣回报数据
 */
const loadExepertDailyRewardCharts = async () => {
  try {
    summaryChartRef.value.showLoading()
    const { items } = await getMpExpertDailyRewardRecordAPI(activeDay.value)
    chartOption.xAxis.data = items.map((item: any) => dayjs(item.rewardDate).format('MM-DD'))
    chartOption.series[0].data = items.map((item: any) => item.rewardAmount)
    summaryChartRef.value?.setOption(chartOption)
    summaryChartRef.value.hideLoading()
  } catch (e) {
    summaryChartRef.value.hideLoading()
  }
}
</script>

<style scoped lang="scss">
.custom-navigation-bar {
  width: 100%;
  display: flex;
  padding: 15 * 2rpx;
  .left_icon_back {
    width: 12 * 2rpx;
    height: 24 * 2rpx;
    color: rgba($color: #ffffff, $alpha: 0.9);
  }

  .title {
    // 12 * 2rpx + 17 * 2rpx;
    margin-left: calc(50% - 29 * 2rpx);
    font-size: 17 * 2rpx;
    color: #fff;
  }
}

.page-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  padding-top: calc(v-bind(navBarHeight) * 2rpx);
  background: linear-gradient(180deg, rgb(128, 65, 230) 0%, rgb(248, 247, 250) 29.374%, rgb(248, 247, 250) 100%);
}

.wallet-wrapper {
  display: flex;
  flex-direction: column;
  padding: 10 * 2rpx;
  width: 100vw;
  height: 100%;
  .info-card {
    width: 100%;
    border-radius: 8 * 2rpx;
    background-color: #ffffff;

    .balance {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 50 * 2rpx;
      margin: 14 * 2rpx 0rpx;

      .label {
        display: flex;
        color: #999999;
        gap: 8rpx;
        font-size: 28rpx;
        align-items: center;

        .icon {
          width: 28rpx;
        }
      }

      .value {
        font-size: 58rpx;
        color: #13111a;
      }
    }
    .subtotal {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 54 * 2rpx;
      margin: 14 * 2rpx 0rpx;
      .item {
        margin: 0rpx auto;

        .label {
          font-size: 14 * 2rpx;
          color: #999999;
        }

        .value {
          font-size: 20 * 2rpx;
          color: #13111a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }
      }
      .split-line {
        width: 1 * 2rpx;
        height: 37 * 2rpx;
        background-color: #edebf2;
      }
    }
    .record-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 44 * 2rpx;
      margin: 2 * 2rpx 0rpx;
      border-top: 2rpx solid #edebf2;
      .btn {
        width: 70 * 2rpx;
        height: 24 * 2rpx;
        line-height: 24 * 2rpx;
        margin: auto;
        border-radius: 100 * 2rpx;
        background-color: rgba($color: #8041e6, $alpha: 0.1);
        text-align: center;
        font-size: 12 * 2rpx;
        color: #8041e6;
      }
    }
  }
  .summary-card {
    width: 100%;
    height: 300 * 2rpx;
    margin: 10 * 2rpx 0rpx;
    padding: 15 * 2rpx;
    border-radius: 8 * 2rpx;
    background-color: #ffffff;

    .title-switch-box {
      display: flex;
      height: 22 * 2rpx;
      .title {
        font-size: 16 * 2rpx;
        color: #13111a;
        margin-right: auto;
      }
      .actions {
        display: flex;
        width: 80 * 2rpx;
        height: 20 * 2rpx;
        margin-left: auto;
        border-radius: 2 * 2rpx;
        overflow: hidden;

        .btn {
          width: 50%;
          line-height: 20 * 2rpx;
          text-align: center;
          font-size: 12 * 2rpx;
          background-color: #f8f7fa;
          color: #c7c2ca;
          &.active {
            background-color: #8041e6;
            color: #fff;
          }
        }
      }
    }

    .summary-chart {
      margin-top: 15 * 2rpx;
      width: 100%;
      height: auto;
    }
  }
  .footer {
    display: flex;
    width: 100%;
    height: 48 * 2rpx;
    margin-top: auto;
    margin-bottom: env(safe-area-inset-bottom);
    .btn {
      width: 100%;
      line-height: 48 * 2rpx;
      text-align: center;
      border-radius: 24 * 2rpx;
      background-color: #8041e6;
      color: #ffffff;
      font-size: 14 * 2rpx;
      font-weight: 500 * 2rpx;
    }
  }
}
</style>
