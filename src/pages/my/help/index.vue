<template>
  <navigationBar :background="'#ffffff'" :title="'帮助与反馈'"></navigationBar>
  <view class="help">
    <view class="help-head flex-between" @click="openAgreement">
      <view class="help-head-left">用户注册协议</view>
      <view class="help-head-right flex-center">用户隐私手册</view>
    </view>
    <view class="help-textarea-box">
      <textarea
        v-model="remark"
        class="help-textarea"
        placeholder-style="color:#CCCCCC;"
        placeholder="请在此输入您要反馈的内容"
        :maxlength="remarkLen"
      />
      <view class="len flex-center">
        <view class="my-len">{{ remark.length }}</view>
        /{{ remarkLen }}
      </view>
    </view>
    <view class="help-btn flex-center">提交</view>
  </view>
  <dialogAgreement v-model:visible="agreementVisible" />
</template>

<script lang="ts" setup>
import dialogAgreement from '@/components/dialog/dialog-agreement.vue'
import { ref } from 'vue'

const remark = ref('')
const remarkLen = ref(100)
const agreementVisible = ref(false)

const openAgreement = () => {
  agreementVisible.value = true
}
</script>

<style lang="scss">
.help {
  position: relative;
  width: 750rpx;
  height: calc(100vh - 124rpx);
  background: #ffffff;
  &-head {
    width: 690rpx;
    margin: 30rpx auto 0;
    &-left {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 28rpx;
      color: #333333;
      line-height: 40rpx;
    }
    &-right {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 28rpx;
      color: #999999;
      line-height: 40rpx;
    }
  }
  &-textarea {
    margin: 60rpx auto 0;
    width: 692rpx;
    height: 400rpx;
    background: #f7f7f7;
    border-radius: 32rpx;
    padding: 30rpx;
    box-sizing: border-box;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 400;
    font-size: 28rpx;
    color: #333333;
    line-height: 40rpx;
    &-box {
      position: relative;
      .len {
        position: absolute;
        right: 60rpx;
        bottom: 30rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 500;
        font-size: 28rpx;
        color: #999999;
        line-height: 40rpx;
      }
      .my-len {
        color: #222222;
      }
    }
  }
  &-btn {
    position: absolute;
    bottom: 66rpx;
    left: 50%;
    width: 690rpx;
    height: 100rpx;
    background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
    border-radius: 50rpx;
    transform: translateX(-50%);
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 500;
    font-size: 32rpx;
    color: #ffffff;
    line-height: 44rpx;
  }
}
</style>
