<template>
  <navigationBar :background="'#ffffff'" :title="'报名记录'"></navigationBar>
  <view class="order">
    <template v-if="listLoading">
      <view class="order-item" v-for="(item, index) in myList" :key="index" @click="orderItemClick(item)">
        <view class="order-item-top flex-between">
          <view class="order-item-time">报名时间：{{ item.registrationTime }}</view>
          <view class="order-item-type">
			{{ item.verified ? '已核销' : '未核销' }}
		  </view>
        </view>
        <view class="order-item-bottom">
          <image class="order-item-img" :src="item.activityCoverPicture"></image>
          <view class="order-item-right">
            <view class="order-item-title">{{ item.activityName }}</view>
          </view>
        </view>
      </view>
      <notdata v-if="myList.length === 0"></notdata>
    </template>
	
	<uni-popup
	  name="poolPopup"
	  class="dialog-box"
	  ref="poolPopup"
	  :is-mask-click="true"
	  :safe-area="false"
	  mask-background-color="rgba(0, 0, 0, 0.2)"
	>
		<view class="sign-popup">
			<view>{{ state.selectInfo.activityName }}</view>
			<canvas id="qrcode" canvas-id="qrcode" class="item-content-title item-content-title-image"/>
			<view>{{ state.selectInfo.verificationCode }}</view>
			<view><text @click="closePopup">×</text></view>
		</view>
	</uni-popup>
  </view>
</template>

<script lang="ts" setup>
import { ref, reactive, onUnmounted } from 'vue'
import { getRegistratRecords } from '@/api/my';
import { onLoad } from '@dcloudio/uni-app';
import UQRCode from 'uqrcodejs';

const myList = ref([{
	paddingTime:{
		  days: 0,
		  hours: 0,
		  minutes: 0,
		  seconds: 0
		}
}]) as any;
const poolPopup = ref();
const listLoading = ref(false)

const queryData = reactive({
  pageIndex: 1, // 分页参数-页码
  pageSize: 10, // 分页参数-每页显示记录数量
})
const state = reactive({
	selectInfo: {}
}) as any;

onLoad(() => {
  getCustomerRecords()
})

// 获取我的信息
const getCustomerRecords = async () => {
  try {
    const res: any = await getRegistratRecords<Record<string, any>>();
    const { data, code } = res
    if (code == 2000) {
      if (data.current != 1) {
        myList.value = [...myList.value, ...(data.items)];
      } else {
        myList.value = data?.items || [];
      }
      queryData.pageIndex++
    } else {
      myList.value = []
    }
  } catch (e) {
    console.log(e)
    myList.value = []
  }
  listLoading.value = true;
}

const orderItemClick = (item: any) => {
  try {
	const qr = new UQRCode();
	qr.data = item.verificationCode;
	qr.size = 200;
	qr.make();
	const ctx = uni.createCanvasContext('qrcode', this);
	qr.canvasContext = ctx;
	qr.drawCanvas();

  } catch (error) {
	console.error('生成二维码失败:', error)
  }
	state.selectInfo = item;
	poolPopup.value?.open('center');
}
const closePopup = () => {
	poolPopup.value?.close();
}
</script>

<style lang="scss">
.sign-popup{
	padding: 20rpx 60rpx;
	border-radius: 20rpx;
	background-color: white;
	position: relative;
	>view{
		width: 100%;
		text-align: center;
	}
	>view:nth-child(1){
		margin: 30rpx 0;
	}
	>view:nth-child(3){
		margin: 30rpx 0;
	}
	>view:nth-child(4){
		position: absolute;
		bottom: -80rpx;
		left: 0;
		font-size: 36rpx;
		>text{
			border-radius: 50%;
			color: white;
			width: 60rpx;
			height: 60rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			margin: 0 auto;
			font-weight: bold;
			background-color: rgba(0, 0, 0, 0.4);
		}
	}
}
.generate-code {
  height: 100px;
  margin-top: 20%;
}
.agree-btn {
  color: #fff;
  border-color:#000;
  border-radius: 50rpx;
  width: 90%;
  height: 76rpx;
  font-size: 28rpx;
}
.content {
  background-color: #fffdb7;
  height: 100%;
  display: flex;
  flex-direction: column; /* 子元素垂直排列 */
  justify-content: center;
  align-items: center;
}
.item-content {
  background-color: #fff;
  width: 80%;
  height: 70%;
}
.item-content-title {
  margin-top: 7px;
}
.item-content-title-image {
  width: 200px;
  height: 200px;
}
.item-content-button {
  width: 80%;
  height: 10%;
  background-color: #fff;
  color: #bc7a00;
  text-align: center;
  margin-top: 20px;
  font-size: 16px;
}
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
      color: #2eb3ff;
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
