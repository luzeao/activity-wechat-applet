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

/**
 * 客户交易订单记录
 * @param data 请求参数
 * @returns
 */
export const getCustomerTransactionOrderRecordAPI = (
  data: SearchCustomerTransactionOrderRecordRequest,
): SetsResult<CustomerTransactionOrderRecordResponse> => {
  return httpData<SetsResult<CustomerTransactionOrderRecordResponse>>({
    url: '/api/customer/transaction/order/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取客户交易订单详情
 * @param orderId 订单编号
 * @returns
 */
export const getCustomerTransactionOrderInfoAPI = (orderId: string): CustomerTransactionOrderRecordResponse => {
  return httpData<CustomerTransactionOrderRecordResponse>({
    url: `/api/customer/transaction/order/${orderId}`,
    method: 'GET',
  })
}

/**
 * 获取客户交易订单已选商家记录
 * @param orderId 订单编号
 * @returns
 */
export const getCustomerTransactionOrderActivityMerchantRecordAPI = (
  orderId: string,
): SetsResult<CustomerSelectedActivityMerchantRecordResponse> => {
  return httpData<SetsResult<CustomerSelectedActivityMerchantRecordResponse>>({
    url: `/api/customer/transaction/order/selected/merchant/records/${orderId}`,
    method: 'GET',
  })
}

/**
 * 获取客户预支付订单
 * @param orderId 订单编号
 * @returns
 */
export const getCustomerPrePayOrderAPI = (orderId: string): PaymentRequest => {
  return httpData<PaymentRequest>({
    url: `/api/customer/prepay/order/${orderId}`,
    method: 'GET',
  })
}

/**
 * 取消客户待支付订单
 * @param orderId 订单编号
 * @returns
 */
export const cancelCustomerPendingOrderAPI = (orderId: string): HttpResult<OperateResult> => {
  return http<OperateResult>({
    url: `/api/customer/cancel/pending/order/${orderId}`,
    method: 'PUT',
  })
}

/**
 * 删除客户订单
 * @param orderId 订单编号
 * @returns
 */
export const deleteOrderAPI = (orderId: string): HttpResult<OperateResult> => {
  return http<OperateResult>({
    url: `/api/customer/transaction/order/${orderId}`,
    method: 'DELETE',
  })
}
