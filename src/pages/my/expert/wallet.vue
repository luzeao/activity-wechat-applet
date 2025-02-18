<template>
  <view class="wallet-view h-full">
    <view class="top flex items-center justify-between">
      <image class="img" src="@/assets/images/expert-bg.svg" />
      <view>
        <view class="text-label">可用提现余额(元)</view>
        <view class="text-value">132,500.687</view>
      </view>
      <view class="line"></view>
      <view>
        <view class="text-label">昨日回报(元)</view>
        <view class="text-value"> +25.6 </view>
      </view>
    </view>

    <view class="bottom">
      <view class="flex justify-between">
        <view style="font-size: 32rpx">销售统计</view>
        <view class="checkDay flex items-center">
          <view :class="['check-li', activeDay === 7 && 'active']" @click="checkDay(7)">7天</view>
          <view :class="['check-li', activeDay === 30 && 'active']" @click="checkDay(30)">30天</view>
        </view>
      </view>
      <view style="width: 650rpx; height: 564rpx"><l-echart ref="chartRef"></l-echart></view>
    </view>

    <view class="footer">
      <view class="btn" @click="onClick">立即提现</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores'

const echarts = require('../../../uni_modules/lime-echart/static/echarts.min')

const userStore = useUserStore()
const activeDay = ref(7)

const chartRef = ref(null)
const option = {
  xAxis: {
    type: 'category',
    data: ['1', '2', '3', '4', '5', '6', '7'],
  },
  yAxis: {
    type: 'value',
  },
  series: [
    {
      data: [820, 932, 901, 934, 1290, 1330, 1320],
      type: 'line',
      smooth: true,
    },
  ],
}

const checkDay = async (day: number) => {
  activeDay.value = day
  const array = Array(day).fill(1)
  chartRef.value?.setOption({
    xAxis: {
      type: 'category',
      data: array.map((item, index) => (index + 1).toString()),
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        data: array.map((item, index) => index + 158),
        type: 'line',
        smooth: true,
      },
    ],
  })
}

onMounted(() => {
  // 组件能被调用必须是组件的节点已经被渲染到页面上
  setTimeout(async () => {
    console.log('onMounted', chartRef.value)
    if (!chartRef.value) return
    const myChart = await chartRef.value.init(echarts)
    myChart.setOption(option)
  }, 300)
})

const onClick = async () => {
  // const res = await getTransferBills({
  //   appId: wx.getAccountInfoSync().miniProgram.appId,
  //   transfer_scene_id: 1001,
  //   out_bill_no: 1696064530,
  //   openid: 'oeU6f7c_b0_dsLZKCWUXIUH5Tti0',
  // })
  // console.log('res', userStore)

  if (wx.canIUse('requestMerchantTransfer')) {
    wx.requestMerchantTransfer({
      mchId: '1696064530',
      appId: wx.getAccountInfoSync().miniProgram.appId,
      package:
        'ABBQO+oYAAABAAAAAACsduL07ICsG8E7lA2zZxAAAADnGpepZahT9IkJjn90+1qgsrlbkoD2CgADPt/DLDDigt4snh7CuUNmAe3I2WiYWxTrjwGlaQhZxEwbMLmszmBywZ67WQSYkENuRSw3wASSK/oOfDk=',
      success: (res) => {
        // res.err_msg将在页面展示成功后返回应用时返回ok，并不代表付款成功
        console.log('success:', res)
      },
      fail: (res) => {
        console.log('fail:', res)
      },
    })
  } else {
    wx.showModal({
      content: '你的微信版本过低，请更新至最新版本。',
      showCancel: false,
    })
  }

  // uni.navigateTo({
  //   url: '/pages/my/expert/bankCard',
  // })
}
</script>

<style scoped lang="scss">
.wallet-view {
  padding: 0 20rpx;

  .top {
    position: relative;
    height: 192rpx;
    padding: 52rpx 72rpx 52rpx 52rpx;
    .img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
    }

    view {
      color: white;
    }

    .text-value {
      margin-top: 8rpx;
      font-size: 40rpx;
      font-weight: bold;
    }

    .line {
      margin-right: 50rpx;
      height: 100%;
      width: 2px;
      background: #8a7dff;
    }
  }

  .bottom {
    padding: 28rpx 20rpx;
    margin-top: 20rpx;
    height: 656rpx;
    border-radius: 24rpx;
    background: white;
  }

  .footer {
    margin-top: 28rpx;
    width: 100%;
    .btn {
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 520rpx;
      height: 96rpx;
      border-radius: 52rpx;
      background: $uni-color-primary;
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
