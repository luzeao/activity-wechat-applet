import { httpData } from '@/https'
import { SetsResult, PrePayOrderResult } from '@/https/index.d'
import {
  AgencyPurchasableCoursePackageRecordResponse,
  PurchaseCoursePackageRequest,
  ScanCodeRegisterInfoResponse,
  SearchAgencyPurchasableCoursePackageRecordRequest,
} from './index.d'

/**
 * 获取扫码报名机构相关数据
 * @param storeId 门店编号
 * @returns
 */
export const getScanCodeRegisterInfoAPI = (storeId: number): ScanCodeRegisterInfoResponse => {
  return httpData<ScanCodeRegisterInfoResponse>({
    url: `/api/scan/code/register/agency/info/${storeId}`,
    method: 'GET',
  })
}

/**
 * 获取商家机构可购买的课程包记录
 * @param data 请求参数
 * @returns
 */
export const getAgencyPurchasableCoursePackageRecordAPI = (
  data: SearchAgencyPurchasableCoursePackageRecordRequest,
): SetsResult<AgencyPurchasableCoursePackageRecordResponse> => {
  return httpData<SetsResult<AgencyPurchasableCoursePackageRecordResponse>>({
    url: '/api/scan/code/register/agency/course/package/records',
    method: 'GET',
    data,
  })
}

/**
 * 提交购买课程包
 * @param data 请求参数
 * @returns
 */
export const submitPurchaseCoursePackageAPI = (data: PurchaseCoursePackageRequest): PrePayOrderResult => {
  return httpData<PrePayOrderResult>({
    url: '/api/scan/code/register/purchase/agency/course/package',
    method: 'POST',
    data,
  })
}
