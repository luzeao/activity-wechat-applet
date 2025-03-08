import { http, httpData } from '@/https'
import { SetsResult, HttpResult, OperateResult, PrePayOrderResult } from '@/https/index.d'

import {
  InvolvedActivityVotingRequest,
  PurchaseVotingActivityChancePackageRequest,
  VotingActivityChancePackageRecordResponse,
  VotingActivityChanceResponse,
  VotingActivityInfoResponse,
  VotingActivityPlayerInfoResponse,
  VotingActivityPlayerRankingRecordResponse,
} from './index.d'

/**
 * 获取投票活动详情
 * @param activityId 活动编号
 * @returns
 */
export const getVotingActivityInfoAPI = (activityId: number): VotingActivityInfoResponse => {
  return httpData<VotingActivityInfoResponse>({
    url: `/api/voting/activity/info/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取当前客户投票活动投票机会数据
 * @param activityId 活动编号
 * @returns
 */
export const getVotingActivityCustomerChanceAPI = (activityId: number): VotingActivityChanceResponse => {
  return httpData<VotingActivityChanceResponse>({
    url: `/api/voting/activity/chance/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取投票活动选手排名记录
 * @param activityId 活动编号
 * @returns
 */
export const getVotingActivityPlayerRankingRecordAPI = (
  activityId: number,
): SetsResult<VotingActivityPlayerRankingRecordResponse> => {
  return httpData<SetsResult<VotingActivityPlayerRankingRecordResponse>>({
    url: `/api/voting/activity/player/ranking/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取投票活动选手详情
 * @param playerId 选手编号
 * @returns
 */
export const getVotingActivityPlayerInfoAPI = (playerId: number): VotingActivityPlayerInfoResponse => {
  return httpData<VotingActivityPlayerInfoResponse>({
    url: `/api/voting/activity/player/${playerId}`,
    method: 'GET',
  })
}

/**
 * 参与投票
 * @param data 请求参数
 * @returns
 */
export const involvedActivityVotingAPI = (data: InvolvedActivityVotingRequest): HttpResult<OperateResult> => {
  return http<HttpResult<OperateResult>>({
    url: '/api/voting/activity/involved',
    method: 'POST',
    data,
  })
}

/**
 * 获取投票活动机会包记录
 * @returns
 */
export const getVotingActivityChancePackageRecordAPI = (): SetsResult<VotingActivityChancePackageRecordResponse> => {
  return httpData<SetsResult<VotingActivityChancePackageRecordResponse>>({
    url: '/api/voting/activity/chance/package/records',
    method: 'GET',
  })
}

/**
 * 购买投票活动机会包
 * @param data 请求参数
 * @returns
 */
export const purchaseVotingActivityChancePackageAPI = (
  data: PurchaseVotingActivityChancePackageRequest,
): PrePayOrderResult => {
  return httpData<PrePayOrderResult>({
    url: '/api/voting/activity/purchase/chance/package',
    method: 'POST',
    data,
  })
}
