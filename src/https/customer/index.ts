import { http, httpData } from '@/https'

import { OperateResult, SetsResult, HttpResult, PaymentRequest, ExecuteResult, ExecuteState } from '@/https/index.d'
import {
  CustomerSelectedActivityMerchantRecordResponse,
  CustomerTransactionOrderRecordResponse,
  SearchCustomerTransactionOrderRecordRequest,
  AuthorizationUrlVo,
  UserStateVo,
  SignInVo,
  UpdateUserInfoRequest,
  CustomerInfoVo,
} from './index.d'

/**
 * 生成授权OAuth2路径
 * @param state 请求参数
 * @returns
 */
export const authAuthorizeAPI = (state: string): HttpResult<AuthorizationUrlVo> => {
  return http<AuthorizationUrlVo>({
    url: `/api/auth/authorize/url/${state}`,
    method: 'GET',
  })
}

/**
 * 获取当前用户状态
 * @returns
 */
export const getUserState = (): HttpResult<UserStateVo> => {
  return http<UserStateVo>({
    url: `/api/auth/user/state`,
    method: 'GET',
  })
}

/**
 * 小程序授权手机号码
 * @param code 通过微信小程序bindgetphonenumber获取的code
 * @returns
 */
export const authPhoneNumberAPI = (code: string): HttpResult<UserStateVo> => {
  return http<UserStateVo>({
    url: `/api/auth/authorized/phoneNumber/${code}`,
    method: 'POST',
  })
}

/**
 * 静默登录
 * @param code wx.login接口获得的临时登录凭证
 * @returns
 */
export const signInAPI = (code: string): HttpResult<SignInVo> => {
  return http<SignInVo>({
    url: `/api/auth/silent/signIn/${code}`,
    method: 'POST',
  })
}

/**
 * 更新客户基本信息
 * @param data 请求参数
 * @returns
 */
export const updateUserInfoAPI = (data: UpdateUserInfoRequest): HttpResult<ExecuteState> => {
  return http<ExecuteState>({
    url: `/api/auth/customer/info`,
    method: 'PUT',
    data,
  })
}

/**
 * 获取当前客户基本信息
 * @returns
 */
export const getUserInfoAPI = (): CustomerInfoVo => {
  return httpData<CustomerInfoVo>({
    url: `/api/auth/customer/info`,
    method: 'GET',
  })
}

/**
 * 退出登录
 * @param data 请求参数
 * @returns
 */
export const signOutAPI = (): HttpResult<ExecuteState> => {
  return http<ExecuteState>({
    url: `/api/auth/signOut`,
    method: 'PUT',
  })
}
