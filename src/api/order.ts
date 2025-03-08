import { http } from '@/utils/http'
// 获取客户中奖记录
export const getTransactionOrder = <T>(orderId: string) => {
  return http<T>({
    url: `/api/customer/transaction/order/${orderId}`,
    method: 'GET',
  })
}

// 获取已选中的商家列表
export const getSelectedMerchantRecords = <T>(orderId: string) => {
  return http<T>({
    url: `/api/customer/transaction/order/selected/merchant/records/${orderId}`,
    method: 'GET',
  })
}
