<template>
  <view style="padding: 20rpx">
    <XForm ref="formRef" :fields="fields" :rules="rules" :defaultValue="defaultValue">
      <template #form-avatarKey>
        <view class="avatar-box">
          <Avatar
            :imgurl="defaultValue.avatarUrl"
            v-model:imgKey="defaultValue.avatarKey"
            :nick="defaultValue.avatarUrl ? '' : defaultValue.nickName[0]"
          />
        </view>
      </template>
      <template #form-nickName>
        <view class="nickname-box">
          <view class="label"> 昵称 </view>
          <div class="nickname-box-right">
            <input class="nickname-input" type="nickname" v-model="defaultValue.nickName" />
            <uni-icons type="right" size="22" color="#c0c4cc"></uni-icons>
          </div>
        </view>
      </template>
      <template #form-phoneNumber>
        <view class="phone-box">
          <view style="color: #606266"> 手机号 </view>
          <getPhone>
            <view class="phone-box-right">
              <view style="font-size: 28rpx; color: #606266">{{ formatPhoneNumber(defaultValue.phoneNumber) }}</view>
              <uni-icons type="right" size="22" color="#c0c4cc"></uni-icons>
            </view>
          </getPhone>
        </view>
      </template>
    </XForm>
    <view class="btn-box">
      <button class="btn-color btn" type="reset" @click="submit">保存资料</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { getUserInfoAPI, updateCustomerInfoAPI } from '@/api/user'
import { onLoad } from '@dcloudio/uni-app'
import Avatar from '@/components/xform/avatar.vue'
import XForm from '@/components/xform/index.vue'
const formRef = ref()
const defaultValue = reactive({
  gender: true,
  avatarKey: '',
  avatarUrl: '',
  nickName: '',
  phoneNumber: '',
})
// 添加手机号格式化函数
const formatPhoneNumber = (phone: string) => {
  if (!phone) return ''
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}
const submit = async () => {
  if (!defaultValue.nickName?.trim()) {
    uni.showToast({
      title: '请输入昵称',
      icon: 'none',
    })
    return
  }
  // if (!defaultValue.phoneNumber) {
  //   uni.showToast({
  //     title: '请输入手机号',
  //     icon: 'none'
  //   })
  //   return
  // }

  const { values } = await formRef.value.validate()
  let res: any = {}
  res = await updateCustomerInfoAPI(values)
  const { code, msg } = res
  if (code === 2000) {
    uni.navigateBack()
    return
  }
  uni.showToast({
    title: msg,
    icon: 'none',
  })
}
const fields = [
  {
    name: 'avatarKey',
  },
  {
    name: 'nickName',
    label: '昵称',
    type: 'input',
    required: true,
    rules: [],
    placeholder: '请输入名称',
    maxLength: 10,
  },
  {
    name: 'gender',
    label: '性别',
    type: 'radio',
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
]
const rules = ref({
  nickName: {
    rules: [
      {
        required: true,
        errorMessage: '姓名不能为空',
      },
    ],
  },
  gender: {
    rules: [
      {
        required: true,
        errorMessage: '性别不能为空',
      },
    ],
  },
  // phoneNumber: {
  //   rules: [
  //     {
  //       format: 'number',
  //       errorMessage: '手机号码只能输入数字',
  //     },
  //   ],
  // },
})

onLoad(() => {
  getUserInfoAPI().then((res) => {
    console.log(res, '个人资料')
    defaultValue.avatarUrl = res.data.avatarUrl
    defaultValue.avatarKey = res.data.avatarKey
    defaultValue.nickName = res.data.customerName
    defaultValue.gender = res.data.gender
    defaultValue.phoneNumber = res.data.phoneNumber
    // userInfo.value = res.data
  })
})
</script>

<style lang="scss">
.btn {
  width: 600rpx;
  height: 72rpx;
  line-height: 72rpx;
  font-family: 12px;
  border-radius: 18px;
  position: fixed;
  bottom: 72rpx;
}

.nickname-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f6f3ff;
  min-height: 120rpx;
  font-size: 28rpx;
  color: #606266;

  .label {
    width: fit-content;
  }

  .nickname-box-right {
    display: flex;
    align-items: center;
  }

  .nickname-input {
    flex: 1;
    text-align: right;
    font-size: 28rpx;
    line-height: 1;
  }
}

.phone-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f6f3ff;
  min-height: 120rpx;
  font-size: 28rpx;
  color: #606266;
}

.phone-box-right {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #606266;
}

.btn-box {
  width: 600rpx;
  margin: 0 auto;
}

.modify-form {
  border-radius: 24rpx;
  // background: #fff;
  // padding: 20rpx;
}

.phone-box {
  border-bottom: 1px solid transparent;
}
</style>
