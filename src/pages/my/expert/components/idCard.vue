<template>
  <view class="idcard-view h-full flex flex-col">
    <view class="top">
      <view class="title" style="margin-bottom: 8rpx">身份信息验证</view>
      <view class="flex">
        <image src="@/assets/icons/shield.svg" style="width: 28rpx; height: 28rpx" />
        <view class="des-color">根据监管要求身份证照片仅用于实名认证</view>
      </view>
    </view>

    <view class="content flex-1" style="overflow: auto">
      <view class="des-size" style="margin-top: 32rpx; margin-bottom: 20rpx">请分别上传身份证人像和国徽面</view>
      <view class="idcard-group flex items-center justify-between">
        <view>
          <view class="des-size" style="margin-bottom: 16rpx">人像面</view>
          <view class="des-color">请上传身份证人像面</view>
        </view>

        <image src="@/assets/images/idcard-people.svg" style="width: 252rpx; height: 172rpx" />
      </view>

      <view class="idcard-group flex items-center justify-between">
        <view>
          <view class="des-size" style="margin-bottom: 16rpx">国徽面</view>
          <view class="des-color">请上传身份证国徽面</view>
        </view>

        <image src="@/assets/images/idcard-country.svg" style="width: 252rpx; height: 172rpx" />
      </view>

      <view class="idcard-info">
        <view class="des-color">身份证照片上传要求</view>

        <view class="idcard-rule flex items-center" style="gap: 32rpx">
          <view v-for="(item, index) in ruleArray" :key="index">
            <image :src="item.icon" style="width: 124rpx; height: 80rpx" :class="[item.filter ? 'blur-effect' : '']" />
            <view class="flex items-center">
              <image v-if="item.state === 'fail'" src="@/assets/icons/fail.svg" style="width: 20rpx; height: 20rpx" />
              <image v-else src="@/assets/icons/pass.svg" style="width: 20rpx; height: 20rpx" />
              <view>{{ item.des }}</view>
            </view>
          </view>
        </view>

        <XForm ref="formRef" :fields="fields" :rules="rules" :defaultValue="defaultValue"></XForm>
      </view>
    </view>
    <view class="footer">
      <view class="btn" @click="onClick">确认并继续</view>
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

import idcard1 from '@/assets/images/idcard1.svg'
import idcard2 from '@/assets/images/idcard2.svg'
import idcard3 from '@/assets/images/idcard3.svg'
import idcard4 from '@/assets/images/idcard4.svg'

const ruleArray = [
  {
    des: '标准拍摄',
    icon: idcard1,
    state: 'pass',
  },
  {
    des: '边框缺失',
    icon: idcard4,
    state: 'fail',
  },
  {
    des: '照片模糊',
    icon: idcard3,
    state: 'fail',
    filter: true,
  },
  {
    des: '闪光强烈',
    icon: idcard2,
    state: 'fail',
  },
]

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
    label: '姓名',
    type: 'input',
    required: true,
    rules: [],
    placeholder: '系统会自动识别，请确认信息是否正确',
  },
  {
    name: 'phoneNumber',
    label: '身份证号',
    type: 'input',
    required: true,
    placeholder: '系统会自动识别，请确认信息是否正确',
  },
  {
    name: 'phoneNumber',
    label: '有效期限',
    type: 'input',
    required: true,
    placeholder: '系统会自动识别，请确认信息是否正确',
  },
]

const emits = defineEmits(['next'])
const onClick = () => {
  console.log('onClick')
  emits('next')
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

.des-size {
  font-size: 28rpx;
}

.idcard-view {
  padding-top: 32rpx;
  .top {
    padding: 0 40rpx 32rpx;
  }
  .content {
    padding: 0 40rpx;
  }
}

.idcard-group {
  margin-bottom: 12rpx;
  padding: 0 32rpx;
  width: 670rpx;
  height: 200rpx;
  border-radius: 24rpx;
  background: white;
}

.idcard-info {
  padding: 30rpx 40rpx;
  background: white;
  border-radius: 24rpx;
}

.blur-effect {
  filter: blur(1px); // 调整模糊程度
}

.idcard-rule {
  padding: 16rpx 0 52rpx;
}

::v-deep .modify-form {
  padding: 0;
}

.footer {
  padding-bottom: 68rpx;
  width: 100%;
  background: white;
  .btn {
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 632rpx;
    height: 72rpx;
    border-radius: 36rpx;
    background: $uni-color-primary;
    color: white;
  }
}
</style>
