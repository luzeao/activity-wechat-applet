<template>
  <view class="write-conitanier" v-if="isNotEmpty(writeInfo)">
    <view class="top">
      <view class="write-info">
        <view class="info-image">
          <image :src="writeInfo.productCoverPicture" />
        </view>
        <view class="info-data">
          <view class="info-title">
            {{ writeInfo.activityTitle }}
          </view>
          <view class="info-price">
            <text class="good-name">{{ writeInfo.productName }}</text>
            <text class="price-unit">x1</text>
            <text class="price-text">￥{{ writeInfo.orderAmount }}</text>
          </view>
        </view>
      </view>
      <view class="create-time">下单时间: {{ writeInfo.transactionTime }}</view>
      <view class="scan-info">
        <view class="scan-title">
          请把核销码
          <span class="active-text">提供给商家</span>
          或点击
          <span class="active-text">立即核销</span>
        </view>
        <!-- 二维码展示 -->
        <uv-qrcode
          ref="qrcode"
          size="380rpx"
          :value="writeInfo.verificationCode"
          v-if="writeInfo.orderStateCode === OrderStateEnums.Paid"
        ></uv-qrcode>
        <view class="disabled-bg" v-else>
          <image src="@/assets/index/write-code-empty.png" />
          <text>已核销</text>
        </view>

        <view class="scan-code-text" @click="copy">
          核销码: {{ writeInfo.verificationCode }}
          <image src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/copy-icon.png" />
        </view>
      </view>
      <view class="scan-btn" @click="writeOff" v-if="writeInfo.orderStateCode === OrderStateEnums.Paid">
        立即核销
      </view>
      <view class="disabled" @click="writeOff" v-else> 已核销 </view>
    </view>
    <view class="bottom">
      <view class="content">
        <view class="label">订单状态：</view>
        <view :class="`status_${writeInfo.orderStateCode} status`">{{ writeInfo.orderStateDesc }}</view>
      </view>
      <view class="content">
        <view class="label">订单编号：</view>
        <view class="value">{{ writeInfo.orderId }}</view>
      </view>
      <view class="content">
        <view class="label">核销时间：</view>
        <view class="value">{{ writeInfo.verificationTime || '--' }}</view>
      </view>
      <view class="content">
        <view class="label">核销人：</view>
        <view class="value">{{ writeInfo.verifierName || '--' }}</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { isNotEmpty } from '@/utils/common'
import { getOrderVerifierInfoAPI } from '@/https/order'
import { ActivityCustomerOrderProductVerifierInfoVo } from '@/https/order/index.d'
import { OrderStateEnums } from '@/types/enums.d'

const props = defineProps<{
  id: string
  writeFlag: boolean
}>()

const emit = defineEmits(['writeOff'])
const writeInfo = ref<ActivityCustomerOrderProductVerifierInfoVo>({} as ActivityCustomerOrderProductVerifierInfoVo)

/**
 * 核销
 */
const writeOff = () => {
  emit('writeOff', { type: 'order', writeInfo: writeInfo.value })
}

/**
 * 获取客户订单详情
 */
const getWriteInfo = async () => {
  const data = await getOrderVerifierInfoAPI(props.id)
  writeInfo.value = data
}

/**
 * 监听手动点击核销成功之后
 */
watch(
  () => props.writeFlag,
  (newVal) => {
    if (newVal) {
      getWriteInfo()
    }
  },
)

/**
 * 监听id
 */
watch(
  () => props.id,
  (newVal) => {
    if (newVal) {
      getWriteInfo()
    }
  },
  { deep: true, immediate: true },
)

/**
 * 复制
 */
const copy = () => {
  uni.setClipboardData({
    data: writeInfo.value.verificationCode || '',
  })
}
</script>

