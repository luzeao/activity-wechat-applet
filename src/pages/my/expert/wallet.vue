<template>
  <navigationBar :background="'transparent'">
    <template>
      <view class="back">
        <image class="left_icon_back" mode="widthFix" src="@/assets/images/back.svg" @click="goBack"> </image>
        <view class="title"> 钱包 </view>
      </view>
    </template>
  </navigationBar>
  <view class="bg"></view>
  <view class="wallet-view h-full">
    <!-- <view class="top flex items-center justify-between">
      <image class="img" src="@/assets/images/expert-bg.svg" />
      <view>
        <view class="text-label">
          可用提现余额(元)
          <image src="@/assets/images/viewNum.svg" mode="widthFix" class="viewDetailNum"></image>
        </view>
        <view class="text-value"></view>
      </view>
      <view class="line"></view>
      <view>
        <view class="text-label">昨日回报(元)</view>
        <view class="text-value"> +{{ yestDayAmount.toFixed(2) }} </view>
      </view>
    </view> -->
    <view class="infoCard">
      <view class="balance">
        <view class="label">
          提现余额(元)
          <image
            class="icon"
            src="@/assets/images/viewNum.svg"
            mode="widthFix"
            v-if="viewFlag"
            @click="viewFlag = !viewFlag"
          />
          <image class="icon" src="@/assets/images/hideNum.svg" mode="widthFix" v-else @click="viewFlag = !viewFlag" />
        </view>
        <view class="value">
          {{ viewFlag ? usableAmount.toFixed(2) : '********' }}
        </view>
      </view>

      <view class="inCome">
        <view class="last item">
          <view class="label">昨日回报(元)</view>
          <view class="value">{{ viewFlag ? `+${yestDayAmount.toFixed(2)}` : '****' }}</view>
        </view>
        <view class="withdrawn item">
          <view class="label">已提现金额(元)</view>
          <view class="value">{{ viewFlag ? `+${extractedAmount.toFixed(2)}` : '****' }}</view>
        </view>
      </view>
      <view class="cardFooter">
        <view class="btn" @click="nextPage('/pages/my/expert/subcommissionRecord')"> 分佣记录 </view>
        <view class="btn" @click="nextPage('/pages/my/expert/withdrawalRecord')"> 提现记录 </view>
      </view>
    </view>

    <view class="bottom">
      <view class="titleAndActions">
        <view class="title">销售统计</view>
        <view class="actions">
          <view :class="['btn', activeDay === 7 && 'active']" @click="checkDay(7)">7天</view>
          <view :class="['btn', activeDay === 30 && 'active']" @click="checkDay(30)">30天</view>
        </view>
      </view>
      <view style="width: 650rpx; height: 564rpx"><l-echart ref="chartRef"></l-echart></view>
    </view>

    <view class="footer">
      <!-- <view class="btn" @click="onClick">立即提现</view> -->
      <view class="btn" @click="toBlankCard">立即提现</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import {
  ref,
  reactive,
  // onMounted,
  nextTick,
} from 'vue'
import { useUserStore } from '@/stores'
import { onLoad } from '@dcloudio/uni-app'
import { expertWalletHandle, expertWalletInfoHandle } from '@/api/activity'

const nextPage = (url: string) => {
  uni.navigateTo({
    url,
  })
}

const echarts = require('../../../uni_modules/lime-echart/static/echarts.min')

const userStore = useUserStore()

const usableAmount = ref(0)
const yestDayAmount = ref(0)
const extractedAmount = ref(0)

const activeDay = ref(7)

const chartRef = ref<any>(null)

