import { httpData } from '@/https'
import { SetsResult } from '@/https/index.d'
import { HomeBannerRecordResponse } from './index.d'

/**
 * 获取首页banner图片记录
 * @returns
 */
export const getHomeBannerRecordAPI = (): SetsResult<HomeBannerRecordResponse> => {
  return httpData<SetsResult<HomeBannerRecordResponse>>({
    url: '/api/home/banner/records',
    method: 'GET',
  })
}
