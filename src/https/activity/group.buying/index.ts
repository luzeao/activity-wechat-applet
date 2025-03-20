import { httpData } from '@/https'
import { SetsResult, PrePayOrderResult } from '@/https/index.d'
import {
  CustomerGroupBuyingActivityRecordResponse,
  GroupBuyingActivityGroupRecordResponse,
  GroupBuyingActivityInfoResponse,
  GroupBuyingActivityShareInfoRequest,
  GroupBuyingActivityShareInfoResponse,
  InitiateGroupBuyingRecordRequest,
  InvolvedGroupBuyingRecordRequest,
  SearchCustomerGroupBuyingActivityRecordRequest,
} from './index.d'

/**
 * 获取拼团活动详情
 * @param activityId  活动编号
 * @param shareRecordId 分享记录编号
 * @returns
 */
export const getGroupBuyingActivityInfoAPI = (
  activityId: number,
  shareRecordId?: number,
): GroupBuyingActivityInfoResponse => {
  return httpData<GroupBuyingActivityInfoResponse>({
    url: `/api/group/buying/activity/info/${activityId}`,
    method: 'GET',
    data: { shareRecordId },
  })
}

/**
 * 获取拼团活动拼团记录
 * @param activityId 活动编号
 * @returns
 */
export const getGroupBuyingActivityGroupRecordAPI = (
  activityId: number,
): SetsResult<GroupBuyingActivityGroupRecordResponse> => {
  return httpData<SetsResult<GroupBuyingActivityGroupRecordResponse>>({
    url: `/api/group/buying/activity/group/records/${activityId}`,
    method: 'GET',
  })
}

/**
 * 发起拼团
 * @param data 请求参数
 * @returns
 */
export const initiateGroupBuyingRecordAPI = (data: InitiateGroupBuyingRecordRequest): PrePayOrderResult => {
  return httpData<PrePayOrderResult>({
    url: '/api/group/buying/activity/initiate',
    method: 'POST',
    data,
  })
}

/**
 * 参与拼团
 * @param data 请求参数
 * @returns
 */
export const involvedGroupBuyingRecordAPI = (data: InvolvedGroupBuyingRecordRequest): PrePayOrderResult => {
  return httpData<PrePayOrderResult>({
    url: '/api/group/buying/activity/involved',
    method: 'POST',
    data,
  })
}

/**
 * 原价参与
 * @param data 请求参数
 * @returns
 */
export const originalPriceGroupBuyingRecordAPI = (data: InitiateGroupBuyingRecordRequest): PrePayOrderResult => {
  return httpData<PrePayOrderResult>({
    url: '/api/group/buying/activity/original/price',
    method: 'POST',
    data,
  })
}

/**
 * 获取客户拼团活动拼团记录
 * @param data 请求参数
 * @returns
 */
export const getCustomerGroupBuyingActivityRecordAPI = (
  data: SearchCustomerGroupBuyingActivityRecordRequest,
): SetsResult<CustomerGroupBuyingActivityRecordResponse> => {
  return httpData<SetsResult<CustomerGroupBuyingActivityRecordResponse>>({
    url: '/api/group/buying/activity/customer/group/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取拼团活动分享信息
 * @param data 请求参数
 * @returns
 */
export const getGroupBuyingActivityShareInfoAPI = (
  data: GroupBuyingActivityShareInfoRequest,
): GroupBuyingActivityShareInfoResponse => {
  return httpData<GroupBuyingActivityShareInfoResponse>({
    url: '/api/group/buying/activity/share/info',
    method: 'GET',
    data,
  })
}
