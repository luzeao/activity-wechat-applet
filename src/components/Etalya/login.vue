<template>
  <div>
    <!-- <button class="login" @click="loginPopupFlag = true">一键登录</button> -->

    <view
      class="mask"
      v-if="loginPopupFlag || mobilePopupFlag"
      @click="
        $emit('update:loginPopupFlag', false),
          $emit('update:mobilePopupFlag', false),
          $emit('popupChange', { showTabbar: true })
      "
    ></view>
    <view :class="['popup', { show: loginPopupFlag }]">
      <view class="title"> 亲爱的用户: </view>
      <view class="content">
        欢迎使用[茄子有课]，为保障您账户安全并为您提供个性化服务我们需要获取您的微信授权登录信息
      </view>
      <view class="actions">
        <view class="confirm btn" @click="toLogin"> 授权登录 </view>
        <view class="cancel btn" @click="closeMask"> 下次再说 </view>
      </view>
    </view>
    <view :class="['popup', { show: mobilePopupFlag }]">
      <view class="title"> 亲爱的用户: </view>
      <view class="content"> 为保障您账户安全并为您提供更优质的服务，我们需要获取您的手机号码完成身份验证 </view>
      <view class="actions">
        <button open-type="getPhoneNumber" @getphonenumber="getPhoneNumber" class="confirm btn">立即授权</button>

        <view class="cancel btn" @click="cancelMobilePopup"> 暂不需要 </view>
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { apiCustomerBindMobile } from '@/api/sign'
import { wxLogin } from '@/core/sign/index'
import { useUserStore } from '@/stores'
import { checkAndGetUserInfo } from '@/utils/user'
import { onLoad } from '@dcloudio/uni-app'
import { storeToRefs } from 'pinia'
import { ref, defineProps, watch } from 'vue'
const userStore = useUserStore()
const { userInfo } = storeToRefs(userStore)

const props = defineProps({
  loginPopupFlag: {
    type: Boolean,
    default: false,
  },
  mobilePopupFlag: {
    type: Boolean,
    default: false,
  },
  nextPage: {
    type: String,
    default: '',
  },
})

// const comMobilePopupFlag = ref<boolean>(false)
// watch(
//   props,
//   (val) => {
//     console.log(val, 'watch=>>>val')
//     comMobilePopupFlag.value = val.mobilePopupFlag
//   },
//   {
//     deep: true,
//     immediate: true,
//   },
// )
const emit = defineEmits(['update:loginPopupFlag', 'update:mobilePopupFlag', 'popupChange', 'getUserInfo'])
const closeMask = () => {
  emit('update:loginPopupFlag', false)
  emit('update:mobilePopupFlag', false)
  emit('popupChange', { showTabbar: true })
}
const toLogin = async () => {
  try {
    const res = await wxLogin()
    console.log(res)

    // loginPopupFlag.value = false
    emit('update:loginPopupFlag', false)
    uni.showToast({
      title: '登录成功',
      duration: 500,
      icon: 'none',
    })
    emit('popupChange', { showTabbar: true })
    emit('getUserInfo')
    var pages = getCurrentPages() // 获取栈实例
    let currentRoute: any = pages[pages.length - 1].route
    setTimeout(() => {
      if (userInfo.value.bindMobile) {
        // uni.navigateBack()
        if (currentRoute === 'pages/index/my') {
          uni.reLaunch({ url: '/' + currentRoute })
        } else if (props.nextPage !== '') {
          uni.navigateTo({ url: props.nextPage })
        }
      } else {
        emit('update:mobilePopupFlag', true)
      }
    }, 500)
  } catch (error) {
    uni.showToast({
      title: '登录失败',
      icon: 'none',
    })
  }
}
const getPhoneNumber = async (event: any) => {
  try {
    const code = event.detail.code // 获取手机code
    const response: any = await apiCustomerBindMobile({
      code: code,
      openId: userInfo.value.openId,
    })

    if (response.code === 2000) {
      emit('update:mobilePopupFlag', false)
      userStore.setUserInfo({ ...userInfo.value, bindMobile: true })
      uni.showToast({ title: response.msg, icon: 'none', duration: 500 })
      // setTimeout(() => {
      //   uni.navigateBack()
      // }, 1000)
    } else {
      throw new Error(response.msg)
    }
  } catch (error) {
    console.error('获取手机号失败:', error)
    uni.showToast({ title: '获取手机号失败', icon: 'none' })
  }
}
const cancelMobilePopup = () => {
  emit('update:mobilePopupFlag', false)
}
const init = async () => {
  const isLogin = await checkAndGetUserInfo(() => {}, false)
  console.log('isLogin', isLogin)
  console.log('userInfo', userInfo.value)

  if (isLogin && !userInfo.value.bindMobile) {
    emit('update:mobilePopupFlag', true)
  }
}

onLoad(() => {
  // init()
})
</script>

<style scoped lang="scss">
.login {
  width: 224rpx;
  height: 80rpx;
  background-color: #8b6ef9;
  color: #fff;
  margin: auto;
  margin-top: 30vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  transition: all 0.3s;

  &:active {
    opacity: 0.8;
  }
}

.mask {
  position: fixed;
  z-index: 99;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}

.popup {
  position: fixed;
  z-index: 100;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 30rpx;
  padding-bottom: calc(50rpx + env(safe-area-inset-bottom));
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  transform: translateY(100%);
  transition: all 0.3s;
  border-radius: 32rpx 32rpx 0 0;

  .title {
    font-size: 28rpx;
  }

  .content {
    font-size: 24rpx;
  }

  .actions {
    display: flex;
    flex-direction: column;
    gap: 10rpx;

    .btn {
      width: 100%;
      height: 80rpx;
      border-radius: 10rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24rpx;

      &.confirm {
        background-color: #8b6ef9;
        color: #fff;
      }

      &.cancel {
        background-color: #c4c4c4;
        color: #000000;
      }

      &:active {
        opacity: 0.8;
      }
    }
  }

  &.show {
    transform: translateY(0);
  }
}
</style>
