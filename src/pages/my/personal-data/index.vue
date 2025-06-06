<template>
  <view class="info-container">
    <view class="form-wrapper">
      <view class="form-avatar-item">
        <view class="item-title"> 头像 </view>
        <view class="avatar-box">
          <CustomAvatar
            :customerName="userInfo.customerName"
            :avatarUrl="userInfo.avatarUrl"
            @uploaded="avatarUploaded"
          />
        </view>
      </view>
      <view class="form-basic-item">
        <view class="item-title"> 基本信息 </view>
        <view class="item-box">
          <view> 昵称 </view>
          <input class="input-box" type="nickname" v-model="userInfo.customerName" @blur="handleChangeCustomerName" />
        </view>
        <view class="item-box" @click="showGenderPopop">
          <view> 性别 </view>
          <view class="text-box">
            {{ handlerGenderText(userInfo.gender) }}
            <uni-icons type="right" size="15" color="#c0c4cc"></uni-icons>
          </view>
        </view>
        <view class="item-box">
          <view> 手机号码 </view>
          <view class="phone-box">
            <view style="font-size: 28rpx; color: #606266" @click="handleAuthPhoneNumber">{{
              formatPhoneNumber(userInfo.phoneNumber)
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
        <image class="close" @click="closeGenderPopup" :src="localImageUrl('images/close.svg')" mode="widthFix" />
      </view>
      <view class="body-box">
        <view class="item-box bottom-solid" @click="changeGender(true)">
          <view class="label"> 男 </view>
          <image class="selected" v-if="userInfo.gender" :src="localImageUrl('images/selected.svg')" mode="widthFix" />
        </view>
        <view class="item-box" @click="changeGender(false)">
          <view class="label"> 女 </view>
          <image class="selected" v-if="!userInfo.gender" :src="localImageUrl('images/selected.svg')" mode="widthFix" />
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { isEmpty, localImageUrl } from '@/utils/common'
import CustomAvatar from '@/components/CustomAvatarUpload/index.vue'
import { useAccountStore } from '@/stores/index'
import { updateUserInfoAPI } from '@/https/customer'

const { getAccountInfo, accountInfo } = useAccountStore()

interface IAccountInfo {
  /**
   * 客户名称
   */
  customerName: string | undefined
  /**
   * 手机号码
   */
  phoneNumber: string | undefined
  /**
   * 性别 true：男 false：女
   */
  gender: boolean | undefined
  /**
   * 头像
   */
  avatarUrl: string | undefined
  /**
   * 是否达人
   */
  promoter: true | undefined
  /**
   * 开启推荐达人
   */
  enableRecommendExpert: true | undefined
  /**
   * 推荐达人渠道
   */
  recommendExpertChannel: number | undefined
}
const userInfo = reactive<IAccountInfo>({} as IAccountInfo)
onLoad(() => {
  const { customerName, avatarUrl, gender, phoneNumber } = accountInfo
  userInfo.customerName = customerName
  userInfo.avatarUrl = avatarUrl
  userInfo.gender = gender
  userInfo.phoneNumber = phoneNumber
})

/**
 * 头像上传成功
 * @param avatarKey 头像文件Key
 */
const avatarUploaded = async (avatarKey: any) => {
  try {
    uni.showLoading({ title: '上传头像中....' })
    const {
      msg,
      data: { successful, message },
    } = await updateUserInfoAPI({ avatarKey })
    if (!successful) {
      userInfo.avatarUrl = accountInfo.avatarUrl
    } else {
      const { avatarUrl: avatar } = await getAccountInfo()
      userInfo.avatarUrl = avatar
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
  const { customerName } = userInfo
  try {
    uni.showLoading({ title: '上传头像中....' })
    const {
      msg,
      data: { successful, message },
    } = await updateUserInfoAPI({ nickName: customerName })
    if (!successful) {
      userInfo.customerName = accountInfo.customerName
    } else {
      const { customerName: customer } = await getAccountInfo()
      userInfo.customerName = customer
    }
    uni.hideLoading()
    uni.showToast({ title: msg, icon: 'none' })
  } catch (e) {
    uni.hideLoading()
  }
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
  console.log(genderPopupRef)

  genderPopupRef.value?.close()
}

/**
 * 性别改变事件
 * @param gender 性别
 */
const changeGender = async (gender: boolean) => {
  userInfo.gender = gender
  if (isEmpty(gender)) {
    return Promise.resolve()
  }
  const {
    msg,
    data: { successful, message },
  } = await updateUserInfoAPI({ gender })
  if (successful) {
    userInfo.gender = accountInfo.gender
    closeGenderPopup()
  } else {
    const { gender: gender } = await getAccountInfo()
    userInfo.gender = gender
  }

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
 * 处理授权手机号码
 */
const handleAuthPhoneNumber = () => {}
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
