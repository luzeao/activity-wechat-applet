import { http } from '@/utils/http'

// 获取全国城市
export const getChinaCity = () => {
  return http({
    url: '/api/component/china/city',
    method: 'GET',
  })
}

// 获取热门城市
export const getPopularCity = () => {
  return http({
    url: '/api/component/popular/city',
    method: 'GET',
  })
}

// 支付
export const getTransferBills = (data: any) => {
  return http({
    url: '/api/activity/transfer/bills',
    method: 'GET',
    data,
  })
}
/**
 * 获取选择器组件数据
 * @param data
 * @returns
 */
export const getSelectOptionsHandle = (data: any) => {
  return http({
    url: '/api/component/selector/options',
    method: 'GET',
    data,
  })
}
