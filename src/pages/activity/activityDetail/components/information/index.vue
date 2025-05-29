<template>
  <view class="information">
    <view class="information-title">
      请填写报名信息
      <image
        src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/close-icon-white.png"
        @click="closePopup"
      />
    </view>
    <view class="information-content">
      <view class="information-content-item" v-for="item in form" :key="item.id">
        <view v-if="item.type === 'text'" class="input">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.label }}
          </view>
          <input type="text" v-model="item.value" :placeholder="`请输入${item.label}`" :maxlength="11" />
        </view>
        <view v-if="item.type === 'number'" class="input">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.label }}
          </view>
          <input type="number" v-model="item.value" :placeholder="`请输入${item.label}`" :maxlength="11" />
        </view>
        <view v-if="item.type === 'time'" class="input">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.label }}
          </view>
          <uni-datetime-picker class="time-picker" type="date" :clear-icon="false" v-model="item.value" />
        </view>
        <view v-if="item.type === 'radio'" class="radio">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.label }}
          </view>
          <uv-radio-group v-model="item.value" placement="row" activeColor="#8041e6">
            <uv-radio
              v-for="info in item.options"
              :key="info.value"
              :label="info.label"
              :name="info.value"
              style="margin-right: 20rpx"
            >
            </uv-radio>
          </uv-radio-group>
        </view>
        <view v-if="item.type === 'checkbox'" class="radio">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.label }}
          </view>
          <uv-checkbox-group v-model="item.value" placement="row" activeColor="#8041e6">
            <uv-checkbox
              v-for="info in item.options"
              :key="info.value"
              :label="info.label"
              :name="info.value"
              style="margin-right: 20rpx"
            >
            </uv-checkbox>
          </uv-checkbox-group>
        </view>
      </view>
    </view>
    <view class="confirm-button" @click="confirm"> 确定 </view>
  </view>
</template>

<script lang="ts" setup>
import { isEmpty } from '@/utils/common'
import { ref, watch, PropType } from 'vue'
const props = defineProps({
  formValue: {
    type: Array as PropType<any[]>,
    required: true,
  },
})
// 当前页面表单对象
const form = ref<any>([])

// 监听传入的表单对象
watch(
  () => props.formValue,
  (newVal) => {
    if (newVal) {
      form.value = newVal
    }
  },
  { deep: true, immediate: true },
)

const emit = defineEmits(['closePopup', 'confirm'])

/**
 * 关闭弹窗回调
 */
const closePopup = () => {
  emit('closePopup')
}

/**
 * 提交表单回调
 */
const confirm = () => {
  let flag = true
  form.value.forEach((item: any) => {
    if (item.required && isEmpty(item.value)) {
      uni.showToast({
        title: '带星号为必填项，请输入必填项',
        icon: 'none',
      })
      flag = false
    }
  })
  if (!flag) return
  emit('confirm', form.value)
}
</script>

<style lang="scss" scoped>
.information {
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(180deg, #8041e6 0%, #f8f7fa 100%);
  border-radius: 32rpx 32rpx 0rpx 0rpx;
  padding-bottom: 30rpx;
  .information-title {
    width: 100%;
    height: 110rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 20rpx;
    font-weight: 600;
    font-size: 36rpx;
    color: #fff;
    image {
      width: 50rpx;
      height: 50rpx;
    }
  }
  .confirm-button {
    width: 710rpx;
    height: 80rpx;
    margin-top: 40rpx;
    background-color: #8041e6;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: bold;
    font-size: 32rpx;
    border-radius: 44rpx 44rpx 44rpx 44rpx;
  }
  .information-content {
    flex: 1;
    width: 710rpx;
    background-color: #fff;
    overflow: auto;
    padding: 30rpx 30rpx;
    border-radius: 24rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 40rpx;
    .information-content-item {
      width: 100%;
      .radio {
        width: 100%;
        padding: 0 20rpx;
        .label {
          flex-shrink: 0;
          font-size: 32rpx;
          color: #121212;
          .required {
            color: #ff5858;
            font-size: 32rpx;
          }
          margin-bottom: 32rpx;
        }
      }
      .input {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 18rpx 20rpx;
        border-radius: 8rpx;
        background: #f8f7fa;
        .label {
          width: 30%;
          flex-shrink: 0;
          font-size: 32rpx;
          color: #121212;
          .required {
            color: #ff5858;
            font-size: 32rpx;
          }
        }
        input {
          flex: 1;
          flex-shrink: 0;
        }
        .time-picker {
          flex: 1;
          flex-shrink: 0;
        }
      }
    }
  }
}
</style>
