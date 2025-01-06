<template>
  <XForm ref="formRef" :fields="fields" :rules="rules" :defaultValue="defaultValue">
    <template #footer>
      <button type="reset" @click="submit">提交</button>
    </template>
  </XForm>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import XForm from '@/components/xform/index.vue'

const formRef = ref()
const defaultValue = {
  name: '默认值',
}

const rules = ref({
  name: {
    rules: [
      {
        required: true,
        errorMessage: '姓名不能为空',
      },
    ],
  },
  age: {
    rules: [
      {
        required: true,
        errorMessage: '年龄不能为空',
      },
      {
        format: 'number',
        errorMessage: '年龄只能输入数字',
      },
    ],
  },
})

const fields = [
  {
    name: 'name',
    label: '姓名',
    type: 'input',
    required: true,
    rules: [],
  },
  {
    name: 'age',
    label: '年龄',
    type: 'input',
    required: true,
  },
]

const submit = async () => {
  const { state, values } = await formRef.value.validate()
  console.log('submit', state, values)
}
</script>
