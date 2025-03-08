/**
 * 订单支付状态枚举
 */
export enum PayOrderStateEnums {
  /**
   * 待支付 下了预支付订单 未支付的订单
   */
  PendingPayment = 1,

  /**
   * 已超时 下了预支付订单 超时未支付的订单
   */
  TimeExpired = 2,

  /**
   * 已取消 取消订单支付
   */
  Canceled = 3,

  /**
   * 已支付 下了预支付订单 正常支付的订单
   */
  Paid = 4,
}