const viewFlag = ref(false)
const goBack = () => {
  uni.navigateBack()
}
const option = reactive({
  grid: {
    top: '4%',
    left: '3%',
    right: '4%',
    bottom: '3%',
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

const checkDay = async (day: number) => {
  activeDay.value = day
  const array = Array(day).fill('')
  // chartRef.value?.setOption({
  //   xAxis: {
  //     type: 'category',
  //     data: array.map((item, index) => (index + 1).toString()),
  //   },
  //   yAxis: {
  //     type: 'value',

  //   },
  //   series: [
  //     {
  //       lineStyle: 'dashed',
  //       data: array.map((item, index) => index + 158),
  //       type: 'line',
  //       smooth: true,
  //     },
  //   ],
  // })
  // option.xAxis.data = array.map((item, index) => (index + 1).toString())
  // chartRef.value?.setOption(option)

  getExpertWalletData()
}

// onMounted(() => {
//   // 组件能被调用必须是组件的节点已经被渲染到页面上
//   setTimeout(async () => {
//     console.log('onMounted', chartRef.value)
//     if (!chartRef.value) return
//     const myChart = await chartRef.value.init(echarts)
//     myChart.setOption(option)
//   }, 300)

// })

// const onClick = async () => {
//   // const res = await getTransferBills({
//   //   appId: wx.getAccountInfoSync().miniProgram.appId,
//   //   transfer_scene_id: 1001,
//   //   out_bill_no: 1696064530,
//   //   openid: 'oeU6f7c_b0_dsLZKCWUXIUH5Tti0',
//   // })
//   // console.log('res', userStore)

//   if (wx.canIUse('requestMerchantTransfer')) {
//     wx.requestMerchantTransfer({
//       mchId: '1696064530',
//       appId: wx.getAccountInfoSync().miniProgram.appId,
//       package:
//         'ABBQO+oYAAABAAAAAACsduL07ICsG8E7lA2zZxAAAADnGpepZahT9IkJjn90+1qgsrlbkoD2CgADPt/DLDDigt4snh7CuUNmAe3I2WiYWxTrjwGlaQhZxEwbMLmszmBywZ67WQSYkENuRSw3wASSK/oOfDk=',
//       success: (res) => {
//         // res.err_msg将在页面展示成功后返回应用时返回ok，并不代表付款成功
//         console.log('success:', res)
//       },
//       fail: (res) => {
//         console.log('fail:', res)
//       },
//     })
//   } else {
//     wx.showModal({
//       content: '你的微信版本过低，请更新至最新版本。',
//       showCancel: false,
//     })
//   }

//   // uni.navigateTo({
//   //   url: '/pages/my/expert/bankCard',
//   // })
// }

const toBlankCard = () => {
  uni.navigateTo({
    url: '/pages/my/expert/bankCardWeChat',
  })
}

/**
 * 获取达人钱包流水
 */
const getExpertWalletData = async () => {
  const res: any = await expertWalletHandle({
    days: activeDay.value,
  })
  if (res.code === 2000) {
    option.xAxis.data = Array(activeDay.value)
      .fill('')
      .map((item, index) => (index + 1).toString())
    option.series[0].data = res.data.items.map((item: any) => item.rewardAmount)
    chartRef.value.setOption(option)
  }
}

/**
 * 钱包余额和收益
 */
const getExpertWalletInfoData = async () => {
  const res: any = await expertWalletInfoHandle()
  if (res.code === 2000) {
    const data = res.data
    userStore.updateUsableAmount(data.usableAmount)
    usableAmount.value = data.usableAmount
    yestDayAmount.value = data.yesterdayAmount
    extractedAmount.value = data.extractedAmount
  }
}
const init = async () => {
  getExpertWalletInfoData() //获取基本数据

  await nextTick()
  await chartRef.value.init(echarts)
  getExpertWalletData() //获取初始化图标数据
}
onLoad(() => {
  init()
})
</script>

<style scoped lang="scss">
.back {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative; // 确保 back 元素在 backGround 上方
  z-index: 2; // 确保 back 元素在 backGround 上方
  padding: 0 30rpx;
  box-sizing: border-box;

  .left_icon_back {
    width: 24rpx;
    display: block;
  }

  .title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    height: 100%;
    font-size: 34rpx;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.bg {
  background-image: linear-gradient(to bottom, #8041e6, #f8f7fa);
  width: 100%;
  height: 440rpx;
  position: fixed;
  top: 0;
  left: 0;
}

.wallet-view {
  padding: 0 20rpx;
  position: relative;
  z-index: 2;

  .infoCard {
    margin-top: 32rpx;
    border-radius: 16rpx;
    background-color: #fff;

    .balance {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 28rpx 0;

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

    .inCome {
      display: flex;
      padding-bottom: 32rpx;
      border-bottom: 2rpx solid #edebf2;

      .item {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;

        .label {
          font-size: 28rpx;
          color: #999999;
        }

        .value {
          font-size: 40rpx;
          color: #13111a;
        }
      }

      .last {
        position: relative;

        &::after {
          content: '';
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          background-color: #edebf2;
          width: 2rpx;
          height: 74rpx;
        }
      }
    }

    .cardFooter {
      display: flex;
      justify-content: space-between;
      padding: 20rpx 108rpx;
      margin: 0;
      position: static;

      .btn {
        width: 140rpx;
        height: 48rpx;
        background-color: rgba(128, 65, 230, 0.1);
        color: rgb(128, 65, 230);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24rpx;
        border-radius: 24rpx;
      }
    }
  }

  .bottom {
    height: 468rpx;
    margin-top: 10rpx;
    border-radius: 16rpx;
    background: white;
    padding: 34rpx 30rpx 26rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 30rpx;

    .titleAndActions {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .title {
        font-size: 32rpx;
        color: #13111a;
      }

      .actions {
        display: flex;

        .btn {
          width: 80rpx;
          height: 40rpx;
          border-radius: 4rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f8f7fa;
          color: #c7c2ca;

          &.active {
            background-color: #8041e6;
            color: #fff;
          }
        }
      }
    }
  }

  .footer {
    position: fixed;
    bottom: 68rpx;
    left: 50%;
    transform: translateX(-50%);

    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 710rpx;
      height: 80rpx;
      border-radius: 52rpx;
      background-color: #8041e6;
      color: white;
      font-size: 28rpx;
    }
  }
}

.checkDay {
  width: 196rpx;
  height: 64rpx;
  padding: 4rpx;
  background: #f8f6fe;

  .check-li {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    height: 100%;
    font-size: 20rpx;

    &.active {
      background: white;
    }
  }
}
</style>
