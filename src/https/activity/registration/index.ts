import { httpData } from '@/https'
import { ExecuteResult, SetsResult, PrePayOrderResult } from '@/https/index.d'
import {
  CustomerActivityRegistrationRecordResponse,
  InvolvedActivityRegistrationRequest,
  OptionalMerchantActivityRegistrationRequest,
  RegistrationActivityInfoResponse,
  SearchCustomerActivityRegistrationRecordRequest,
} from './index.d'

/**
 * 获取报名活动详情
 * @param activityId 活动编号
 * @param shareRecordId 分享记录编号
 * @returns
 */
export const getRegistrationActivityInfoAPI = (
  activityId: number | string,
  shareRecordId?: number,
): RegistrationActivityInfoResponse => {
  return httpData<RegistrationActivityInfoResponse>({
    url: `/api/registration/activity/info/${activityId}`,
    method: 'GET',
    data: { shareRecordId },
  })
}

/**
 * 获取客户活动报名状态
 * @param activityId 活动编号
 * @returns
 */
export const getCustomerActivityRegistrationStateAPI = (
  activityId: number | string | undefined,
): ExecuteResult<boolean> => {
  return httpData<ExecuteResult<boolean>>({
    url: `/api/registration/activity/customer/registration/state/${activityId}`,
    method: 'GET',
  })
}

/**
 * 参与活动报名
 * @param data 请求参数
 * @returns
 */
export const involvedActivityRegistrationAPI = (data: InvolvedActivityRegistrationRequest): PrePayOrderResult => {
  return httpData<PrePayOrderResult>({
    url: '/api/registration/activity/involved',
    method: 'POST',
    data,
  })
}

/**
 * 参与可选商家活动报名
 * @param data 请求参数
 * @returns
 */
export const optionalMerchantActivityRegistrationAPI = (
  data: OptionalMerchantActivityRegistrationRequest,
): PrePayOrderResult => {
  return httpData<PrePayOrderResult>({
    url: '/api/registration/activity/involved/optional/merchant',
    method: 'POST',
    data,
  })
}

/**
 * 获取当前客户活动报名记录
 * @param data 请求参数
 * @returns
 */
export const getCustomerActivityRegistrationRecordAPI = (
  data: SearchCustomerActivityRegistrationRecordRequest,
): SetsResult<CustomerActivityRegistrationRecordResponse> => {
  return httpData<SetsResult<CustomerActivityRegistrationRecordResponse>>({
    url: '/api/registration/activity/customer/registration/records',
    method: 'GET',
    data,
  })
}
