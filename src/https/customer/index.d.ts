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
