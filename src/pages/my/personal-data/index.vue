<template>
  <view style="padding: 20rpx">
    <XForm ref="formRef" :fields="fields" :defaultValue="defaultValue">
      <template #form-avatarKey>
        <view class="avatar-box">
          <Avatar :imgurl="newValue.avatarUrl" v-model:imgKey="newValue.avatarKey" :nick="newValue.nickName[0]" />
        </view>
      </template>
      <template #form-nickName>
        <view class="nickname-box">
          <view class="label"> 昵称 </view>
          <div class="nickname-box-right">
            <input class="nickname-input" type="nickname" v-model="newValue.nickName" @blur="changeNickName" />
            <uni-icons type="right" size="22" color="#c0c4cc"></uni-icons>
          </div>
        </view>
      </template>
      <template #form-gender>
        <view class="gender-box">
          <view class="label"> 性别 </view>
          <view class="flex justify-end" style="height: 70rpx; line-height: 70rpx; gap: 20rpx">
            <picker
              @change="changeGemder"
              :value="newValue.genderOptions.findIndex((option) => option.value === newValue.gender)"
              :range="fields[2].options?.map((item: any) => item.text)"
            >
              {{
                fields[2].options[newValue.genderOptions.findIndex((option) => option.value === newValue.gender)]
                  .text || '请选择'
              }}
            </picker>
            <uni-icons type="right" size="22" color="#c0c4cc"></uni-icons>
          </view>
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
    <!-- <view class="btn-box">
      <button class="btn-color btn" type="reset" @click="submit">保存资料</button>
    </view> -->
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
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
  genderOptions: [
    {
      text: '男',
      value: true,
    },
    {
      text: '女',
      value: false,
    },
  ],
})

const newValue = ref({
  gender: true,
  avatarKey: '',
  avatarUrl: '',
  nickName: '',
  phoneNumber: '',
  genderOptions: [
    {
      text: '男',
      value: true,
    },
    {
      text: '女',
      value: false,
    },
  ],
})
// 添加手机号格式化函数
const formatPhoneNumber = (phone: string): string => {
  if (!phone) {
    return ''
  } else {
    return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  }
}
// const submit = async () => {
//   const { values } = await formRef.value.validate()

//   console.log(values, 'values');
//   return
//   let res: any = {}
//   res = await updateCustomerInfoAPI(values)
//   const { code, msg } = res
//   if (code === 2000) {
//     uni.navigateBack()
//     return
//   }
//   uni.showToast({
//     title: msg,
//     icon: 'none',
//   })
// }
const fields: any = [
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

const changeGemder = async (val: any) => {
  newValue.value.gender = JSON.parse(val.detail.value) === 0
  const res: any = await updateCustomerInfoAPI({
    gender: newValue.value.gender,
  })
  if (res.code !== 2000) {
    newValue.value.gender = defaultValue.gender
  }
  uni.showToast({
    title: res.msg,
    icon: 'none',
  })
}
const changeNickName = async () => {
  if (!newValue.value.nickName) {
    uni.showToast({
      title: '昵称不能为空',
      icon: 'none',
    })
    newValue.value.nickName = defaultValue.nickName
    return
  }
  const res: any = await updateCustomerInfoAPI({
    nickName: newValue.value.nickName,
  })
  if (res.code !== 2000) {
    newValue.value.nickName = defaultValue.nickName
  }
  uni.showToast({
    title: res.msg,
    icon: 'none',
  })
}

watch(
  () => newValue.value.avatarKey,
  async (avatarKey) => {
    console.log(avatarKey, 'avatarKey')

    if (avatarKey) {
      const res: any = await updateCustomerInfoAPI({ avatarKey })
      if (res.code !== 2000) {
        newValue.value.avatarKey = defaultValue.avatarKey
      }
      uni.showToast({
        title: res.msg,
        icon: 'none',
      })
    }
  },
)

onLoad(() => {
  getUserInfoAPI().then((res: any) => {
    console.log(res, '个人资料')
    defaultValue.avatarUrl = res.data.avatarUrl
    defaultValue.avatarKey = res.data.avatarKey
    defaultValue.nickName = res.data.customerName
    defaultValue.gender = res.data.gender
    defaultValue.phoneNumber = res.data.phoneNumber
    // userInfo.value = res.data
    newValue.value = { ...defaultValue }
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

.gender-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f6f3ff;
  min-height: 120rpx;

  .label {
    width: fit-content;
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
