import { isNotEmpty, isEmpty } from '@/utils/common'
import { checkOnlineAPI, getCustomerInfoAPI } from '@/https/customer/index'
// import { CheckOnlineResultResponse } from '@/https/customer/index.d'

/**
 * 检查用户登录状态
 * @returns 是否已登录
 */
export const checkLoginState = (): { isLogin: boolean; isBindMobile: boolean; isPromoter: boolean } => {
  const token = uni.getStorageSync('token')
  if (isEmpty(token)) {
    return { isLogin: false, isBindMobile: false, isPromoter: false }
  }
  const { online } = await checkOnlineAPI()
  if (!online) {
    return { isLogin: false, isBindMobile: false, isPromoter: false }
  }
  const { phoneNumber, promoter } = await getCustomerInfoAPI()
  return { isLogin: true, isBindMobile: isNotEmpty(phoneNumber), isPromoter: promoter }
}
