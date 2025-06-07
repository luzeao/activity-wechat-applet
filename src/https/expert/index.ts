import { http, httpData } from '@/https'
import { SetsResult, HttpResult, OperateResult, Paging, ExecuteResult } from '@/https/index.d'
import {
  ApplyJoinMpExpertRequest,
  ApplyWalletWithdrawRewardRequest,
  ExpertFullNameRequest,
  expertIdCardBadgeIdentifyResponse,
  expertIdCardCertifiedRequest,
  expertIdCardFaceIdentifyResponse,
  expertIdCardIdentifyRequest,
  ExpertRewardSettlementRecordResponse,
  ExpertShareViewRecordRequest,
  ExpertShareViewRecordResponse,
  MerchantTransferResultResponse,
  MpActivityRecordResponse,
  MpActivityShareRecordResponse,
  MpExpertCommissionRecordResponse,
  MpExpertDailyRewardItemResponse,
  MpExpertWalletInfoResponse,
  MpPromotionActivityShareSummaryVo,
  SearchMpActivityRecordRequest,
  SearchMpExpertCommissionRecordRequest,
} from './index.d'

/**
 * 获取达人入驻背景图
 * @returns
 */
export const getExpertApplyJoinBackgroundAPI = (): ExecuteResult<string> => {
  return httpData<ExecuteResult<string>>({
    url: '/api/promoter/apply/join/background',
    method: 'GET',
  })
}

/**
 * 申请加入平台达人
 * @param data 请求参数
 * @returns
 */
export const applyJoinMpExpertAPI = (data: ApplyJoinMpExpertRequest): HttpResult<OperateResult> => {
  return http<HttpResult<OperateResult>>({
    url: '/api/promoter/apply/join/promoter',
    method: 'POST',
    data,
  })
}

/**
 * 获取平台分销活动记录
 * @param data 请求参数
 * @returns
 */
export const getMpActivityRecordAPI = (data: SearchMpActivityRecordRequest): SetsResult<MpActivityRecordResponse> => {
  return httpData<SetsResult<MpActivityRecordResponse>>({
    url: '/api/promoter/activity/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取分享的平台分销活动记录
 * @param data 请求参数
 * @returns
 */
export const getShareMpActivityRecordAPI = (
  data: SearchMpActivityRecordRequest,
): SetsResult<MpActivityRecordResponse> => {
  return httpData<SetsResult<MpActivityRecordResponse>>({
    url: '/api/promoter/share/activity/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取当前达人钱包信息
 * @returns
 */
export const getMpExpertWalletInfoAPI = (): MpExpertWalletInfoResponse => {
  return httpData<MpExpertWalletInfoResponse>({
    url: '/api/promoter/wallet/info',
    method: 'GET',
  })
}

/**
 * 获取指定天数达人回报记录
 * @param days 指定天数
 * @returns
 */
export const getMpExpertDailyRewardRecordAPI = (days?: number): SetsResult<MpExpertDailyRewardItemResponse> => {
  return httpData<SetsResult<MpExpertDailyRewardItemResponse>>({
    url: '/api/promoter/daily/reward/records',
    method: 'GET',
    data: { days },
  })
}

/**
 * 获取达人分佣记录
 * @param data 请求参数
 * @returns
 */
export const getMpExpertCommissionRecordAPI = (
  data: SearchMpExpertCommissionRecordRequest,
): SetsResult<MpExpertCommissionRecordResponse> => {
  return httpData<SetsResult<MpExpertCommissionRecordResponse>>({
    url: '/api/promoter/recommended/order/records',
    method: 'GET',
    data,
  })
}

/**
 * 申请钱包提现
 * @param data 请求参数
 * @returns
 */
export const applyWalletWithdrawRewardAPI = (
  data: ApplyWalletWithdrawRewardRequest,
): MerchantTransferResultResponse => {
  return httpData<MerchantTransferResultResponse>({
    url: '/api/promoter/apply/wallet/extract',
    method: 'POST',
    data,
  })
}

/**
 * 获取达人提现记录
 * @param data 请求参数
 * @returns
 */
export const getExpertRewardSettlementRecordAPI = (data: Paging): SetsResult<ExpertRewardSettlementRecordResponse> => {
  return httpData<SetsResult<ExpertRewardSettlementRecordResponse>>({
    url: '/api/promoter/settlement/records',
    method: 'GET',
    data,
  })
}

/**
 * 确认达人提现结算收款
 * @param recordId 提现记录编号
 * @returns
 */
export const confirmRewardSettlementReceiveAPI = (recordId: number): MerchantTransferResultResponse => {
  return httpData<MerchantTransferResultResponse>({
    url: `/api/promoter/confirm/receive/${recordId}`,
    method: 'POST',
  })
}

/**
 * 取消达人提现结算收款
 * @param recordId 提现记录编号
 * @returns
 */
export const cancelRewardSettlementReceiveAPI = (recordId: number): HttpResult<OperateResult> => {
  return http<HttpResult<OperateResult>>({
    url: `/api/promoter/cancel/receive/${recordId}`,
    method: 'POST',
  })
}

/**
 * 获取达人分享记录
 * @param data 请求参数
 * @returns
 */
export const getExpertShareViewRecordAPI = (
  data: ExpertShareViewRecordRequest,
): SetsResult<ExpertShareViewRecordResponse> => {
  return httpData<SetsResult<ExpertShareViewRecordResponse>>({
    url: '/api/promoter/activity/share/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取平台推广活动分享统计概述信息
 * @param activityId 活动id
 * @returns
 */
export const getExpertShareViewSummary = (activityId: string): MpPromotionActivityShareSummaryVo => {
  return httpData<MpPromotionActivityShareSummaryVo>({
    url: `/api/promoter/share/activity/summary/${activityId}`,
    method: 'GET',
  })
}

/**
 * 人像面认证
 * @param data 请求参数
 * @returns
 */
export const expertIdCardFaceIdentifyAPI = (data: expertIdCardIdentifyRequest): expertIdCardFaceIdentifyResponse => {
  return httpData<expertIdCardFaceIdentifyResponse>({
    url: '/api/promoter/id/card/face/identify',
    method: 'POST',
    data,
  })
}

/**
 * 国徽面认证
 * @param data 请求参数
 * @returns
 */
export const expertIdCardBadgeIdentifyAPI = (data: expertIdCardIdentifyRequest): expertIdCardBadgeIdentifyResponse => {
  return httpData<expertIdCardBadgeIdentifyResponse>({
    url: '/api/promoter/id/card/badge/identify',
    method: 'POST',
    data,
  })
}

/**
 * 身份信息认证
 * @param data 请求参数
 * @returns
 */
export const expertIdCardCertifiedAPI = (data: expertIdCardCertifiedRequest): HttpResult<OperateResult> => {
  return http<HttpResult<OperateResult>>({
    url: '/api/promoter/id/card/certified',
    method: 'POST',
    data,
  })
}
