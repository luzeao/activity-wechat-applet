import { http, httpData } from '@/https'

import { SetsResult, HttpResult } from '@/https/index.d'
import {
  CityInfoResponse,
  OssPolicySignatureRequest,
  OSSPolicySignatureResponse,
  PointInfoRequest,
  SearchSelectorOptionRequest,
  SelectorOptionItemResponse,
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
    url: '/api/component/city/info',
    method: 'GET',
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
