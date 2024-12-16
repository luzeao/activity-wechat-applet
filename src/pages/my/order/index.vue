<template>
  <navigationBar :background="'#ffffff'" :title="'订单续费'"></navigationBar>
  <view class="order">
    <view class="open-tab open-tab-type1">
      <view
        class="open-tab-item"
        :class="{ active: activeIndex == index }"
        v-for="(item, index) in tabsList"
        :key="index"
        @click="tabClick(item, index)"
        >{{ item }}</view
      >
    </view>
    <template v-if="listLoading">
      <view class="order-item" v-for="(item, index) in myList" :key="index" @click="orderItemClick(item)">
        <view class="order-item-top flex-between">
          <view v-if="item.orderStateCode === 1" class="order-item-time">剩余支付时间：{{ item.paddingTime ? item.paddingTime.minutes : '' }}:{{ item.paddingTime ? item.paddingTime.seconds : '' }}</view>
          <view style="color: #BBBBBB;" v-else class="order-item-time">{{ item.orderTime }}</view>
          <view class="order-item-type">{{ item.orderStateDesc || '' }}</view
          ><!-- 已支付 -->
        </view>
        <view class="order-item-bottom">
          <image class="order-item-img" :src="item.waresCoverPicture"></image>
          <view class="order-item-right">
            <view class="order-item-title">{{ item.waresName }}</view>
            <view class="order-item-tip">
              <view
                v-for="(tagItem, index) in item.activityTags"
                :key="index"
                class="order-item-tips"
                :class="{ red: false, blue: true }"
                >{{ tagItem }}</view
              >
              <!-- <view class="order-item-tips" :class="{ red: true, blue: false }">阶梯拼团</view> -->
            </view>
            <view class="order-item-num">
              <view class="order-item-price"
                ><text class="text">{{ item.orderStateCode === 5 ? '退款' : ''}}</text>
                <template v-if="item.amount">
                  <text class="unit">￥</text>{{ item.amount.integer
                  }}<text class="float">{{ item.amount.fraction }}</text>
                </template>
              </view>
            </view>
            <view v-if="item.orderStateCode === 1" class="order-item-btn open-btn">去支付</view>
          </view>
        </view>
      </view>
      <notdata v-if="myList.length === 0"></notdata>
    </template>
  </view>
</template>

<script lang="ts" setup>
import { ref, reactive, onUnmounted } from 'vue'
import refreshHooks from '@/core/hooks/refresh'
import { getOrderRecords, getOrderPendingPayment } from '@/api/my';
import { onLoad } from '@dcloudio/uni-app';
import { removeTrailingZeros, callbackTime } from '@/utils/common'

let timer = null;
const tabsList = ref(['全部订单', '待支付'])
const activeIndex = ref(0)
const myList = ref([{
	paddingTime:{
		  days: 0,
		  hours: 0,
		  minutes: 0,
		  seconds: 0
		}
}]) as any;
const listLoading = ref(false)

const queryData = reactive({
  pageIndex: 1, // 分页参数-页码
  pageSize: 10, // 分页参数-每页显示记录数量
})

onLoad(() => {
  getCustomerRecords()
})

onUnmounted(() => {
	clearInterval(timer);
	timer = null
})

