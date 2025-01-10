<template>
  <view class="modify-form">
    <uni-forms ref="formRef" :modelValue="validateForm" :rules="rules" label-position="left" label-width="100">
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
          <uni-data-select v-model="validateForm[item.name]" :localdata="range"></uni-data-select>
        </uni-forms-item>
        <uni-forms-item v-else :label="item.label" :name="item.name" class="modify-form-item" :required="item.required">
          <uni-easyinput
            v-model="validateForm[item.name]"
            :placeholder="item.placeholder"
            suffixIcon="right"
            :clearable="false"
            :inputBorder="false"
          />
        </uni-forms-item>
      </template>
    </uni-forms>
    <view class="footer">
      <slot name="footer"></slot>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, reactive, toRaw, watch } from 'vue'
const props = withDefaults(
  defineProps<{
    fields: any[]
    rules?: any
    defaultValue: any
    attributes?: any
    layout?: string
  }>(),
  {
    // horizontal | vertical | inline
    layout: 'vertical',
  },
)

const range = [
  { value: 0, text: '篮球' },
  { value: 1, text: '足球' },
  { value: 2, text: '游泳' },
]

const validateForm = reactive<any>({})
const formRef = ref<any>()

const staticFields = computed(() => {
  return props.fields.map((field) => {
    return {
      ...field,
      visible: field.visible === undefined ? true : field.visible,
    }
  })
})

watch(
  () => props.defaultValue,
  (newQuestion) => {
    Object.assign(validateForm, newQuestion)
  },
  {
    immediate: true,
    deep: true,
  },
)

defineExpose({
  validate: (callback: (valid: boolean, invalidFields?: any) => void) => {
    console.log('formRef', formRef.value)
    // 实现表单验证逻辑
    return formRef.value
      ?.validate()
      .then((values: any) => {
        uni.showToast({
          title: `校验通过`,
        })
        return {
          state: true,
          values: values,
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
