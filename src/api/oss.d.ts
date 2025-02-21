/**
 * 项目文件夹枚举
 */
export enum ProjectFileDirectoryEnums {
  /**
   * 平台机构系统版本宣传图
   */
  AgencyMerchantCBanner = 100,
  /**
   * 平台学员用户头像
   */
  AgencyMerchantCStudentAvatar = 101,
  /**
   * 平台客户用户头像
   */
  AgencyMerchantCAvatar = 100,
  /**
   * 商家机构logo
   */
  AgencyMerchantLogo = 200,

  /**
   * 商家营业执照
   */
  AgencyMerchantLicense = 201,

  /**
   * 商家机构负责人身份证
   */
  AgencyMerchantIDcards = 202,

  /**
   * 商家机构端员工头像
   */
  AgencyStaffAvatar = 203,

  /**
   * 商家机构端发票文件
   */
  AgencyMerchantInvoice = 204,

  /**
   * 商家机构门店报名码
   */
  AgencyMerchantStoreEnrollCode = 205,

  /**
   * 商家机构班级封面图
   */
  AgencyEduTeamCover = 206,

  /**
   * 商家机构课程卡封面图
   */
  AgencyCourseCardCover = 207,

  /**
   * 商家机构端教务学员头像
   */
  AgencyEduStudentAvatar = 208,

  /**
   * 商家机构端教务学员跟进记录文件
   */
  AgencyEduStudentTrackFile = 209,

  /**
   * 商家机构端订单支付凭证
   */
  AgencyEduStudentCardOrder = 210,

  /**
   * 商家机构活动banner图
   */
  AgencyActivityBannerImage = 211,

  /**
   * 商家机构活动内容图
   */
  AgencyActivityContentImage = 212,

  /**
   * 商家机构活动封面图
   */
  AgencyActivityCover = 213,

  /**
   * 商家机构活动背景图
   */
  AgencyActivityBackgroundImage = 214,

  /**
   * 商家机构预览二维码图片
   */
  AgencyActivityPreviewQRCode = 215,

  /**
   * 商家机构活动奖品图
   */
  AgencyActivityAwardImage = 216,

  /**
   * 商家机构活动投票选手头像
   */
  AgencyActivityPlayerAvatar = 217,

  /**
   * 商家机构活动投票选手图片
   */
  AgencyActivityPlayerImage = 218,
}

/**
 * 生成oss直传签名请求参数
 */
export type GeneratePolicySignatureRequest = {
  /**
   * 文件夹名称
   */
  fileDirectory: ProjectFileDirectoryEnums

  /**
   * 空间名称
   */
  fileSuffix: string
}

/**
 * 阿里云对象存储生成直传签名
 */
export type GeneratePolicySignatureResultVo = {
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

/**
 * 阿里云对象存储直传返回值
 */
export type AliOssUploadResult = {
  /**
   * 是否成功
   */
  successful: boolean

  /**
   * 上传文件名称
   */
  fileName: string

  /**
   * 上传文件Key
   */
  fileKey: string
}
