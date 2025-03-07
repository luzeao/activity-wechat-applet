import { getUserInfoAPI, checkLoginHandle } from '@/api/user'
import { wxLogin } from '@/core/sign'
import { useUserStore } from '@/stores'
// import { wxLogin } from '@/core/sign/index'
export const checkAndGetUserInfo = async (callback?: () => void, login: boolean = true) => {
  const token = uni.getStorageSync('token')
  const userStore = useUserStore()

  const isLogin: any = await checkLoginHandle({})
  console.log(isLogin, 'checkAndGetUserInfo=>>>isLogin')
  console.log(userStore, 'checkAndGetUserInfo=>>>userStore')
  // console.log(token, userStore.userInfo, 'token')

  if (!isLogin.data.online || !token) {
    // console.log('token不存在----------------------------');
    userStore.clearAll()
    if (login) {
      await wxLogin()
      return true
    }

    // uni.navigateTo({ url: '/pages/login/index' })
    return false
    // const { confirm } = await uni.showModal({
    //   title: '提示',
    //   content: '请先登录后再操作',
    //   confirmText: '授权登录',
    // })

    // if (confirm) {
    //   wxLogin().then(() => {
    //     // 登录成功后执行回调
    //     callback?.()
    //   })
    // }
    // return false
  }
  console.log('userStore.userInfo.bindMobile', userStore.userInfo.bindMobile)

  if (!userStore.userInfo.bindMobile) {
    // return uni.showModal({
    //   title: '提示',
    //   content: '请先绑定手机号',
    //   confirmText: '前往绑定',
    //   success: (res) => {
    //     if (res.confirm) {
    //       uni.navigateTo({
    //         url: '/pages/my/personal-data/index',
    //       })
    //     }
    //   },
    // })

    return false
  }
  // 如果已经有用户信息，直接返回
  if (userStore.userInfo) {
    return userStore.userInfo
  }

  try {
    const res = await getUserInfoAPI()
    const { data } = res
    console.log(data, 'data')

    if (data) {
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

export const checkUserState = async (
  callBack?: () => void,
): Promise<{ isLogin: boolean; isBindMobile: boolean; isPromoter: boolean }> => {
  const token = uni.getStorageSync('token')
  if (!token) {
    return { isLogin: false, isBindMobile: false, isPromoter: false }
  }
  const isLogin: any = await checkLoginHandle({})
  const isOnline = isLogin.data.online
  if (!isOnline) {
    return { isLogin: false, isBindMobile: false, isPromoter: false }
  }

  const res = await getUserInfoAPI()
  const {
    data: { phoneNumber, promoter },
  } = res
  if (phoneNumber) {
    return { isLogin: true, isBindMobile: true, isPromoter: promoter }
  } else {
    return { isLogin: true, isBindMobile: false, isPromoter: promoter }
  }
}
