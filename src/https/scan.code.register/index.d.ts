import { AgencyCoursePackageTypeEnums } from '@/types/enums.d'

/**
 * 扫码报名机构相关数据
 */
export interface ScanCodeRegisterInfoResponse {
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
   * 机构课程卡类型
   */
  agencyCoursePackageTypes: AgencyCoursePackageTypeEnums[]
}

/**
 * 查询商家活动课程卡表记录请求参数
 */
export interface SearchAgencyPurchasableCoursePackageRecordRequest {
  /**
   * 商家机构编号
   */
  agencyId: number

  /**
   * 商家门店编号
   */
  storeId: number

  /**
   * 商家课程卡包类型
   */
  coursePackageType?: AgencyCoursePackageTypeEnums
}

/**
 * 机构可购买课程包记录
 */
export interface AgencyPurchasableCoursePackageRecordResponse {
  /**
   * 课程包编号
   */
  coursePackageId: number

  /**
   * 课程包名称
   */
  coursePackageName: string

  /**
   * 课程包封面图Url
   */
  coursePackageCoverPictureUrl: string

  /**
   * 课程包类型Code
   */
  coursePackageTypeCode: number

  /**
   * 课程包类型描述
   */
  coursePackageTypeDesc: string

  /**
   * 课程包支持类目
   */
  industryCategoryNames: string[]

  /**
   * 课程包支持门店
   */
  storeNames: string[]

  /**
   * 课程包价格
   */
  coursePackagePrice: number

  /**
   * 课程包课时
   */
  coursePackageClassTimes: number

  /**
   * 课程包有效时长(天)
   */
  validDuration: number
}

/**
 * 购买课程包请求参数
 */
export interface PurchaseCoursePackageRequest {
  /**
   * 商家门店编号
   */
  storeId: number

  /**
   * 课程包编号
   */
  coursePackageId: number
}
