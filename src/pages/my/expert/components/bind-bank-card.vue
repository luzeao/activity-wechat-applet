<template>
  <view class="bind-view h-full">
    <view class="top">
      <view class="title" style="margin-bottom: 8rpx">绑定银行卡</view>
      <view class="flex">
        <image src="@/assets/icons/shield.svg" style="width: 28rpx; height: 28rpx" />
        <view class="des-color">请绑定名下的银行储蓄卡</view>
      </view>
    </view>

    <view class="bank-info">
      <XForm ref="formRef" :fields="fields" :rules="rules" :defaultValue="defaultValue"> </XForm>
    </view>

    <view class="footer">
      <view class="btn" @click="onClick">绑定银行卡</view>
    </view>
  </view>
</template>

<script lang="ts">
/**
 * 解除样式隔离
 */
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

<script setup lang="ts">
import { ref, reactive } from 'vue'

import XForm from '@/components/xform/index.vue'

const defaultValue = reactive({})

const rules = ref({
  studentName: {
    rules: [
      {
        required: true,
        errorMessage: '姓名不能为空',
      },
    ],
  },
  phoneNumber: {
    rules: [
      {
        required: true,
        errorMessage: '手机号码不能为空',
      },
      {
        format: 'number',
        errorMessage: '手机号码只能输入数字',
      },
    ],
  },
})
const fields = [
  {
    name: 'studentName',
    label: '所属银行',
    type: 'input',
    required: true,
    rules: [],
    placeholder: '系统会自动识别，请确认信息是否正确',
  },
  {
    name: 'phoneNumber',
    label: '银行卡号',
    type: 'input',
    required: true,
    placeholder: '系统会自动识别，请确认信息是否正确',
  },
]
const onClick = () => {
  console.log('onClick')
}
</script>

<style scoped lang="scss">
.des-color {
  color: #5c5869;
}

.title {
  font-size: 40rpx;
  font-weight: 500;
}

.bind-view {
  padding: 32rpx 40rpx;
}
.bank-info {
  margin: 20rpx 0 52rpx;
  padding: 0 40rpx;
  width: 670rpx;
  background: white;
}

::v-deep .modify-form {
  padding: 0;
}

.footer {
  width: 100%;
  .btn {
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 560rpx;
    height: 96rpx;
    border-radius: 52rpx;
    background: $uni-color-primary;
    font-size: 28rpx;
    color: white;
  }
}
</style>
