<template>
  <view class="info-container">
    <view class="form-wrapper">
      <view class="form-avatar-item">
        <view class="item-title"> 头像 </view>
        <view class="avatar-box">
          <CustomAvatar
            :nickName="accountInfo.nickName"
            :avatarUrl="accountInfo.avatarUrl"
            @uploaded="avatarUploaded"
          />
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
  </view>
  <!--性别选择弹窗组件-->
  <uni-popup ref="genderPopupRef" type="bottom" borderRadius="24rpx 24rpx 0rpx 0rpx" background-color="#FFFFFF">
    <view class="popup-wrapper">
      <view class="header-box">
        <view class="title">选择性别</view>
        <image
          class="close"
          src="https://oss.qieziyk.com/project/customer-wechat-applet/images/close.svg"
          mode="widthFix"
        />
      </view>
      <view class="body-box">
        <view class="item-box bottom-solid" @click="changeGender(true)">
          <view class="label"> 男 </view>
          <image
            class="selected"
            v-if="accountInfo.gender"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/selected.svg"
            mode="widthFix"
          />
        </view>
        <view class="item-box" @click="changeGender(false)">
          <view class="label"> 女 </view>
          <image
            class="selected"
            v-if="!accountInfo.gender"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/selected.svg"
            mode="widthFix"
          />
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
import { ref, reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { isEmpty, isEquals } from '@/utils/common'
import { useAccountStore } from '@/stores'
import { updateCustomerInfoAPI } from '@/https/customer/index'
import CustomAvatar from '@/components/CustomAvatarUpload/index.vue'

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
 * 头像上传成功
 * @param avatarKey 头像文件Key
 */
const avatarUploaded = async (avatarKey) => {
  try {
    uni.showLoading({ title: '上传头像中....' })
    const {
      data: { state },
      msg,
    } = await updateCustomerInfoAPI({ avatarKey })
    if (!state) {
      accountInfo.avatarUrl = accountStore.config.avatarUrl
    } else {
      const { avatarUrl: avatar } = await accountStore.getAccountConfig()
      accountInfo.avatarUrl = avatar
    }
    uni.hideLoading()
    uni.showToast({ title: msg, icon: 'none' })
  } catch (e) {
    uni.hideLoading()
  }
}

/**
 * 处理客户昵称变更
 */
const handleChangeCustomerName = async () => {
  const { config } = accountStore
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
  accountStore.getAccountConfig()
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
  const { config } = accountStore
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
  accountStore.getAccountConfig()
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
</style>
