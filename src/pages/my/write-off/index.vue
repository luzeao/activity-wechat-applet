<template>
  <navigationBar background="#8041E6">
    <template>
      <view class="custom-navigation-bar">
        <image class="left_icon_back" mode="widthFix" :src="localImageUrl('images/back.svg')" @click="prevPage"></image>
        <view class="title"> 核销码 </view>
      </view>
    </template>
  </navigationBar>
  <view class="content">
    <view class="background"></view>
    <GoodsWriteOff
      class="goods-write-off"
      v-if="type === 'order'"
      @writeOff="writeOff"
      :id="id"
      :writeFlag="writeFlag"
    />
    <prizeWriteOff
      class="prize-write-off"
      v-if="type === 'prize'"
      @writeOff="writeOff"
      :id="id"
      :writeFlag="writeFlag"
    />
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import GoodsWriteOff from './components/goodsWriteOff.vue'
import prizeWriteOff from './components/prizeWriteOff.vue'
import { localImageUrl } from '@/utils/common'
import { onLoad } from '@dcloudio/uni-app'
import { activityCustomerLotteryWinningSelfVerifyAPI } from '@/https/activity'
import { selfVerifyOrderAPI } from '@/https/order'

const type = ref('order')
const id = ref('')
const writeFlag = ref(false)
/**
 * 返回上一页
 */
const prevPage = () => {
  uni.navigateBack()
}

/**
 * 核销
 */
const writeOff = async (data: any) => {
  const { writeInfo, type } = data
  uni.showModal({
    title: '提示',
    content: '确定核销吗？',
    success: async (res) => {
      if (res.confirm) {
        if (type === 'order') {
          try {
            const { successful, message } = await selfVerifyOrderAPI(writeInfo.orderId)
            if (successful) {
              writeFlag.value = true
            } else {
              uni.showToast({
                title: message,
                icon: 'none',
              })
            }
          } catch (error) {
            console.log(error)
          }
        } else if (type === 'prize') {
          try {
            const { successful, message } = await activityCustomerLotteryWinningSelfVerifyAPI(writeInfo.recordId)
            if (successful) {
              writeFlag.value = true
            } else {
              uni.showToast({
                title: message,
                icon: 'none',
              })
            }
          } catch (error) {
            console.log(error)
          }
        }
      } else if (res.cancel) {
      }
    },
  })
}

onLoad((options: any) => {
  type.value = options.type
  id.value = options.id
})
</script>

<style lang="scss" scoped>
.custom-navigation-bar {
  width: 100%;
  display: flex;
  padding: 15 * 2rpx;
  position: relative;

  .left_icon_back {
    width: 12 * 2rpx;
    height: 24 * 2rpx;
  }

  .title {
    margin-left: calc(50% - 80rpx);
    font-size: 17 * 2rpx;
    color: #fff;
  }
}

.content {
  position: relative;
  width: 100vw;
  padding: 20rpx;

  .background {
    width: 100vw;
    height: 600rpx;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
    width: 100vw;
    height: 600rpx;
    background: #8041e6;
  }

  .goods-write-off {
    position: relative;
    z-index: 1;
    margin-top: 20rpx;
  }

  .prize-write-off {
    position: relative;
    z-index: 1;
    margin-top: 20rpx;
  }
}
</style>
