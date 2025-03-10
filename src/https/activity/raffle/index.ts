import { httpData } from '@/https'
import { ExecuteResult, SetsResult } from '@/https/index.d'

import {
  CustomerActivityRaffleWinningRecordInfoResponse,
  CustomerActivityRaffleWinningRecordResponse,
  RaffleActivityChanceResponse,
  RaffleActivityInfoResponse,
  RaffleActivityLotteryResultResponse,
  RaffleActivityPrizePoolRecordResponse,
  RaffleActivityWinningRecordResponse,
  SearchCustomerActivityRaffleWinningRecordRequest,
} from './index.d'

/**
 * 获取抽奖活动详情
 * @param activityId 活动编号
 * @returns
 */
export const getRaffleActivityInfoAPI = (activityId: number): RaffleActivityInfoResponse => {
  return httpData<RaffleActivityInfoResponse>({
    url: `/api/raffle/activity/info/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取抽奖活动奖品池记录
 * @param activityId 活动编号
 * @returns
 */
export const getRaffleActivityPrizePoolRecordAPI = (
  activityId: number,
): SetsResult<RaffleActivityPrizePoolRecordResponse> => {
  return httpData<SetsResult<RaffleActivityPrizePoolRecordResponse>>({
    url: `/api/raffle/activity/prize/poll/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取抽奖活动中奖记录
 * @param activityId 活动编号
 * @returns
 */
export const getRaffleActivityWinningRecordAPI = (
  activityId: number,
): SetsResult<RaffleActivityWinningRecordResponse> => {
  return httpData<SetsResult<RaffleActivityWinningRecordResponse>>({
    url: `/api/raffle/activity/winning/records/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取抽奖活动机会数据
 * @param activityId 活动编号
 * @returns
 */
export const getRaffleActivityChanceAPI = (activityId: number | string): RaffleActivityChanceResponse => {
  return httpData<RaffleActivityChanceResponse>({
    url: `/api/raffle/activity/chance/${activityId}`,
    method: 'GET',
  })
}

/**
 * 参与抽奖
 * @param activityId 活动编号
 * @returns
 */
export const involvedPrizeDrawAPI = (activityId: number): ExecuteResult<RaffleActivityLotteryResultResponse> => {
  return httpData<ExecuteResult<RaffleActivityLotteryResultResponse>>({
    url: `/api/raffle/activity/involved/${activityId}`,
    method: 'POST',
  })
}

/**
 * 获取客户抽奖活动中奖记录
 * @param data 请求参数
 * @returns
 */
export const getCustomerActivityRaffleWinningRecordAPI = (
  data: SearchCustomerActivityRaffleWinningRecordRequest,
): SetsResult<CustomerActivityRaffleWinningRecordResponse> => {
  return httpData<SetsResult<CustomerActivityRaffleWinningRecordResponse>>({
    url: '/api/raffle/activity/customer/winning/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取客户抽奖活动中奖记录详情
 * @param recordId 中奖记录编号
 * @returns
 */
export const getCustomerActivityRaffleWinningRecordInfoAPI = (
  recordId: number,
): CustomerActivityRaffleWinningRecordInfoResponse => {
  return httpData<CustomerActivityRaffleWinningRecordInfoResponse>({
    url: `/api/raffle/activity/customer/winning/record/${recordId}`,
    method: 'GET',
  })
}
