<template>
  <view class="info-container">
    <view class="form-wrapper">
      <view class="form-avatar-item">
        <view class="item-title"> 头像 </view>
        <view class="avatar-box">
          <CustomAvatar :nickName="accountInfo.nickName" :avatarUrl="accountInfo.avatarUrl" />
        </view>
      </view>
      <view class="form-basic-item">
        <view class="item-title"> 基本信息 </view>
        <view class="item-box">
          <view> 昵称 </view>
          <input class="input-box" type="nickname" v-model="accountInfo.nickName" @blur="handleChangeCustomerName" />
        </view>
        <view class="item-box" @click="showGenderPopop">
          <view> 性别 </view>
          <view class="text-box">
            {{ handlerGenderText(accountInfo.gender) }}
            <uni-icons type="right" size="15" color="#c0c4cc"></uni-icons>
          </view>
        </view>
        <view class="item-box">
          <view> 手机号码 </view>
          <view class="phone-box">
            <view style="font-size: 28rpx; color: #606266" @click="handleAuthPhoneNumber">{{
              formatPhoneNumber(accountInfo.phoneNumber)
            }}</view>
          </view>
        </view>
      </view>
    </view>
    <!--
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
    -->
  </view>
  <!--性别选择弹窗组件-->
  <uni-popup ref="genderPopupRef" type="bottom" borderRadius="24rpx 24rpx 0rpx 0rpx" background-color="#FFFFFF">
    <view class="popup-wrapper">
      <view class="header-box">
        <view class="title">选择性别</view>
        <image class="close" src="@/assets/images/close.svg" mode="widthFix" />
      </view>
      <view class="body-box">
        <view class="item-box bottom-solid" @click="changeGender(true)">
          <view class="label"> 男 </view>
          <image class="selected" v-if="accountInfo.gender" src="@/assets/images/selected.svg" mode="widthFix" />
        </view>
        <view class="item-box" @click="changeGender(false)">
          <view class="label"> 女 </view>
          <image class="selected" v-if="!accountInfo.gender" src="@/assets/images/selected.svg" mode="widthFix" />
        </view>
      </view>
    </view>
  </uni-popup>
  <!--授权手机号码组件-->
  <CustomAuth
    ref="customAuthorizeRef"
    @on-authorized="handleOnAuthorized"
    @on-cancel-login="handleOnCancelAuth"
    @on-cancel-authorize="handleOnCancelAuth"
    @on-authorize-failed="handleOnAuthFailed"
  />
</template>

<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { isEmpty, isEquals } from '@/utils/common'
import { updateCustomerInfoAPI } from '@/https/customer/index'
import CustomAvatar from '@/components/CustomAvatar'
import Avatar from '@/components/xform/avatar.vue'
import XForm from '@/components/xform/index.vue'
import { apiCustomerBindMobile } from '@/api/sign'
import { useUserStore, useAccountStore } from '@/stores'
const accountStore = useAccountStore()
interface IAccountInfo {
  /**
   * 客户名称
   */
  nickName: string

  /**
   * 客户头像
   */
  avatarUrl: string

  /**
   * 客户性别
   */
  gender: boolean

  /**
   * 手机号码
   */
  phoneNumber: string
}
const accountInfo = reactive<IAccountInfo>({})
onLoad(() => {
  const { nickName, avatarUrl, gender, phoneNumber } = accountStore.config
  accountInfo.nickName = nickName
  accountInfo.avatarUrl = avatarUrl
  accountInfo.gender = gender
  accountInfo.phoneNumber = phoneNumber
})

/**
 * 处理客户昵称变更
 */
