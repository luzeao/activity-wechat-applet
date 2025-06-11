import { httpData } from '@/https'

import { SetsResult, HttpResult, ExecuteResult } from '@/https/index.d'
import {
  AccountSummaryInfoVo,
  CityInfoResponse,
  OssPolicySignatureRequest,
  OSSPolicySignatureResponse,
  PointInfoRequest,
  SearchSelectorOptionRequest,
  SelectorOptionItemResponse,
  SettledCityServiceRecordVo,
} from './index.d'

/**
 * 获取选择器组件数据
 * @param data 请求参数
 * @returns
 */
export const getSelectorOptionsAPI = (data: SearchSelectorOptionRequest): SetsResult<SelectorOptionItemResponse> => {
  return httpData<SetsResult<SelectorOptionItemResponse>>({
    url: '/api/component/selector/options',
    method: 'GET',
    data,
  })
}

/**
 * 根据坐标获取所属城市信息
 * @param data 请求参数
 * @returns
 */
export const getCityInfoByPointAPI = (data: PointInfoRequest): CityInfoResponse => {
  return httpData<CityInfoResponse>({
    url: '/api/component/city/point',
    method: 'POST',
    data,
  })
}

/**
 * 生成OSS直传策略签名
 * @param data
 * @returns
 */
export const generatePolicySignatureAPI = (data: OssPolicySignatureRequest): OSSPolicySignatureResponse => {
  return httpData<OSSPolicySignatureResponse>({
    url: '/api/component/oss/generate/policy/signature',
    method: 'POST',
    data,
  })
}

/**
 * 获取入驻城市客服记录
 * @param data 请求参数
 * @returns
 */
export const getSettledCityServicesAPI = (data: { cityId: string }): SetsResult<SettledCityServiceRecordVo> => {
  return httpData<SetsResult<SettledCityServiceRecordVo>>({
    url: '/api/component/settled/city/services',
    method: 'GET',
    data,
  })
}

/**
 * 获取入驻城市客服二维码
 * @param data 请求参数
 * @returns
 */
export const getSettledCityServiceQrcodeAPI = (cityId: string): HttpResult<string> => {
  return httpData<HttpResult<string>>({
    url: `/api/component/settled/city/service/qrcode/${cityId}`,
    method: 'GET',
  })
}

/**
 * 获取个人中心统计概述信息
 * @returns
 */
export const getAccountSummaryInfoAPI = (): AccountSummaryInfoVo => {
  return httpData<AccountSummaryInfoVo>({
    url: `/api/component/account/summary/info`,
    method: 'GET',
  })
}
