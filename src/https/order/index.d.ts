import { OrderRefundStateEnums, OrderStateEnums } from '@/types/enums.d'

export interface SearchOrderRecordRequest {
  /**
   * 活动编号
   */
  activityId?: string
  /**
   * 订单状态-枚举值:<br/>1:待支付<br/>2:已超时<br/>3:已取消<br/>4:已支付<br/>5:已核销<br/>6:售后中<br/>7:已退款
   */
  orderState: OrderStateEnums
  /**
   * 页码
   */
  pageIndex: number
  /**
   * 每页显示条数
   */
  pageSize: number
}

/**
 * 活动客户订单记录
 */
export interface ActivityCustomerOrderRecordVo {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 活动标题
   */
  activityTitle: string
  /**
   * 订单金额
   */
  orderAmount: number
  /**
   * 订单编号
   */
  orderId: string
  /**
   * 订单状态码
   */
  orderStateCode: OrderStateEnums
  /**
   * 订单状态说明
   */
  orderStateDesc: string
  /**
   * 订单时间
   */
  orderTime: string
  /**
   * 订单支付过期时间
   */
  paymentExpireTime: string
  /**
   * 是否是平台活动
   */
  platformed: boolean
  /**
   * 商品封面图
   */
  productCoverPicture: string
  /**
   * 商品编号
   */
  productId: string
  /**
   * 商品名称
   */
  productName: string
  /**
   * 交易时间
   */
  transactionTime: string
  /**
   * 核销时间
   */
  verificationTime: string
}

/**
 * 活动客户订单详情
 */
export interface ActivityCustomerOrderInfoVo extends ActivityCustomerOrderRecordVo {
  /**
   * 核销人
   */
  verifierName: string
  /**
   * 是否免费订单
   */
  isFree: boolean
}

/**
 * 活动客户订单商品核销详情
 */
export interface ActivityCustomerOrderProductVerifierInfoVo {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 活动标题
   */
  activityTitle: string
  /**
   * 订单金额
   */
  orderAmount: number
  /**
   * 订单编号
   */
  orderId: string
  /**
   * 订单状态码
   */
  orderStateCode: number
  /**
   * 订单状态说明
   */
  orderStateDesc: string
  /**
   * 订单时间
   */
  orderTime: Date
  /**
   * 是否是平台活动
   */
  platformed: boolean
  /**
   * 商品封面图
   */
  productCoverPicture: string
  /**
   * 商品编号
   */
  productId: string
  /**
   * 商品名称
   */
  productName: string
  /**
   * 核销码
   */
  verificationCode: string
  /**
   * 核销时间
   */
  verificationTime: Date
  /**
   * 是否核销
   */
  verified: boolean
  /**
   * 核销者名称
   */
  verifierName: string
  /**
   * 交易时间
   */
  transactionTime: string
}

/**
 * 预支付接口返回值
 */
export interface PaymentRequest {
  /**
   * 时间戳，标准北京时间，时区为东八区，自1970年1月1日 0点0分0秒以来的秒数。注意：部分系统取到的值为毫秒级，需要转换成秒(10位数字)。
   */
  timeStamp: string

  /**
   * 随机字符串，不长于32位。
   */
  nonceStr: string

  /**
   * 预支付订单编号
   */
  prepaymentId: string

  /**
   * 小程序下单接口返回的prepay_id参数值，提交格式如：prepay_id=***
   */
  prepayPackage: string

  /**
   * 签名类型，默认为RSA，仅支持RSA。
   */
  signType: string

  /**
   * 签名，使用字段AppID、timeStamp、nonceStr、package计算得出的签名值
   */
  paySign: string
}

/**
 * 活动客户订单已选商户记录
 */
export interface ActivityCustomerOrderSelectedMerchantRecordVo {
  /**
   * 年龄段
   */
  ageRange: string
  /**
   * 是否允许联系商家
   */
  allowContact: boolean
  /**
   * 商圈名称
   */
  businessDistrictName: string
  /**
   * 课程数量
   */
  courseQuantity: number
  /**
   * 是否存在详情数据
   */
  existedDetails: boolean
  /**
   * 服务类目
   */
  industryCategoryNames: string[]
  /**
   * 商户编号
   */
  merchantId: string
  /**
   * 商户名称
   */
  merchantName: string
  /**
   * 商家联系电话
   */
  phoneNumber: string
  /**
   * 单节课程时长
   */
  singleCourseDuration: number
  /**
   * 门店地址
   */
  storeAddress: string
  /**
   * 门店编号
   */
  storeId: string
  /**
   * 门店名称
   */
  storeName: string
}
/**
 * 退款订单详情
 */
export interface RefundOrderInfoVo {
  /**
   * 退款记录编号
   */
  orderId?: string
  /**
   * 退款金额
   */
  refundAmount?: number
  /**
   * 退款渠道
   */
  refundChannel?: string
  /**
   * 退款原因
   */
  refundReason?: string
  /**
   * 退款状态码
   */
  refundStateCode?: OrderRefundStateEnums

  /**
   * 退款状态描述
   */
  refundStateDesc?: string
  /**
   * 退款处理时间
   */
  refundTime?: string
  /**
   * 拒绝原因
   */
  rejectReason?: string
  /**
   * 退款成功时间
   */
  successTime?: string

  /**
   * 入账账户
   */
  userReceivedAccount?: string
}
