<template>
  <view>
    <button hover-class="button-hover" @click="handleLogin">业务按钮</button>
  </view>
  <CustomAuthorize
    ref="customAuthorizeRef"
    @on-logged="handleOnLogged"
    @on-cancel-login="handleOnCancelLogin"
    @on-login-failed="handleOnLoginFailed"
    @on-authorized="handleOnAuthorized"
    @on-cancel-authorize="handleOnCancelAuthorize"
    @on-authorize-failed="handleOnAuthorizeFailed"
  />
</template>

<script setup lang="ts" name="">
import { ref } from 'vue'
import CustomAuthorize from './CustomAuthorize/index.vue'

const customAuthorizeRef = ref<InstanceType<typeof CustomAuthorize>>()
const handleLogin = async () => {
  const { isLogin, isBindMobile, isPromoter } = await customAuthorizeRef.value?.checkLoginState()
  console.log('isLogin, isBindMobile, isPromoter>>>', isLogin, isBindMobile, isPromoter)
  if (!isLogin) {
    customAuthorizeRef.value?.showLoginPopup(true)
  } else if (!isBindMobile) {
    customAuthorizeRef.value?.showAuthorizePopup()
  }
}

const handleOnLogged = ({ openId, isBindMobile }) => {
  console.log('handleOnLogged>>>', openId, isBindMobile)
}

const handleOnCancelLogin = () => {
  console.log('handleOnCancelLogin>>>用户取消了授权登录')
  customAuthorizeRef.value?.closePopup()
}

const handleOnLoginFailed = ({ errCode, errMsg }) => {
  console.log('handleOnLoginFailed>>>>', errCode, errMsg)
  customAuthorizeRef.value?.closePopup()
}

const handleOnAuthorized = () => {
  console.log('handleOnAuthorized>>>用户授权绑定手机号成功')
  customAuthorizeRef.value?.closePopup()
}

const handleOnCancelAuthorize = () => {
  console.log('handleOnCancelAuthorize>>>用户取消了授权手机号码')
  customAuthorizeRef.value?.closePopup()
}

const handleOnAuthorizeFailed = ({ errCode, errMsg }) => {
  console.log('handleOnAuthorizeFailed>>>>', errCode, errMsg)
}
</script>

<style lang="scss" scoped></style>
