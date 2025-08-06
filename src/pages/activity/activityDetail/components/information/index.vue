<template>
  <view class="information">
    <view class="information-title">
      请填写报名信息
      <image
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon-white.png"
        @click="closePopup"
      />
    </view>
    <view class="information-content" v-if="isNotEmpty(form)">
      <view class="information-content-item" v-for="item in form" :key="item.fieldId">
        <view v-if="item.formTypeCode === InformationTypeEnums.Text" class="input">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.fieldName }}
          </view>
          <input type="text" v-model="item.value" :placeholder="`请输入${item.fieldName}`" :maxlength="11" />
        </view>
        <view v-if="item.formTypeCode === InformationTypeEnums.NumberInput" class="input">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.fieldName }}
          </view>
          <input type="number" v-model="item.value" :placeholder="`请输入${item.fieldName}`" :maxlength="11" />
        </view>
        <view v-if="item.formTypeCode === InformationTypeEnums.DatePicker" class="input">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.fieldName }}
          </view>
          <uni-datetime-picker class="time-picker" type="date" :clear-icon="false" v-model="item.value" />
        </view>
        <view v-if="item.formTypeCode === InformationTypeEnums.SingleChoice" class="radio">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.fieldName }}
          </view>
          <uv-radio-group v-model="item.value" placement="row" activeColor="#8041e6">
            <uv-radio
              v-for="info in item.formItems"
              :key="info.itemId"
              :label="info.itemValue"
              :name="info.itemId"
              style="margin-right: 20rpx"
            >
            </uv-radio>
          </uv-radio-group>
        </view>
        <view v-if="item.formTypeCode === InformationTypeEnums.MultiChoice" class="radio">
          <view class="label">
            <span class="required">{{ item.required ? ' * ' : '' }}</span>
            {{ item.fieldName }}
          </view>
          <uv-checkbox-group v-model="item.value" placement="row" activeColor="#8041e6">
            <uv-checkbox
              v-for="info in item.formItems"
              :key="info.itemId"
              :label="info.itemValue"
              :name="info.itemId"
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
import { ActivityInformationFormRecordVo } from '@/https/activity/index.d'
import { InformationTypeEnums } from '@/types/enums.d'
import { isEmpty, isNotEmpty } from '@/utils/common'
import { ref, watch } from 'vue'

interface InformationItem extends ActivityInformationFormRecordVo {
  fieldValue?: any
  value?: any
}

const props = defineProps<{
  formValue: ActivityInformationFormRecordVo[]
}>()
// 当前页面表单对象
const form = ref<InformationItem[]>([])

watch(
  () => props.formValue,
  (newVal) => {
    if (newVal) {
      form.value = props.formValue
    }
  },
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
  min-height: 50vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(180deg, #8041e6 0%, #f8f7fa 100%);
  border-radius: 32rpx 32rpx 0rpx 0rpx;
  padding-bottom: 80rpx;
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
