<template>
  <view class="modify-form">
    <uni-forms
      ref="formRef"
      :modelValue="validateForm"
      :rules="rules"
      label-position="left"
      label-width="100"
      err-show-type="toast"
    >
      <template v-for="item in staticFields" :key="item.name">
        <template v-if="$slots[`form-${item.name}`]">
          <slot :name="`form-${item.name}`" :value="validateForm[item.name]"></slot>
        </template>
        <uni-forms-item
          v-else-if="item.type === 'radio'"
          :label="item.label"
          :name="item.name"
          class="modify-form-item"
          :required="item.required"
        >
          <view class="flex justify-end" style="height: 70rpx; line-height: 70rpx; gap: 20rpx">
            <picker
              @change="(e) => bindPickerChange(e, item)"
              :value="item.options.findIndex((option) => option.value === validateForm[item.name])"
              :range="item.options.map((item) => item.text)"
            >
              {{
                item.options[item.options.findIndex((option) => option.value === validateForm[item.name])]?.text ||
                item?.placeholder ||
                '请选择'
              }}
            </picker>
            <uni-icons type="right" size="22" color="#c0c4cc"></uni-icons>
          </view>
        </uni-forms-item>
        <uni-forms-item
          v-else-if="item.type === 'date'"
          :label="item.label"
          :name="item.name"
          class="modify-form-item"
          :required="item.required"
        >
          <view class="flex justify-end" style="height: 70rpx; line-height: 70rpx; gap: 20rpx">
            <picker
              :value="validateForm[item.name]"
              @change="(e) => bindPickerDateChange(e, item)"
              mode="date"
              :end="item.end"
            >
              {{ validateForm[item.name] || item?.placeholder || '请选择' }}
            </picker>
            <uni-icons type="right" size="22" color="#c0c4cc"></uni-icons>
          </view>
        </uni-forms-item>
        <uni-forms-item v-else :label="item.label" :name="item.name" class="modify-form-item" :required="item.required">
          <uni-easyinput
            :type="inputType"
            v-model="validateForm[item.name]"
            :placeholder="item.placeholder"
            :maxlength="item.maxLength"
            suffixIcon="right"
            :clearable="false"
            :inputBorder="false"
          />
        </uni-forms-item>
      </template>
    </uni-forms>
    <view class="footer" v-if="$slots.footer">
      <slot name="footer"></slot>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed, toRaw, watch } from 'vue'
const props = withDefaults(
  defineProps<{
    fields: any[]
    rules?: any
    defaultValue: any
    attributes?: any
    layout?: string
    inputType?: {
      type: any
      default: 'text'
    }
  }>(),
  {
    // horizontal | vertical | inline
    layout: 'vertical',
  },
)

const validateForm = reactive<any>({})
const formRef = ref<any>()
const radioSet = reactive({})

const staticFields = computed(() => {
  return props.fields.map((field) => {
    return {
      ...field,
      visible: field.visible === undefined ? true : field.visible,
    }
  })
})

const bindPickerChange = (e, item) => {
  validateForm[item.name] = item.options[e.detail.value]?.value
}

const bindPickerDateChange = (e, item) => {
  validateForm[item.name] = e.target.value
}

watch(
  () => props.defaultValue,
  (newQuestion) => {
    console.log('wath-form', newQuestion)
    Object.assign(validateForm, newQuestion)
  },
  {
    immediate: true,
    deep: true,
  },
)

defineExpose({
  validate: (callback: (valid: boolean, invalidFields?: any) => void) => {
    // 实现表单验证逻辑
    return formRef.value
      ?.validate()
      .then((values: any) => {
        return {
          state: true,
          values: {
            ...validateForm,
            ...values,
          },
        }
      })
      .catch((err) => {
        return {
          state: false,
        }
      })
  },
  resetFields: () => {
    // 实现重置表单逻辑
    formRef.value?.resetFields()
  },
  getFormValue: () => {
    // 实现获取表单值的逻辑
    const formValue = toRaw(validateForm)
    return toRaw(formValue)
  },
})
</script>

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

<style lang="scss" scoped>
.modify-form {
  padding: 8px 16px;
  background: white;
}

::v-deep .uni-forms-item {
  min-height: 120rpx;
  margin: 0;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #f6f3ff;
}

::v-deep .uni-easyinput {
  text-align: right;
  font-size: 12px;
}

::v-deep .uni-easyinput__content {
  background-color: transparent !important;
  border-color: transparent !important;
}
</style>
