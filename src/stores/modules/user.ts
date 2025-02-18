import { defineStore } from 'pinia'
import { ref } from 'vue'

// 定义 Store
export const useUserStore = defineStore(
  'user',
  () => {
    // token
    const token = ref<string>('')

    // 保存token，登录时使用
    const setToken = (val: string) => {
      token.value = val
    }
    // 清理token，退出时使用
    const clearToken = () => {
      token.value = ''
    }

    // 用户信息
    const userInfo = ref<Record<string, any>>({
      bindMobile: false,
      openId: '',
      token: '',
    })

    //用户当前可提现余额
    const usableAmount = ref(0)

    // 保存用户信息，登录时使用
    const setUserInfo = (val: any) => {
      userInfo.value = val
    }

    // 清理用户信息，退出时使用
    const clearUserInfo = () => {
      userInfo.value = {
        bindMobile: false,
        openId: '',
        token: '',
      }
      usableAmount.value = 0
    }

    // 清空
    const clearAll = () => {
      clearUserInfo()
      clearToken()
      uni.removeStorageSync('token')
      uni.removeStorageSync('userInfo')
    }

    const updateUsableAmount = (val: number) => {
      usableAmount.value = val
    }

    return {
      token,
      userInfo,
      usableAmount,
      setUserInfo,
      setToken,
      clearUserInfo,
      clearToken,
      clearAll,
      updateUsableAmount,
    }
  },
  // TODO: 持久化
  {
    persist: {
      // 调整为兼容多端的API
      storage: {
        setItem(key, value) {
          uni.setStorageSync(key, value)
        },
        getItem(key) {
          return uni.getStorageSync(key)
        },
      },
    },
  },
)
