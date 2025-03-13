import { Paging } from '@/https/index.d'
import { PayOrderStateEnums } from '@/types/enums.d'

/**
 * 检查客户在线状态响应结果
 */
export interface CheckOnlineResultResponse {
  /**
   * 是否在线
   */
  online: boolean
}

/**
 * 登录响应结果
 */
export interface SignInResponse {
  /**
   * 授权绑定的小程序openId
   */
  openId: string

  /**
   * 账户是否绑定了手机号码
   */
  bindMobile: boolean

  /**
   * 账户登录成功的令牌
   */
  token: string
}

/**
 * 绑定微信授权手机号码请求参数
 */
export interface BindMobileRequest {
  /**
   * 绑定手机号码授权Code
   */
  code: string

  /**
   * 当前小程序账户openId
   */
  openId: string
}

/**
 * 客户详情数据响应结果
 */
export interface CustomerInfoResponse {
  /**
   * 客户名称
   */
  customerName: string

  /**
   * 手机号码
   */
  phoneNumber: string

  /**
   * 客户性别 true:男 false:女 null 未知
   */
  gender: boolean

  /**
   * 客户头像Url
   */
  avatarUrl: string

  /**
   * 是否是推广者
   */
  promoter: boolean

  /**
   * 开启推荐达人
   */
  enableRecommendExpert: boolean

  /**
   * 推荐达人渠道
   */
  recommendExpertChannel: number
}

/**
 * 更新客户信息请求参数
 */
export interface UpdateCustomerInfoRequest {
  /**
   * 客户昵称
   */
  nickName?: string

  /**
   * 客户头像文件Key
   */
  avatarKey?: string

  /**
   * 客户性别
   */
  gender?: boolean
}

/**
 * 查询客户交易订单记录请求参数
 */
export interface SearchCustomerTransactionOrderRecordRequest extends Paging {
  /**
   * 订单状态
   */
  orderState?: PayOrderStateEnums
}

/**
 * 客户交易订单记录
 */
export interface CustomerTransactionOrderRecordResponse {
  /**
   * 订单编号
   */
  orderId: string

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
   * 订单主题名称
   */
  orderSubjectName: string

  /**
   * 封面图Url
   */
  coverPictureUrl: string

  /**
   * 订单金额
   */
  orderAmount: number

  /**
   * 订单时间
   */
  orderTime: string

  /**
   * 订单支付过期时间
   */
  paymentExpireTime: string

  /**
   * 交易时间
   */
  transactionTime: string

  /**
   * 订单状态码
   */
  orderStateCode: number

  /**
   * 订单状态说明
   */
  orderStateDesc: string

  /**
   * 是否存在详情
   */
  existedDetails: boolean
}

/**
 * 客户已选活动商家记录
 */
export interface CustomerSelectedActivityMerchantRecordResponse {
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
   * 是否允许联系商家
   */
  allowContact: boolean

  /**
   * 商家联系电话
   */
  phoneNumber: string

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
  storeId: number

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
