<template>
  <view class="infoContainer">
    <XForm ref="formRef" :fields="fields" :defaultValue="defaultValue">
      <template #form-avatarKey>
        <view class="section">
          <view class="sectionTitle"> 头像 </view>
          <view class="avatar-box">
            <Avatar :imgurl="newValue.avatarUrl" v-model:imgKey="newValue.avatarKey" :nick="newValue.nickName[0]" />
          </view>
        </view>
      </template>
      <template #form-nickName>
        <view class="section">
          <view class="sectionTitle"> 基本信息 </view>
          <view class="nickname-box">
            <view class="label"> 昵称 </view>
            <div class="nickname-box-right">
              <input class="nickname-input" type="nickname" v-model="newValue.nickName" @blur="changeNickName" />
            </div>
          </view>
        </view>
      </template>
      <template #form-gender>
        <view class="gender-box" @click="genderPopup = true">
          <view class="label"> 性别 </view>
          <view class="text">
            {{ handlerGenderText(newValue.gender) }}
            <uni-icons type="right" size="15" color="#c0c4cc"></uni-icons>
          </view>
        </view>
      </template>
      <template #form-phoneNumber>
        <view class="phone-box">
          <view style="color: #606266; flex-shrink: 0"> 手机号 </view>

          <button
            open-type="getPhoneNumber"
            @getphonenumber="getPhoneNumber"
            class="phoneBtn"
            v-if="!newValue.phoneNumber"
          >
            <view class="phone-box-right">
              <view style="font-size: 28rpx; color: #606266">{{ formatPhoneNumber(defaultValue.phoneNumber) }}</view>
            </view>
          </button>
          <view class="phone-box-right" v-else>
            {{ formatPhoneNumber(newValue.phoneNumber) }}
          </view>
        </view>
      </template>
    </XForm>

    <view class="mask" v-if="genderPopup" @click="genderPopup = false"></view>
    <view :class="['genderPopup', { active: genderPopup }]" v-if="genderOptions.length">
      <view class="title"> 选择性别 </view>
      <view class="close" @click="genderPopup = false">
        <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
      </view>
      <view class="list">
        <view
          :class="['item', { active: item.value === newValue.gender }]"
          v-for="(item, index) in genderOptions"
          :key="index"
          @click="changeGemder(item.value)"
        >
          <view class="label">
            {{ item.text }}
          </view>
          <view class="selected">
            <image class="img" src="@/assets/images/selected.svg" mode="widthFix" />
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { getUserInfoAPI, updateCustomerInfoAPI } from '@/api/user'
import { onLoad } from '@dcloudio/uni-app'
import Avatar from '@/components/xform/avatar.vue'
import XForm from '@/components/xform/index.vue'
import { apiCustomerBindMobile } from '@/api/sign'
import { useUserStore } from '@/stores/modules/user'
const userStore = useUserStore()
const genderPopup = ref(false)

const formRef = ref()
const defaultValue = reactive({
  gender: null,
  avatarKey: '',
  avatarUrl: '',
  nickName: '',
  phoneNumber: '',
})

const newValue = ref({
  gender: null,
  avatarKey: '',
  avatarUrl: '',
  nickName: '',
  phoneNumber: '',
})
const genderOptions = [
  {
    text: '男',
    value: true,
  },
  {
    text: '女',
    value: false,
  },
]

const getPhoneNumber = async (event: any) => {
  const { code } = event.detail

  if (!code) return
  uni.checkSession({
    success: async (res) => {
      const result = await apiCustomerBindMobile({
        code: code,
        openId: userStore.userInfo.openId,
      }) //获取手机号
      if (result.code === 2000) {
        uni.showToast({
          title: '绑定成功',
          icon: 'none',
        })
        userStore.setUserInfo({ ...userStore.userInfo, bindMobile: true })
        getuserInfo()
      }
    },
    fail: () => {
      uni.showToast({
        title: '获取失败',
        icon: 'none',
      })
    },
  })
}

/**
 * 处理性别文本
 * @param gender 性别值
 * @returns 性别文本
 */

const handlerGenderText = (gender: boolean | null): string => {
  if (gender !== null) {
    return gender ? '男' : '女'
  }
  return '请选择'
}