const handleChangeCustomerName = async () => {
  const { config, getAccountConfig } = accountStore
  const { nickName } = accountInfo
  if (isEmpty(nickName)) {
    uni.showToast({ title: '昵称不能为空', icon: 'none' })
    accountInfo.nickName = config.nickName
    return Promise.resolve()
  }
  if (isEquals(config.nickName, nickName)) {
    return Promise.resolve()
  }
  const {
    data: { state },
    msg,
  } = await updateCustomerInfoAPI({ nickName })
  if (!state) {
    accountInfo.nickName = config.nickName
  }
  getAccountConfig()
  uni.showToast({ title: msg, icon: 'none' })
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

/**
 * 性别选择弹窗对象
 */
const genderPopupRef = ref(null)

/**
 * 显示性别选择弹窗
 */
const showGenderPopop = () => {
  genderPopupRef.value?.open()
}

/**
 * 关闭性别选择弹窗
 */
const closeGenderPopup = async () => {
  genderPopupRef.value?.close()
}

/**
 * 性别改变事件
 * @param gender 性别
 */
const changeGender = async (gender: boolean) => {
  accountInfo.gender = gender
  const { config, getAccountConfig } = accountStore
  if (isEmpty(gender)) {
    uni.showToast({ title: '请选择性别', icon: 'none' })
    accountInfo.gender = config.gender
    return Promise.resolve()
  }
  if (isEquals(config.gender, gender)) {
    return Promise.resolve()
  }
  const {
    data: { state },
    msg,
  } = await updateCustomerInfoAPI({ gender })
  if (!state) {
    accountInfo.gender = config.gender
  }
  closeGenderPopup()
  getAccountConfig()
  uni.showToast({ title: msg, icon: 'none' })
}

/**
 * 手机号码格式化
 * @param phoneNumber 手机号码
 */
const formatPhoneNumber = (phoneNumber: string): string => {
  if (isEmpty(phoneNumber)) {
    return '点击获取手机号'
  } else {
    return phoneNumber.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  }
}

/**
 * 自定义授权组件
 */
const customAuthorizeRef = ref<InstanceType<typeof CustomAuth>>()

/**
 * 处理授权手机号码
 */
const handleAuthPhoneNumber = () => {
  const { phoneNumber } = accountInfo
  if (isEmpty(phoneNumber)) {
    customAuthorizeRef.value?.showAuthorizePopup()
  }
}

/**
 * 处理授权手机号成功回调
 */
const handleOnAuthorized = async () => {
  customAuthorizeRef.value?.closePopup()
  const { getAccountConfig } = accountStore
  const { nickName, gender, phoneNumber } = await getAccountConfig()
  accountInfo.nickName = nickName
  accountInfo.gender = gender
  accountInfo.phoneNumber = phoneNumber
}

/**
 * 处理取消事件
 */
const handleOnCancelAuth = () => {
  customAuthorizeRef.value?.closePopup()
  // TODO 弹窗提示处理取消授权
}

/**
 * 处理授权失败
 */
const handleOnAuthFailed = () => {
  customAuthorizeRef.value?.closePopup()
  // TODO 弹窗提示处理授权失败
}

const userStore = useUserStore()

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
</script>

<style scoped lang="scss">
.info-container {
  padding: 10 * 2rpx;

  .form-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    height: 350 * 2rpx;
    border-radius: 8 * 2rpx;
    background-color: #ffffff;
  }

  .form-wrapper .form-avatar-item {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    height: 102 * 2rpx;
    margin: 50rpx 30rpx;
    border-bottom: 2rpx solid #f8f7fa;

    .item-title {
      font-size: 14 * 2rpx;
      font-weight: 500 * 2rpx;
      color: #13111a;
    }

    .avatar-box {
      width: 56 * 2rpx;
      height: 56 * 2rpx;
      margin: 0;
      padding: 0;
      margin-top: 10 * 2rpx;
      margin-bottom: 20 * 2rpx;
    }
  }
  .form-wrapper .form-basic-item {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 164 * 2rpx;
    margin: 15 * 2rpx;

    .item-title {
      font-size: 14 * 2rpx;
      font-weight: 500 * 2rpx;
      color: #13111a;
    }
    .item-box {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 48 * 2rpx;
      border-bottom: 1px solid #f8f7fa;
      font-size: 14 * 2rpx;
      font-weight: 400 * 2rpx;
      color: #4d4b53;
    }

    .input-box {
      display: flex;
      text-align: right;
      color: #4d4b53;
    }
    .text-box {
      display: flex;
      justify-content: flex-end;
      align-items: center;
    }
    .phone-box {
      display: flex;
      justify-content: flex-end;
      align-items: center;
    }
  }
}

.popup-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 192 * 2rpx;
  padding: 12 * 2rpx;
  .header-box {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    .title {
      width: 100%;
      margin-left: 18 * 2rpx;
      font-size: 18 * 2rpx;
      font-weight: 400 * 2rpx;
      color: #0d0919;
      text-align: center;
    }
    .close {
      width: 18 * 2rpx;
    }
  }

  .body-box {
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .item-box {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      height: 62 * 2rpx;
      align-items: center;
      .label {
        font-size: 14 * 2rpx;
        font-weight: 400 * 2rpx;
      }
      .selected {
        width: 18 * 2rpx;
        color: #8041e6;
      }
    }
    .bottom-solid {
      border-bottom: 2rpx solid #f8f7fa;
    }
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
