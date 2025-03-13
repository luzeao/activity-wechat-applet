import { http, httpData } from '@/https'

import { OperateResult, SetsResult, HttpResult, PaymentRequest } from '@/https/index.d'
import {
  BindMobileRequest,
  CheckOnlineResultResponse,
  CustomerInfoResponse,
  CustomerSelectedActivityMerchantRecordResponse,
  CustomerTransactionOrderRecordResponse,
  SearchCustomerTransactionOrderRecordRequest,
  SignInResponse,
  UpdateCustomerInfoRequest,
} from './index.d'

/**
 * 检查客户在线状态
 * @returns 在线状态
 */
export const checkOnlineAPI = (): CheckOnlineResultResponse => {
  return httpData<CheckOnlineResultResponse>({
    url: '/api/customer/online/check',
    method: 'GET',
  })
}

/**
 * 微信小程序授权登录
 * @param code wx.login接口获得的临时登录凭证
 * @returns
 */
export const wechatAppletSignInAPI = (code: string): SignInResponse => {
  return httpData<SignInResponse>({
    url: '/api/customer/authorized/signIn',
    method: 'POST',
    data: { code },
  })
}

/**
 * 微信小程序绑定手机号码
 * @param data 绑定参数
 * @returns
 */
export const wechatAppletBindMobileAPI = (data: BindMobileRequest): HttpResult<OperateResult> => {
  return http<OperateResult>({
    url: '/api/customer/bind/authorized/phoneNumber',
    method: 'POST',
    data,
  })
}

/**
 * 微信小程序退出登录
 * @returns
 */
export const wechatAppletSignOutAPI = (): OperateResult => {
  return httpData<OperateResult>({
    url: '/api/customer/signOut',
    method: 'PUT',
  })
}

/**
 * 获取客户基本信息
 * @returns
 */
export const getCustomerInfoAPI = (): CustomerInfoResponse => {
  return httpData<CustomerInfoResponse>({
    url: '/api/customer/info',
    method: 'GET',
  })
}

/**
 * 更新客户基本信息
 * @param data 请求参数
 * @returns
 */
export const updateCustomerInfoAPI = (data: UpdateCustomerInfoRequest): HttpResult<OperateResult> => {
  return http<OperateResult>({
    url: '/api/customer/info',
    method: 'PUT',
    data,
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
