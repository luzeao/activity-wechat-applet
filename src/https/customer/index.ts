import { http, httpData } from '@/https'

import { OperateResult, SetsResult, HttpResult } from '@/https/index.d'
import {
  BindMobileRequest,
  CheckOnlineResultResponse,
  CustomerInfoResponse,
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