<style lang="scss" scoped>
.write-conitanier {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  .top {
    width: 100%;
    height: 1107rpx;
    background-color: #fff;
    border-radius: 20rpx;
    padding: 30rpx;
  }
  .bottom {
    width: 100%;
    min-height: 235rpx;
    background-color: #fff;
    margin-top: 20rpx;
    border-radius: 24rpx;
    padding: 30rpx 20rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    .content {
      display: flex;
      align-items: center;
      font-size: 32rpx;
      .label {
        color: #999999;
      }
      .value {
        color: #0d0919;
      }
      .status {
        height: 40rpx;
        padding: 5rpx 15rpx;
        border-radius: 8rpx;
        font-weight: 400;
        font-size: 24rpx;
        background-color: red;
      }

      .status_1 {
        background-color: #ff585810;
        color: #ff5858;
      }

      .status_2 {
        background-color: #4d4b5310;
        color: #666666;
      }

      .status_3 {
        background-color: #4d4b5310;
        color: #666666;
      }

      .status_4 {
        background-color: #13b10810;
        color: #13b108;
      }

      .status_5 {
        background-color: #f2ebfd;
        color: #8041e6;
      }

      .status_6 {
        background-color: #ebb50010;
        color: #ebb500;
      }

      .status_7 {
        background-color: #ebb50010;
        color: #ebb500;
      }
    }
  }
}
.write-info {
  display: flex;
  align-items: center;
  .info-image {
    flex-shrink: 0;
    width: 194rpx;
    height: 150rpx;
    border-radius: 10rpx;
    overflow: hidden;
    background-color: #8041e6;
    image {
      width: 100%;
      height: 100%;
    }
  }
  .info-data {
    height: 150rpx;
    margin-left: 20rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 1;
    .info-title {
      font-weight: 800;
      font-size: 32rpx;
      color: #0d0919;
      line-height: 45rpx;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2; /* 限制在一个块元素显示的文本的行数 */
      overflow: hidden; /* 隐藏溢出的内容 */
      text-overflow: ellipsis; /* 显示省略符号来代表被修剪的文本 */
      vertical-align: top;

      .tag {
        width: 112rpx;
        height: 36rpx;
        padding: 1rpx 4rpx;
        border-radius: 5rpx;
        vertical-align: top;
        font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
        margin-right: 10rpx;
        font-weight: 800;
        font-size: 26rpx;
        color: #ffffff;
        display: inline-block;
        text-align: center;
        line-height: 36rpx;
        margin-top: 5rpx;
      }
    }
    .info-price {
      display: flex;
      align-items: center;
      .good-name {
        flex: 1;
        font-weight: 800;
        font-size: 32rpx;
        color: #0d0919;
        overflow: hidden;
        text-overflow: ellipsis;
        word-break: keep-all;
      }

      .price-text {
        font-weight: 800;
        font-size: 32rpx;
        color: #8041e6;
        line-height: 45rpx;
      }
      .price-unit {
        font-weight: normal;
        font-size: 28rpx;
        color: #0d0919;
        line-height: 45rpx;
        margin-right: 41rpx;
      }
    }
  }
}
.create-time {
  font-weight: normal;
  font-size: 32rpx;
  color: #666666;
  line-height: 45rpx;
  padding-bottom: 30rpx;
  border-bottom: 1px solid #eaeaea;
  margin: 30rpx auto;
}
.scan-info {
  width: 100%;
  height: 650rpx;
  background: rgba(128, 65, 230, 0.05);
  border-radius: 8rpx;
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  .scan-title {
    font-size: 32rpx;
    line-height: 45rpx;
    color: #0d0919;
    margin-bottom: 50rpx;
    .active-text {
      color: #8041e6;
    }
  }
  .disabled-bg {
    width: 380rpx;
    height: 380rpx;
    background-color: #999;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    image {
      width: 100%;
      height: 100%;
      position: absolute;
      z-index: 0;
    }
    text {
      font-weight: 400;
      font-size: 40rpx;
      color: #ffffff;
      line-height: 56rpx;
      position: relative;
    }
  }

  .scan-code-text {
    display: flex;
    align-items: center;
    font-weight: 800;
    font-size: 36rpx;
    color: #0d0919;
    margin-top: 45rpx;
    image {
      width: 48rpx;
      height: 48rpx;
      margin-left: 16rpx;
    }
  }
}
.scan-btn {
  width: 100%;
  height: 80rpx;
  background: #8041e6;
  border-radius: 40rpx 40rpx 40rpx 40rpx;
  font-size: 32rpx;
  color: #ffffff;
  line-height: 45rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 48rpx;
}
.disabled {
  width: 100%;
  height: 80rpx;
  background: #999;
  border-radius: 40rpx 40rpx 40rpx 40rpx;
  font-size: 32rpx;
  color: #ffffff;
  line-height: 45rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 48rpx;
}
</style>