const getList = async () => {
  try {
    await getCustomerRecords()
  } catch (e) {
    console.log(e)
  } finally {
    listLoading.value = true
  }
}
const reset = async () => {
  queryData.pageIndex = 1
}
const { listInfo } = refreshHooks(getList, reset)
// 获取我的信息
const getCustomerRecords = async () => {
  try {
    const res: any = activeIndex.value === 0 ? await getOrderRecords<Record<string, any>>(queryData) : await getOrderPendingPayment(queryData);
    const { data, code } = res
    if (code == 2000) {
      if (data.current != 1) {
        myList.value = [...myList.value, ...(data.items)];
      } else {
        myList.value = data?.items || [];
      }
      queryData.pageIndex++
      listInfo.value = data
    } else {
      myList.value = []
    }
  } catch (e) {
    console.log(e)
    myList.value = []
  }
  myList.value = myList.value?.map((items: any) => {
	  return { ...items, amount: removeTrailingZeros(items.orderAmount) }
  })
  if (timer) {
	  clearInterval(timer)
	  timer = null
  }
  timer = setInterval(() => {
	  myList.value = myList.value?.map((items: any) => {
	  	  return { ...items, paddingTime: items.paymentExpireTime ? callbackTime(items.paymentExpireTime) : {
		  days: 0,
		  hours: 0,
		  minutes: 0,
		  seconds: 0
		} }
	  })
  }, 1000)
  listLoading.value = true;
}
const tabClick = (item: any, index: number) => {
  activeIndex.value = index
  queryData.pageIndex = 1
  getList()
}
const orderItemClick = (item: any) => {
  uni.navigateTo({ url: `/pages/my/order/detail?orderId=${item.orderId}` })
}
refreshHooks(getList, reset)

</script>

<style lang="scss">
.order {
  position: relative;
  width: 750rpx;
  // height: calc(100vh - 124rpx);
  height: 100vh;
  background: #f7f7f7;
  .open-tab {
    height: 100rpx;
    background: #ffffff;
    margin-bottom: 10rpx;
    &-item {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  &-item {
    padding: 0 30rpx;
    width: 750rpx;
    background: #ffffff;
    border-radius: 32rpx;
    box-sizing: border-box;
    + .order-item {
      margin-top: 20rpx;
    }
    &-img {
      width: 200rpx;
      height: 220rpx;
      border-radius: 32rpx;
    }
    &-top {
      height: 80rpx;
      background: #ffffff;
      box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.06);
    }
    &-time {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #f8464f;
      line-height: 36rpx;
    }
    &-type {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 28rpx;
      color: #2eb3ff;
      line-height: 40rpx;
    }
    &-bottom {
      display: flex;
      justify-content: center;
      padding: 20rpx 0 30rpx;
      box-sizing: border-box;
    }
    &-right {
      position: relative;
      flex: 1;
      min-height: 220rpx;
      padding-top: 10rpx;
      margin-left: 30rpx;
    }
    &-title {
      margin-bottom: 16rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 32rpx;
      color: #222222;
      line-height: 44rpx;
    }
    &-tip {
      display: flex;
      align-items: center;
      &s {
        display: flex;
        align-items: center;
        justify-content: center;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        line-height: 36rpx;
        height: 36rpx;
        border-radius: 8rpx;
        padding: 0 10rpx;
        &.blue {
          color: #1ca2ff;
          background: rgba(28, 162, 255, 0.15);
        }
        &.red {
          color: #fd8db5;
          background: rgba(254, 160, 194, 0.25);
        }
        + .order-item-tips {
          margin-left: 10rpx;
        }
      }
    }
    &-btn {
      position: absolute;
      right: 0;
      top: 166rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 28rpx;
      color: #ffffff;
      line-height: 40rpx;
      &.open-btn {
        width: 176rpx;
        height: 64rpx;
        background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
        border-radius: 32rpx;
      }
    }
    &-price {
      margin-top: 48rpx;
      display: flex;
      align-items: flex-end;
      font-family: DINAlternate, DINAlternate;
      font-weight: bold;
      font-size: 48rpx;
      color: #f8464f;
      line-height: 56rpx;
      .text {
        margin-right: 2rpx;
        font-family: DINAlternate, DINAlternate;
        font-weight: bold;
        font-size: 32rpx;
        color: #f8464f;
        line-height: 46rpx;
      }
      .unit {
        margin-right: 2rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 28rpx;
        color: #f8464f;
        line-height: 40rpx;
      }
      .float {
        line-height: 38rpx;
        font-size: 28rpx;
      }
      .num {
        margin-left: 16rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 22rpx;
        color: #f8464f;
        line-height: 38rpx;
        &.gray {
          color: rgba(153, 153, 153, 1);
        }
      }
    }
  }
}
</style>
