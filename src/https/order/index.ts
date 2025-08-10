import { httpData } from '@/https'
import { ExecuteState, SetsResult } from '@/https/index.d'
import {
  ActivityCustomerOrderInfoVo,
  ActivityCustomerOrderProductVerifierInfoVo,
  ActivityCustomerOrderRecordVo,
  ActivityCustomerOrderSelectedMerchantRecordVo,
  PaymentRequest,
  RefoundOrderInfoVo,
  SearchOrderRecordRequest,
} from './index.d'

/**
 * 活动客户自助核销商品订单记录
 * @orderId 订单ID
 * @returns
 */
export const selfVerifyOrderAPI = (orderId: string): ExecuteState => {
  return httpData<ExecuteState>({
    url: `/api/activity/customer/order/self/verify/${orderId}`,
    method: 'PUT',
  })
}

/**
 * 取消活动客户待支付订单
 * @orderId 订单ID
 * @returns
 */
export const closeOrderAPI = (orderId: string): ExecuteState => {
  return httpData<ExecuteState>({
    url: `/api/activity/customer/order/close/${orderId}`,
    method: 'POST',
  })
}

/**
 * 获取活动客户订单记录
 * @data 查询参数
 * @returns
 */
export const getOrderRecordAPI = (data: SearchOrderRecordRequest): SetsResult<ActivityCustomerOrderRecordVo> => {
  return httpData<SetsResult<ActivityCustomerOrderRecordVo>>({
    url: `/api/activity/customer/orders`,
    method: 'GET',
    data,
  })
}

/**
 * 获取活动客户订单详情
 * @orderId 订单ID
 * @returns
 */
export const getOrderDetailAPI = (orderId: string): ActivityCustomerOrderInfoVo => {
  return httpData<ActivityCustomerOrderInfoVo>({
    url: `/api/activity/customer/order/${orderId}`,
    method: 'GET',
  })
}

/**
 * 删除活动客户订单
 * @orderId 订单ID
 * @returns
 */
export const deleteOrderAPI = (orderId: string): ExecuteState => {
  return httpData<ExecuteState>({
    url: `/api/activity/customer/order/${orderId}`,
    method: 'DELETE',
  })
}

/**
 * 获取活动客户订单商品核销信息
 * @orderId 订单ID
 * @returns
 */
export const getOrderVerifierInfoAPI = (orderId: string): ActivityCustomerOrderProductVerifierInfoVo => {
  return httpData<ActivityCustomerOrderProductVerifierInfoVo>({
    url: `/api/activity/customer/order/verifier/${orderId}`,
    method: 'GET',
  })
}

/**
 * 获取活动客户预支付订单信息
 * @orderId 订单ID
 * @returns
 */
export const getOrderPrePayInfoAPI = (orderId: string): PaymentRequest => {
  return httpData<PaymentRequest>({
    url: `/api/activity/customer/order/payment/${orderId}`,
    method: 'GET',
  })
}

/**
 * 获取活动客户订单已选商户记录
 * @orderId 订单ID
 * @returns
 */
export const getOrderSelectedMerchantRecordAPI = (
  orderId: string,
): SetsResult<ActivityCustomerOrderSelectedMerchantRecordVo> => {
  return httpData<SetsResult<ActivityCustomerOrderSelectedMerchantRecordVo>>({
    url: `/api/activity/customer/order/merchants/${orderId}`,
    method: 'GET',
  })
}

/**
 * 获取订单退款信息
 */
export const getOrderRefundInfoAPI = (orderId: string): RefoundOrderInfoVo => {
  return httpData<RefoundOrderInfoVo>({
    url: `/api/activity/customer/order/refound/${orderId}`,
    method: 'GET',
  })
}

/**
 * 提交订单退款申请
 */
export const submitOrderRefundAPI = (data: { orderId: string; refundReason: string }): ExecuteState => {
  return httpData<ExecuteState>({
    url: `/api/activity/customer/order/apply/refound`,
    method: 'POST',
    data,
  })
}

/**
 * 撤销售后订单
 */
export const cancelOrderRefundAPI = (orderId: string): ExecuteState => {
  return httpData<ExecuteState>({
    url: `/api/activity/customer/order/revoke/refound/${orderId}`,
    method: 'POST',
  })
}

/**
 *  获取订单联系商家手机号
 */
export const getOrderContactMerchantPhoneAPI = (orderId: string): string => {
  return httpData<string>({
    url: `/api/activity/customer/order/merchant/contact/info/${orderId}`,
    method: 'GET',
  })
}
