import { http } from '@/utils/http'

/**
 * 获取首页banner数据
 * @param data
 * @returns
 */
export const getHomeBannerDataHandle = (data: any) => {
  return http({
    url: '/api/home/banner/records',
    method: 'GET',
    data,
  })
}
