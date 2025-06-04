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
    <GoodsWriteOff class="goods-write-off" v-if="true" @writeOff="writeOff" />
    <prizeWriteOff class="prize-write-off" v-if="false" @writeOff="writeOff" />
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import GoodsWriteOff from './components/goodsWriteOff.vue'
import prizeWriteOff from './components/prizeWriteOff.vue'
import { localImageUrl } from '@/utils/common'

/**
 * 返回上一页
 */
const prevPage = () => {
  uni.navigateBack()
}

/**
 * 核销
 */
const writeOff = (data: any) => {
  console.log('核销', data)
}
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
