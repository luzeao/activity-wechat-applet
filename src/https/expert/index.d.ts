import { Paging } from '@/https/index.d'
import { ExpertJoinChannelEnums, BillStateEnums } from '@/types/enums.d'

/**
 * 申请加入平台达人请求参数
 */
export interface ApplyJoinMpExpertRequest {
  /**
   * 入驻渠道
   */
  channel: ExpertJoinChannelEnums
}

/**
 * 查询平台活动记录请求参数
 */
export interface SearchMpActivityRecordRequest extends Paging {
  /**
   * 搜索关键字
   */
  keyword?: string

  /**
   * 活动城市编号
   */
  cityId?: number
}

/**
 * 平台活动记录
 */
export interface MpActivityRecordResponse {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 活动类型Code
   */
  activityTypeCode: number

  /**
   * 活动类型说明
   */
  activityTypeDesc: string

  /**
   * 活动封面图Url
   */
  activityCoverPictureUrl: string

  /**
   * 活动价格
   */
  activityPrice: number

  /**
   * 分佣价格
   */
  rebatePrice: number

  /**
   * 省份城市
   */
  provinceCity: string

  /**
   * 能否分享
   */
  canShared: boolean

  /**
   * 分享次数
   */
  shareQuantity: number

  /**
   * 成交次数
   */
  dealQuantity: number

  /**
   * 分享佣金
   */
  shareRebateAmount: number
}

/**
 * 平台活动分享记录
 */
export interface MpActivityShareRecordResponse {
  /**
   * 客户编号
   */
  customerId: number

  /**
   * 客户名称
   */
  customerName: string

  /**
   * 客户头像URL
   */
  customerAvatarUrl: string

  /**
   * 客户最新查看时间
   */
  latestViewTime: string

  /**
   * 是否交易
   */
  transacted: boolean
}

/**
 * 平台达人钱包信息
 */
export interface MpExpertWalletInfoResponse {
  /**
   * 已提现金额
   */
  extractedAmount?: number
  /**
   * 实名账户
   */
  fullName?: string
  /**
   * 达人身份认证状态码
   */
  idCardVerifyStateCode?: number
  /**
   * 达人身份认证状态说明
   */
  idCardVerifyStateDesc?: string
  /**
   * 待提现余额
   */
  pendingAmount?: number
  /**
   * 可提现余额
   */
  usableAmount?: number
  /**
   * 昨日回报
   */
  yesterdayAmount?: number
}

/**
 * 达人每日回报数据
 */
export interface MpExpertDailyRewardItemResponse {
  /**
   * 回报日期
   */
  rewardDate: string

  /**
   * 回报金额
   */
  rewardAmount: number
}

/**
 * 查询达人分佣记录请求参数
 */
export interface SearchMpExpertCommissionRecordRequest extends Paging {
  /**
   * 是否核销
   */
  verified: boolean | null
}

/**
 * 达人分佣记录
 */
export interface MpExpertCommissionRecordResponse {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 活动封面图URL
   */
  activityCoverPictureUrl: string

  /**
   * 订单金额
   */
  orderAmount: number

  /**
   * 下单客户名称
   */
  customerName: string

  /**
   * 下单客户头像URL
   */
  customerAvatarUrl: string

  /**
   * 订单时间
   */
  orderTime: string

  /**
   * 佣金金额
   */
  rebateAmount: number
}

/**
 * 达人实名请求参数
 */
export interface ExpertFullNameRequest {
  /**
   * 实名姓名
   */
  fullName: string
}

/**
 * 申请分佣记录提现请求参数
 */
export interface ApplyWalletWithdrawRewardRequest {
  /**
   * 提现金额
   */
  extractAmount: number
}

/**
 * 商家转账提现结果
 */
export interface MerchantTransferResultResponse {
  /**
   * 是否成功
   */
  successful: boolean

  /**
   * 说明消息
   */
  message: string

  /**
   * 是否已实名
   */
  realName: boolean

  /**
   * 商户应用编号
   */
  appId: string

  /**
   * 商户号
   */
  mchId: string

  /**
   * 交易收款页面信息
   */
  packageInfo: string
}

/**
 * 达人提现结算记录
 */
export interface ExpertRewardSettlementRecordResponse {
  /**
   * 结算记录编号
   */
  recordId: number

  /**
   * 交易备注
   */
  transferRemark: string

  /**
   * 提现金额
   */
  settlementAmount: number

  /**
   * 提现状态Code
   */
  transferStateCode: string

  /**
   * 提现状态描述
   */
  transferStateDesc: string

  /**
   * 提现时间
   */
  extractionTime: string

  /**
   * 到账时间
   */
  arrivalTime: string

  /**
   * 能否确认收款
   */
  confirmReceive: boolean
}

/**
 * 达人提现结算记录
 */
export interface ExpertShareViewRecordResponse {
  /**
   * 客户头像URL
   */
  customerAvatarUrl: string
  /**
   * 客户Id
   */
  customerId: number
  /**
   * 客户名称
   */
  customerName: string
  /**
   * 客户最新查看时间
   */
  latestViewTime: string
  /**
   * 是否交易
   */
  transacted: boolean
}

export interface ExpertShareViewRecordRequest {
  /**
   * 活动编号
   */
  activityId: number
  /**
   * 搜索关键字
   */
  keyword?: string
  /**
   * 页码
   */
  pageIndex: number
  /**
   * 每页条数
   */
  pageSize: number
}

export interface expertIdCardIdentifyRequest {
  /**
   * 图片key
   */
  idcardPictureKey: string
}

export interface expertIdCardFaceIdentifyResponse {
  /**
   * 实名名称
   */
  fullName: string
  /**
   * 性别
   */
  gender: boolean
  /**
   * 图片
   */
  idCardFaceUrl: string
  /**
   * 身份证号码
   */
  idNumber: string
  /**
   * 消息
   */
  message: string
  /**
   * 是否成功
   */
  successful: boolean
}

export interface expertIdCardBadgeIdentifyResponse {
  /**
   * 国徽面图片
   */
  idCardBadgeUrl: string
  /**
   * 消息
   */
  message: string
  /**
   * 是否永久
   */
  permanent: boolean
  /**
   * 是否成功
   */
  successful: boolean
  /**
   * 有效期开始时间
   */
  validFromDate: string
  /**
   * 有效期结束时间
   */
  validToDate: string
}

export interface expertIdCardCertifiedRequest {
  /**
   * 实名名称
   */
  fullName: string
  /**
   * 性别
   */
  gender: boolean
  /**
   * 身份证号码
   */
  idNumber: string
  /**
   * 是否永久
   */
  permanent: boolean
  /**
   * 有效期开始时间
   */
  validFromDate: string
  /**
   * 有效期结束时间
   */
  validToDate: string
}

/**
 * 平台推广活动分享统计概述信息
 */
export interface MpPromotionActivityShareSummaryVo {
  /**
   * 成交次数
   */
  dealQuantity?: number
  /**
   * 分享次数
   */
  shareQuantity?: number
  /**
   * 分享佣金
   */
  shareRebateAmount?: number
}
