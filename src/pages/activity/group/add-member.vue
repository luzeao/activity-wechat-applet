<template>
  <view style="padding: 20rpx">
    <XForm ref="formRef" :fields="fields" :rules="rules" :defaultValue="defaultValue">
      <template #form-avatarKey>
        <view class="avatar-box">
          <Avatar v-model:imgKey="defaultValue.avatarKey" />
        </view>
      </template>
    </XForm>

    <button class="btn-color btn" type="reset" @click="submit">保存成员</button>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import XForm from '@/components/xform/index.vue'
import Avatar from '@/components/xform/avatar.vue'

import { addCustomerStudent, editCustomerStudent, getCustomerStudents } from '@/api/customer'

const studentId = ref('')

const formRef = ref()
const defaultValue = reactive({
  gender: true,
  avatarKey: '',
})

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
    mode: 'selector',
    placeholder: '请选择性别',
    options: [
      { value: true, text: '男' },
      { value: false, text: '女' },
    ],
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
    type: 'date',
    mode: 'date',
  },
  {
    name: 'height',
    label: '身高',
    type: 'input',
  },
  {
    name: 'weight',
    label: '体重',
    type: 'input',
  },
]

onLoad((option: any) => {
  const { id } = option
  studentId.value = id

  if (id) {
    // const data = await getCustomerStudents(id)
  }
})

const submit = async () => {
  const { values } = await formRef.value.validate()
  // console.log('submit', state, values, '====', defaultValue)

  let res: any = {}

  if (studentId.value) {
    res = await editCustomerStudent({
      studentId: studentId.value,
      ...values,
    })
  } else {
    res = await addCustomerStudent(values)
  }

  const { code, msg } = res
  if (code === 2000) {
    uni.navigateBack()
    return
  }
  uni.showToast({
    title: msg,
  })
}
</script>

<style lang="scss" scoped>
.btn {
  margin: 38rpx 38rpx 0;
  height: 72rpx;
  line-height: 72rpx;
  font-family: 12px;
  border-radius: 18px;
}
</style>
