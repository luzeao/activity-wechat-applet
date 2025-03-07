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
