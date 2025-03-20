import { Paging } from '@/https/index.d'
import { AgencyGroupRecordStateEnums } from '@/types/enums.d'

/**
 * 拼团活动详情
 */
export interface GroupBuyingActivityInfoResponse {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 活动状态Code
   */
  activityStateCode: number

  /**
   * 活动状态说明
   */
  activityStateDesc: string

  /**
   * 活动地址
   */
  activityAddress: string

  /**
   * 活动地址经纬度
   */
  activityAddressLng: number

  /**
   * 活动地址经纬度
   */
  activityAddressLat: number

  /**
   * 活动标签
   */
  activityTags: string[]

  /**
   * 原始价格
   */
  originalPrice: number

  /**
   * 活动价格
   */
  activityPrice: number

  /**
   * 拼团成团人数
   */
  requiredQuantity: number

  /**
   * 启用活动倒计时
   */
  enabledActivityCountdown: boolean

  /**
   * 活动结束时间
   */
  endActivityDateTime: string

  /**
   * 是否仅限新人
   */
  onlyNew: boolean

  /**
   * 背景音乐
   */
  backgroundMusic: string

  /**
   * 是否是平台活动
   */
  platformed: boolean

  /**
   * 机构名称
   */
  agencyName: string

  /**
   * 机构Logo
   */
  agencyLogo: string

  /**
   * 门店名称
   */
  storeName: string

  /**
   * 开启推荐达人
   */
  enableRecommendExpert: boolean

  /**
   * 推荐达人渠道
   */
  recommendExpertChannel: number

  /**
   * 活动分享图片
   */
  activitySharePicture: string
  /**
   * 查看记录编号
   */
  viewRecordId: number
}

/**
 * 参与活动客户信息
 */
export interface InvolvedCustomerItem {
  /**
   * 记录编号
   */
  recordId: number

  /**
   * 客户编号
   */
  customerId: number

  /**
   * 客户名称
   */
  customerName: string

  /**
   * 客户头像
   */
  customerAvatar: string
}

/**
 * 拼团活动拼团记录数据
 */
export interface GroupBuyingActivityGroupRecordResponse {
  /**
   * 记录编号
   */
  recordId: number

  /**
   * 活动编号
   */
  activityId: number

  /**
   * 成团人数
   */
  requiredQuantity: number

  /**
   * 剩余名额数量
   */
  remainingQuantity: number

  /**
   * 启用成团倒计时
   */
  enabledValidityCountdown: boolean

  /**
   * 拼团结束时间
   */
  endTime: string

  /**
   * 参与拼团的客户
   */
  involvedCustomerItems: InvolvedCustomerItem[]
}

/**
 * 发起拼团请求参数
 */
export interface InitiateGroupBuyingRecordRequest {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 分享记录编号
   */
  shareRecordId?: number
}

/**
 * 参与拼团请求参数
 */
export interface InvolvedGroupBuyingRecordRequest {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 参团编号
   */
  groupRecordId: number

  /**
   * 分享记录编号
   */
  shareRecordId?: number
}

/**
 * 查询客户拼团活动拼团记录请求参数
 */
export interface SearchCustomerGroupBuyingActivityRecordRequest extends Paging {
  /**
   * 拼团状态
   */
  groupRecordState?: AgencyGroupRecordStateEnums
}

export interface GroupBuyingActivityShareInfoRequest {
  /**
   * 活动id
   */
  activityId: number

  /**
   * 参团编号
   */
  groupRecordId: number

  /**
   * 分享记录编号
   */
  shareRecordId: number
}

/**
 * 客户拼团活动拼团记录
 */
export interface CustomerGroupBuyingActivityRecordResponse {
  /**
   * 记录编号
   */
  recordId: number

  /**
   * 活动编号
   */
  activityId: number

  /**
   * 机构编号
   */
  agencyId: number

  /**
   * 机构名称
   */
  agencyName: string

  /**
   * 机构Logo
   */
  agencyLogo: string

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 活动封面图
   */
  activityCoverPictureUrl: string

  /**
   * 活动地址
   */
  activityAddress: string

  /**
   * 活动地址经度
   */
  activityAddressLng: number

  /**
   * 活动地址纬度
   */
  activityAddressLat: number

  /**
   * 活动价格
   */
  activityPrice: number

  /**
   * 订单金额
   */
  orderAmount: number

  /**
   * 拼团状态码
   */
  groupRecordStateCode: number

  /**
   * 拼团状态说明
   */
  groupRecordStateDesc: string

  /**
   * 参团团成员头像URL
   */
  groupMemberAvatarUrls: string[]
}

/**
 * 客户拼团活动拼团记录
 */
export interface GroupBuyingActivityShareInfoResponse {
  /**
   * 活动分享图片
   */
  activityCoverPictureUrl: string

  /**
   * 活动编号
   */
  activityId: number

  /**
   * 活动价格
   */
  activityPrice: number

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 分享者头像
   */
  avatarUrl: string

  /**
   * 分享者昵称
   */
  customerName: string

  /**
   * 分享团编号
   */
  groupRecordId: number

  /**
   * 原始价格
   */
  originalPrice: number
}
