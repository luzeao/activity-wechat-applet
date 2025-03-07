<template>
  <div class="authorize-container" v-if="isRefresh">
    <div class="popup-container">
      <h3 class="title">{{ viewData.title }}</h3>
      <div class="content">{{ viewData.content }}</div>
      <div class="button-box">
        <div class="tips">
          <span>
            点击<span class="mark-flag">{{ viewData.btnText }}</span> 即表示您已阅读并同意<span class="mark-flag"
              >《用户协议》</span
            >及<span class="mark-flag">《隐私协议》</span>
          </span>
        </div>
        <button class="signin-btn" v-if="viewData.isSignIn" @click="handleWxLogin">{{ viewData.btnText }}</button>
        <button class="signin-btn" v-else open-type="getPhoneNumber" @getphonenumber="handleGetPhoneNumber">
          {{ viewData.btnText }}
        </button>
        <span class="cancel-tips" @click="handleCancel">{{ viewData.cancelTipsText }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" name="CustomAuthorize">
import { ref, reactive, watch } from 'vue'
import { PageViewData } from './index.d'
import { useAccountStore } from '@/stores'
import { isEmpty, isNotEmpty } from '@/utils/common'
import { checkOnlineAPI, wechatAppletSignInAPI, wechatAppletBindMobileAPI } from '@/https/customer/index'

const isLoadAccountConfig = ref<boolean>(false)
const isRefresh = ref<boolean>(false)
const isVerifyAuthorize = ref<boolean>(false)
const { config, setToken, setOpenId, getAccountConfig } = useAccountStore()
const emits = defineEmits<{
  (e: 'onLogged', value: { openId: string; isBindMobile: boolean }): void
  (e: 'onCancelLogin'): void
  (e: 'onLoginFailed', value: { errCode: number; errMsg: string }): void
  (e: 'onAuthorized'): void
  (e: 'onCancelAuthorize'): void
  (e: 'onAuthorizeFailed', value: { errCode: number; errMsg: string }): void
  (e: 'onClosed'): void
}>()

/**
 * 页面显示数据
 */
const viewData = reactive<PageViewData>({})

/**
 * 切换页面显示数据
 * @param isSignIn 是否登录
 */
const switchViewData = (isSignIn: boolean) => {
  viewData.title = isSignIn ? '微信授权登录' : '手机号授权'
  viewData.content = isSignIn
    ? '欢迎使用茄子有课，为保障您账户安全并为您提供个性化服务我们需要获取您的微信授权登录信息'
    : '为保障您账户安全并为您提供更优质的服务，我们需要获取您的手机号码完成身份验证'
  viewData.btnText = isSignIn ? '授权登录' : '立即授权'
  viewData.cancelTipsText = isSignIn ? '暂不登录' : '下次再说'
  viewData.isSignIn = isSignIn
}

/**
 * 检查登录状态
 */
const checkLoginState = async (): { isLogin: boolean; isBindMobile: boolean; isPromoter: boolean } => {
  if (isEmpty(config.token)) {
    return { isLogin: false, isBindMobile: false, isPromoter: false }
  }
  const { online } = await checkOnlineAPI()
  if (!online) {
    return { isLogin: false, isBindMobile: false, isPromoter: false }
  }
  const { phoneNumber, promoter } = await getAccountConfig()
  return { isLogin: true, isBindMobile: isNotEmpty(phoneNumber), isPromoter: promoter }
}

/**
 * 显示授权登录弹窗
 * @param verifyAuthorize 是否验证手机号码授权
 */
const showLoginPopup = (verifyAuthorize: boolean = false) => {
  switchViewData(true)
  isVerifyAuthorize.value = verifyAuthorize
  isRefresh.value = true
}

/**
 * 显示授权手机号弹窗
 */
const showAuthorizePopup = () => {
  switchViewData(false)
  isRefresh.value = true
}

/**
 * 关闭授权弹窗
 */
const closePopup = () => {
  isRefresh.value = false
  emits('onClosed')
  switchViewData(true)
}
watch(isRefresh, (val) => {
  if (!val) {
    emits('onClosed')
  }
})
/**
 * 处理微信授权登录
 */
const handleWxLogin = () => {
  wx.login({
    async success({ code }) {
      if (code) {
        const { openId, bindMobile, token } = await wechatAppletSignInAPI(code)
        // 保存Token令牌和openId
        setOpenId(openId)
        setToken(token)
        setTimeout(() => {
          getAccountConfig()
        }, 300)
        isLoadAccountConfig.value = true
        emits('onLogged', { openId, isBindMobile: bindMobile })
        // 是否进行绑定手机号码操作
        if (!bindMobile && isVerifyAuthorize.value) {
          switchViewData(false)
        }
      } else {
        emits('onLoginFailed', { errCode: -1, errMsg: 'wx.login获取code失败!' })
      }
    },
    fail({ errMsg, errno }) {
      emits('onLoginFailed', { errCode: errno, errMsg })
    },
  })
}

/**
 * 处理微信手机号授权
 */
const handleGetPhoneNumber = async (e) => {
  const {
    detail: { code, errMsg, errno },
  } = e
  if (code) {
    const {
      data: { state },
      msg,
    } = await wechatAppletBindMobileAPI({ code, openId: config.openId })
    if (state) {
      if (!isLoadAccountConfig.value) {
        getAccountConfig()
      }
      emits('onAuthorized')
    } else {
      emits('onAuthorizeFailed', { errCode: -1, errMsg: msg })
    }
  } else {
    emits('onAuthorizeFailed', { errCode: errno, errMsg })
  }
}

/**
 * 取消操作
 */
const handleCancel = () => {
  if (viewData.isSignIn) {
    emits('onCancelLogin')
  } else {
    emits('onCancelAuthorize')
  }
}

defineExpose({
  checkLoginState,
  showLoginPopup,
  showAuthorizePopup,
  closePopup,
})
</script>

<style lang="scss" scoped>
.authorize-container {
  width: 100vw;
  height: 100vh;
  z-index: 999;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background-color: rgba(0, 0, 0, 0.5);
  position: fixed;
  bottom: 0;
  left: 0;
}

.popup-container {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  width: 100vw;
  height: 273 * 2rpx;
  border-radius: 24rpx 24rpx 0 0;
  background-color: #ffffff;
  padding: 0rpx 15 * 2rpx;

  .title {
    margin: 0;
    padding: 0;
    margin-top: 22 * 2rpx;
    font-size: 15 * 2rpx;
    line-height: 21 * 2rpx;
    text-align: center;
    font-weight: 500 * 2rpx;
    color: #13111a;
  }

  .content {
    margin-top: 20 * 2rpx;
    font-size: 14 * 2rpx;
    line-height: 21 * 2rpx;
    text-align: justify;
    font-weight: 500 * 2rpx;
    color: #4d4b53;
  }

  .button-box {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    margin-top: 30 * 2rpx;
    width: 100%;
    .tips {
      display: flex;
      width: 100%;
      padding-left: 24rpx;
      font-size: 20rpx;
      color: #333333;
      .mark-flag {
        color: #8041e6;
      }
    }
    .signin-btn {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 40 * 2rpx;
      line-height: 40 * 2rpx;
      margin: 10 * 2rpx 0;
      border-radius: 24 * 2rpx;
      background-color: #8041e6;
      font-size: 14 * 2rpx;
      color: #ffffff;
      text-align: center;
    }
    .cancel-tips {
      display: inline-block;
      font-size: 10 * 2rpx;
      color: #8c8c8c;
    }
  }
}
</style>
