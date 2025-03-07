/**
 * 事件方法
 */
export interface UseAuthorizeActions {
  /**
   * 检查用户登录状态
   * @returns 是否已登录
   */
  checkLoginState: () => boolean

  /**
   * 检查用户手机号码授权状态
   * @returns 是否已授权
   */
  checkMobileAuthorizationState: () => boolean

  /**
   * 检查用户状态
   * @returns 是否登录和是否绑定手机号码
   */
  checkUserState: () => { isLogin: boolean; isBindMobile: boolean }
}

/**
 * 返回结果
 */
export interface UseAuthorizeResult {
  /**
   * 执行方法
   */
  actions: UseAuthorizeActions
}

export const useAuthorize = (): UseAuthorizeResult => {
  const checkLoginState = (): boolean => {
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
  const checkMobileAuthorizationState = (): boolean => {}
  const checkUserState = (): { isLogin: boolean; isBindMobile: boolean } => {}
  return {
    actions: {
      checkLoginState,
      close,
      setTitle,
    },
  }
}
