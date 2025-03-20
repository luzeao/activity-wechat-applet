import { Paging } from '@/https/index.d'
import { ActivityStateEnums } from '@/types/enums.d'

/**
 * 报名活动详情
 */
export interface RegistrationActivityInfoResponse {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 活动开始日期
   */
  startActivityDate: string

  /**
   * 活动结束日期
   */
  endActivityDate: string

  /**
   * 活动日期
   */
  activityDate: string

  /**
   * 活动城市编号
   */
  cityId: number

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
   * 所属门店名称
   */
  storeName: string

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
   * 活动状态Code
   */
  activityStateCode: number

  /**
   * 活动状态说明
   */
  activityStateDesc: string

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
   * 活动报名截止时间
   */
  deadlineTime: string

  /**
   * 是否限制报名人数
   */
  limitedQuota: boolean

  /**
   * 报名名额
   */
  activityQuota: number

  /**
   * 名额是否已满
   */
  quoteFull: boolean

  /**
   * 活动允许重复报名
   */
  allowDuplicate: boolean

  /**
   * 活动负责人
   */
  activityDirector: string

  /**
   * 活动负责人联系电话
   */
  directorPhoneNumber: string

  /**
   * 是否仅限新人
   */
  onlyNew: boolean

  /**
   * 背景音乐
   */
  backgroundMusic: string

  /**
   * 是否是可选商家模式
   */
  isOptionalMerchant: boolean

  /**
   * 用户可选商户数量
   */
  optionalMerchantQuantity: number

  /**
   * 商户课程数量
   */
  merchantCourseQuantity: number

  /**
   * 开启推荐达人
   */
  enableRecommendExpert: boolean

  /**
   * 推荐达人渠道
   */
  recommendExpertChannel: number

  /**
   * 是否已截止报名
   */
  closedRegistration: boolean

  /**
   * 是否可以报名
   */
  canRegistration: boolean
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
 * 参与活动报名请求参数
 */
export interface InvolvedActivityRegistrationRequest {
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
 * 可选商户记录
 */
export interface OptionalMerchantItem {
  /**
   * 商户机构编号
   */
  agencyId: number

  /**
   * 商户门店编号
   */
  storeId: number
}

/**
 * 可选商户报名请求参数
 */
export interface OptionalMerchantActivityRegistrationRequest {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 可选商户
   */
  businessItems: OptionalMerchantItem[]

  /**
   * 分享记录编号
   */
  shareRecordId?: number
}

/**
 * 查询客户活动报名记录请求参数
 */
export interface SearchCustomerActivityRegistrationRecordRequest extends Paging {
  /**
   * 活动状态
   */
  activityState: ActivityStateEnums
}

/**
 * 客户活动报名记录
 */
export interface CustomerActivityRegistrationRecordResponse {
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
   * 活动日期时间
   */
  activityDateTime: string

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
   * 活动报名价格
   */
  registrationFee: number

  /**
   * 订单金额
   */
  orderAmount: number

  /**
   * 活动状态Code
   */
  activityStateCode: number

  /**
   * 活动状态
   */
  activityState: string
}
