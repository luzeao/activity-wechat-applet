import { getUserInfoAPI } from '@/api/user'
import { useUserStore } from '@/stores'
import { wxLogin } from '@/core/sign/index'
export const checkAndGetUserInfo = async (callback?: () => void) => {
  const token = uni.getStorageSync('token')

  console.log(token, 'token')

  if (!token) {
    const { confirm } = await uni.showModal({
      title: '提示',
      content: '请先登录后再操作',
      confirmText: '授权登录',
    })

    if (confirm) {
      wxLogin().then(() => {
        // 登录成功后执行回调
        callback?.()
      })
    }
    return false
  }

  try {
    const res = await getUserInfoAPI()
    const { data } = res
    console.log(data, 'data')

    if (data) {
      const userStore = useUserStore()
      userStore.setUserInfo(data)
      return data
    }
    return false
  } catch (error) {
    console.error('获取用户信息失败:', error)
    uni.showToast({
      title: '获取用户信息失败',
      icon: 'none',
    })
    return false
  }
}
