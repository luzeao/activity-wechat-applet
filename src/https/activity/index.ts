import { http, httpData } from '@/https'
import { SetsResult, HttpResult, ExecuteResult, OperateResult } from '@/https/index.d'

import {
  ActivityMerchantInfoResponse,
  ActivityMerchantRecordResponse,
  ActivityMerchantStoreRecordResponse,
  ActivityPictureRecordResponse,
  ActivityQRCodeSceneInfoResponse,
  ActivityShareRecordResultResponse,
  AgencyActivityRecordResponse,
  SearchActivityMerchantRecordRequest,
  SearchActivityMerchantStoreRecordRequest,
  SearchAgencyActivityRecordRequest,
} from './index.d'

/**
 * 获取机构活动记录
 * @param data 请求参数
 * @returns
 */
export const getAgencyActivityRecordAPI = (
  data: SearchAgencyActivityRecordRequest,
): SetsResult<AgencyActivityRecordResponse> => {
  return httpData<SetsResult<AgencyActivityRecordResponse>>({
    url: '/api/activity/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取推荐活动记录
 * @param data 请求参数
 * @returns
 */
export const getRecommendActivityRecordAPI = (
  data: SearchAgencyActivityRecordRequest,
): SetsResult<AgencyActivityRecordResponse> => {
  return httpData<SetsResult<AgencyActivityRecordResponse>>({
    url: '/api/activity/recommend/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取活动Banner图片记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityBannerPictureRecordAPI = (activityId: number): SetsResult<ActivityPictureRecordResponse> => {
  return httpData<SetsResult<ActivityPictureRecordResponse>>({
    url: `/api/activity/banner/pictures/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动图片记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityPictureRecordAPI = (activityId: number): SetsResult<ActivityPictureRecordResponse> => {
  return httpData<SetsResult<ActivityPictureRecordResponse>>({
    url: `/api/activity/pictures/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动可选商家记录
 * @param data 请求参数
 * @returns
 */
export const getActivityMerchantRecordAPI = (
  data: SearchActivityMerchantRecordRequest,
): SetsResult<ActivityMerchantRecordResponse> => {
  return httpData<SetsResult<ActivityMerchantRecordResponse>>({
    url: '/api/activity/merchant/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取活动机构商家详情
 * @param agencyId 机构商家编号
 * @returns
 */
export const getActivityMerchantInfoAPI = (agencyId: number): ActivityMerchantInfoResponse => {
  return httpData<ActivityMerchantInfoResponse>({
    url: `/api/activity/merchant/info/${agencyId}`,
    method: 'GET',
  })
}

/**
 * 获取活动机构商家门店记录
 * @param data 请求参数
 * @returns
 */
export const getActivityMerchantStoreRecordAPI = (
  data: SearchActivityMerchantStoreRecordRequest,
): SetsResult<ActivityMerchantStoreRecordResponse> => {
  return httpData<SetsResult<ActivityMerchantStoreRecordResponse>>({
    url: '/api/activity/merchant/stores',
    method: 'GET',
    data,
  })
}

/**
 * 获取活动分享参数值
 * @param activityId 活动编号
 * @returns
 */
export const getActivityShareRecordResultAPI = (activityId: number): ActivityShareRecordResultResponse => {
  return httpData<ActivityShareRecordResultResponse>({
    url: `/api/activity/share/info/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动分享二维码
 * @param activityId 活动编号
 * @returns
 */
export const getActivityShareQRCodeResultAPI = (activityId: number): ActivityShareRecordResultResponse => {
  return httpData<ActivityShareRecordResultResponse>({
    url: `/api/activity/share/qrcode/${activityId}`,
    method: 'GET',
  })
}

/**
 * 生成活动分享海报URL
 * @param activityId 活动编号
 * @returns
 */
export const generateActivitySharePosterFileAPI = (activityId: number): ExecuteResult<string> => {
  return httpData<ExecuteResult<string>>({
    url: `/api/activity/share/poster/url/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动二维码场景值信息
 * @param sceneRecordId 场景值记录编号
 * @returns
 */
export const getActivityQRCodeSceneInfoAPI = (sceneRecordId: string): ActivityQRCodeSceneInfoResponse => {
  return httpData<ActivityQRCodeSceneInfoResponse>({
    url: `/api/activity/qrcode/scene/${sceneRecordId}`,
    method: 'GET',
  })
}
/**
 * 退出活动查看
 * @param recordId 查看记录编号
 * @returns
 */
export const exitActivityViewAPI = (recordId: number): HttpResult<OperateResult> => {
  return http<OperateResult>({
    url: `/api/activity/exit/view/${recordId}`,
    method: 'PUT',
  })
}
