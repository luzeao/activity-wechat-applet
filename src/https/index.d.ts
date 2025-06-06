/**
 * Http返回结果
 */
export interface HttpResult<T> {
  /**
   * 响应Code码
   */
  code: number

  /**
   * 响应消息
   */
  msg: string

  /**
   * 响应数据
   */
  data: T
}

/**
 * 操作状态返回结果
 */
export interface OperateResult {
  /**
   * 操作状态
   */
  state: boolean
}

/**
 * 集合数据返回结果
 */
export interface SetsResult<T> {
  /**
   * 总记录数量
   */
  total: number

  /**
   * 每页显示记录数量
   */
  size: number

  /**
   * 当前页码
   */
  current: number

  /**
   * 页码数量
   */
  pages: number

  /**
   * 是否结束
   */
  finished: boolean

  /**
   * 记录数据
   */
  items: Array<T>

  /**
   * 是否加载
   */
  isLoading?: boolean
}

/**
 * 分页参数
 */
export interface Paging {
  /**
   * 页码
   */
  pageIndex: number

  /**
   * 每页显示条数
   */
  pageSize: number

  /**
   * 排序字段
   */
  sortColumn?: boolean

  /**
   * 是否升序
   */
  asc?: boolean
  /**
   * 搜索关键字
   */
  keyword?: string
}

/**
 * 执行结果
 */
export interface ExecuteResult<T> {
  /**
   * 是否成功
   */
  successful: boolean

  /**
   * 返回消息
   */
  message: string

  /**
   * 返回结果
   */
  data: T
}

/**
 * 执行结果
 */
export interface ExecuteState {
  /**
   * 是否成功
   */
  successful: boolean

  /**
   * 返回消息
   */
  message: string
}

/**
 * 阿里云对象存储直传配置文件
 */
export interface AliOSSUploadOption {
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

  /**
   * 文件
   */
  file: File

  /**
   * 上传进度事件
   * @param event 进度事件
   * @returns
   */
  uploadProgress: (event: ProgressEvent) => void
}

/**
 * 阿里云对象存储直传返回值
 */
export interface AliOssUploadResult {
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

/**
 * 微信支付请求参数(wx.requestPayment)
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
 * 预支付订单结果
 */
export interface PrePayOrderResult {
  /**
   * 是否成功
   */
  successful: boolean

  /**
   * 说明消息
   */
  message: string

  /**
   * 后续的活动编号
   */
  followingActivityId: number

  /**
   * 调用wx.requestPayment发起微信支付请求参数
   */
  paymentRequest: PaymentRequest
}
