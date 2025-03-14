import { Paging, PaymentRequest } from '@/https/index.d'

/**
 * 查询机构活动记录请求参数
 */
export interface SearchAgencyActivityRecordRequest extends Paging {
  /**
   * 搜索关键字
   */
  keyword?: string

  /**
   * 所属城市编号
   */
  cityId?: number

  /**
   * 客户地理位置经度
   */
  lng?: number

  /**
   * 客户地理位置纬度
   */
  lat?: number
}

/**
 * 机构活动记录
 */
export interface AgencyActivityRecordResponse {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 活动时间
   */
  activityDateTime: string

  /**
   * 活动地址
   */
  activityAddress: string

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
   * 活动标签
   */
  activityTags: string[]

  /**
   * 所属商家名称
   */
  agencyName: string

  /**
   * 活动所属门店名称
   */
  storeName: string

  /**
   * 活动价格
   */
  activityPrice: number

  /**
   * 原始价格
   */
  originalPrice: number

  /**
   * 地理距离
   */
  distance: string
}

/**
 * 活动图片记录数据
 */
export interface ActivityPictureRecordResponse {
  /**
   * 图片编号
   */
  pictureId: number

  /**
   * 活动编号
   */
  activityId: number

  /**
   * 图片文件Url
   */
  pictureUrl: string

  /**
   * 排序号
   */
  sort: number
}

/**
 * 查询活动商户记录请求参数
 */
export interface SearchActivityMerchantRecordRequest {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 搜索关键字
   */
  keyword?: string

  /**
   * 一级行业类目
   */
  primaryIndustryCategoryId?: number

  /**
   * 行业类目
   */
  industryCategoryIds?: number[]

  /**
   * 行政区县
   */
  districtIds?: number[]

  /**
   * 所属商圈记录编号
   */
  businessRecordIds?: number[]
}

/**
 * 活动商户记录
 */
export interface ActivityMerchantRecordResponse {
  /**
   * 商家机构编号
   */
  agencyId: number

  /**
   * 商家机构名称
   */
  agencyName: string

  /**
   * 商家机构Logo
   */
  agencyLogoUrl: string

  /**
   * 行业类目
   */
  industryCategoryNames: string[]

  /**
   * 适龄年龄段-最小年龄
   */
  childMinAge: number

  /**
   * 适龄年龄段-最大年龄
   */
  childMaxAge: number

  /**
   * 单节课程时长
   */
  singleCourseDuration: number

  /**
   * 课程数量
   */
  courseQuantity: number

  /**
   * 门店编号
   */
  storeId: string

  /**
   * 门店名称
   */
  storeName: string

  /**
   * 所属商圈名称
   */
  businessDistrictName: string

  /**
   * 门店地址
   */
  storeAddress: string

  /**
   * 是否存在详情数据
   */
  existedDetails: boolean
}

/**
 * 活动分享记录结果
 */
export interface ActivityShareRecordResultResponse {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 活动封面图Url
   */
  activityCoverPictureUrl: string

  /**
   * 分享记录编号
   */
  shareRecordId: number

  /**
   * 分享页面路径
   */
  sharePagePath: string

  /**
   * 分享活动二维码图片URL
   */
  shareActivityQRCodePictureUrl: string
}

/**
 * 活动详情页二维码场景值信息
 */
export interface ActivityQRCodeSceneInfoResponse {
  /**
   * 场景记录值
   */
  recordId: number

  /**
   * 小程序页面路径
   */
  pagePath: string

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
   * 活动类型描述
   */
  activityTypeDesc: string

  /**
   * 分享记录编号
   */
  shareRecordId: number

  /**
   * 小程序环境
   */
  envVersion: string
}

/**
 * 活动商户详情
 */
export interface ActivityMerchantInfoResponse {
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
   * 宣传封面图
   */
  publicityCoverPictureUrl: string

  /**
   * 宣传图册
   */
  publicityPictureUrls: string[]
  /**
   * 商家联系电话
   */
  phoneNumber: string
}

/**
 * 查询活动商户门店记录请求参数
 */
export interface SearchActivityMerchantStoreRecordRequest {
  /**
   * 商家机构编号
   */
  agencyId: number

  /**
   * 客户地理位置经度
   */
  lng?: number

  /**
   * 客户地理位置纬度
   */
  lat?: number
}

/**
 * 活动商户门店记录数据
 */
export interface ActivityMerchantStoreRecordResponse {
  /**
   * 门店编号
   */
  storeId: number

  /**
   * 门店名称
   */
  storeName: string

  /**
   * 门店地址
   */
  storeAddress: string

  /**
   * 地理距离
   */
  distance: string
}
