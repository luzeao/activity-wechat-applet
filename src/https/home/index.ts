import { httpData } from '@/https'
import { SetsResult } from '@/https/index.d'
import { HomeBannerRecordRequest, HomeBannerRecordResponse } from './index.d'

/**
 * 获取首页banner图片记录
 * @returns
 */
export const getHomeBannerRecordAPI = (data: HomeBannerRecordRequest): SetsResult<HomeBannerRecordResponse> => {
  return httpData<SetsResult<HomeBannerRecordResponse>>({
    url: '/api/component/banner/records',
    method: 'GET',
    data,
  })
}
