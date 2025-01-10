<template>
  <XForm ref="formRef" :fields="fields" :rules="rules" :defaultValue="defaultValue">
    <template #form-avatarKey>
      <view class="avatar-box">
        <Avatar v-model:imgKey="defaultValue.avatar" />
      </view>
    </template>
    <template #footer>
      <button type="reset" @click="submit">提交</button>
    </template>
  </XForm>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import XForm from '@/components/xform/index.vue'
import Avatar from '@/components/xform/avatar.vue'

const formRef = ref()
const defaultValue = reactive({
  name: '默认值',
  avatar: '',
})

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
    name: 'avatarKey',
  },
  {
    name: 'studentName',
    label: '姓名',
    type: 'input',
    required: true,
    rules: [],
    placeholder: '请输入名称',
  },
  {
    name: 'gender',
    label: '性别',
    type: 'radio',
    required: true,
  },
  {
    name: 'phoneNumber',
    label: '联系电话',
    type: 'input',
    required: true,
  },
  {
    name: 'birthday',
    label: '出生年月',
    type: 'input',
    required: true,
  },
  {
    name: 'height',
    label: '身高',
    type: 'input',
    required: true,
  },
  {
    name: 'age',
    label: '体重',
    type: 'weight',
    required: true,
  },
]

const submit = async () => {
  const { state, values } = await formRef.value.validate()
  console.log('submit', state, values)
}
</script>
