import { SelectorTypeEnums, ProjectFileDirectoryEnums } from '@/types/enums.d'

/**
 * 获取选择器组件数据请求参数
 */
export interface SearchSelectorOptionRequest {
  /**
   * 选择器数据类型
   */
  selectorType: SelectorTypeEnums

  /**
   * 城市编号
   */
  cityIds?: number[]
}

/**
 * 选择器组件数据
 */
export interface SelectorOptionItemResponse {
  /**
   * 主键KeyId
   */
  keyId: string | number

  /**
   * 值
   */
  value: string

  /**
   * 是否禁用
   */
  disabled: boolean

  /**
   * 子集
   */
  children: SelectorOptionItemResponse[]
}

/**
 * 坐标点信息
 */
export interface PointInfoRequest {
  /**
   * 坐标点经度
   */
  lng: number

  /**
   * 坐标点纬度
   */
  lat: number
}

/**
 * 城市信息数据
 */
export interface CityInfoResponse {
  /**
   * 城市编号
   */
  cityId: number

  /**
   * 城市名称
   */
  cityName: string
}

/**
 * 生成对象存储上传策略签名数据请求参数
 */
export interface OssPolicySignatureRequest {
  /**
   * 保存文件夹
   */
  fileDirectory: ProjectFileDirectoryEnums

  /**
   * 文件后缀
   */
  fileSuffix: string
}

/**
 * 对象存储上传策略签名结果
 */
export interface OSSPolicySignatureResponse {
  /**
   * 权限编号
   */
  accessId: string

  /**
   * 上传域名
   */
  host: string

  /**
   * 权限策略
   */
  policy: string

  /**
   * 签名
   */
  signature: string

  /**
   * 文件Key
   */
  fileKey: string
}