// 添加手机号格式化函数
const formatPhoneNumber = (phone: string): string => {
  if (!phone) {
    return '点击获取手机号'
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

const changeGemder = async (val: boolean) => {
  newValue.value.gender = val
  const res: any = await updateCustomerInfoAPI({
    gender: newValue.value.gender,
  })
  if (res.code !== 2000) {
    newValue.value.gender = defaultValue.gender
  }
  uni.showToast({
    title: res.msg,
    icon: 'none',
    duration: 1500,
  })

  genderPopup.value = false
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

const getuserInfo = () => {
  getUserInfoAPI().then((res: any) => {
    console.log(res, '个人资料')
    defaultValue.avatarUrl = res.data.avatarUrl
    defaultValue.avatarKey = res.data.avatarKey
    defaultValue.nickName = res.data.customerName
    defaultValue.gender = res.data.gender
    defaultValue.phoneNumber = res.data.phoneNumber
    // userInfo.value = res.data
    newValue.value = { ...defaultValue }
    console.log(newValue.value, 'newValue')
    console.log(defaultValue, 'defaultValue')
  })
}

onLoad(() => {
  getuserInfo()
})
</script>

<style lang="scss">
.infoContainer {
  padding: 20rpx;

  :deep(.modify-form) {
    padding: 50rpx 30rpx 60rpx !important;
    border-radius: 16rpx;
  }
}

.section {
  display: flex;
  gap: 8rpx;
  flex-direction: column;

  .sectionTitle {
    font-size: 28rpx;
    color: #13111a;
  }
}

.mask {
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
  background-color: rgba(0, 0, 0, 0.5);
}

.genderPopup {
  background-color: #fff;
  border-radius: 24rpx 24rpx 0 0;
  padding: 44rpx 20rpx 0;
  padding-bottom: calc(44rpx + env(safe-area-inset-bottom));
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  transform: translateY(100%);
  transition: all 0.3s;
  z-index: 2;

  &.active {
    transform: translateY(0);
  }

  .title {
    font-size: 36rpx;
    color: #0d0919;
    text-align: center;
  }

  .close {
    top: 54rpx;
    right: 30rpx;
    width: 30rpx;
    position: absolute;

    .img {
      width: 100%;
    }
  }

  .list {
    display: flex;
    padding: 32rpx 0;
    flex-direction: column;

    .item {
      padding: 40rpx 0 24rpx;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .label {
        font-size: 28rpx;
        color: #4d4b53;
      }

      .selected {
        width: 36rpx;
        opacity: 0;
        transition: all 0.3s;

        .img {
          width: 100%;
        }
      }

      &.active {
        .selected {
          opacity: 1;
        }
      }

      &:not(:last-child) {
        border-bottom: 2rpx solid #f8f7fa;
      }
    }
  }
}

.avatar-box {
  padding: 12rpx 0 40rpx;
  border-bottom: 1px solid #f8f7fa;
  margin-bottom: 60rpx;

  .avatar-view {
    width: 112rpx !important;
    height: 112rpx !important;
    margin: 0;

    .avatar-bg {
      width: 40rpx !important;
      height: 40rpx !important;
      right: -16rpx !important;
      bottom: -4rpx !important;
      border-radius: 50%;
    }
  }

  :deep(.avatar-btn) {
    border-radius: 4rpx !important;
  }
}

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
  border-bottom: 1px solid #f8f7fa;
  font-size: 28rpx;
  color: #4d4b53;
  padding: 40rpx 0 24rpx;

  .label {
    width: fit-content;
  }

  .nickname-box-right {
    flex: 1;
    display: flex;
    align-items: center;
  }

  .nickname-input {
    flex: 1;
    text-align: right;
    font-size: 28rpx;
    line-height: 1;
    color: #4d4b53;
  }
}

.gender-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f8f7fa;
  color: #4d4b53;
  font-size: 28rpx;
  padding: 40rpx 0 24rpx;

  .label {
    width: fit-content;
  }

  .text {
    color: #4d4b53;
    font-size: 28rpx;
    display: flex;
    align-items: center;
    gap: 12rpx;
  }
}

.phone-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f8f7fa;
  font-size: 28rpx;
  color: #4d4b53;
  padding: 40rpx 0 24rpx;
}
.phoneBtn {
  padding: 0;
  background-color: transparent;
  border: none;

  &::after {
    border: 0;
  }

  flex: 1;
}
.phone-box-right {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  color: #4d4b53;
}

.btn-box {
  width: 600rpx;
  margin: 0 auto;
}

.modify-form {
  border-radius: 24rpx;
}
</style>
