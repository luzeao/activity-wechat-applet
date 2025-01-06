<template>
  <view class="modify-form">
    <uni-forms ref="formRef" :modelValue="validateForm" :rules="rules" label-position="left">
      <template v-for="item in staticFields" :key="item.name">
        <uni-forms-item :label="item.label" :name="item.name" class="modify-form-item" :required="item.required">
          <template v-if="$slots[`form-${item.name}`]">
            <slot :name="`form-${item.name}`" :value="validateForm[item.name]"></slot>
          </template>
          <uni-easyinput v-else v-model="validateForm[item.name]" :placeholder="item.placeholder" />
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

<style lang="scss" scoped>
.modify-form {
  padding: 8px 16px;
}
</style>
