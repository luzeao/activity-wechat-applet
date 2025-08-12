import { Paging, PaymentRequest } from '@/https/index.d'
import { OrderStateEnums } from '@/types/enums.d'

/**
 * 查询机构活动记录请求参数
 */
export interface SearchAgencyActivityRecordRequest extends Paging {
  /**
   * 搜索关键字
   */
  keyword: string

  /**
   * 所属城市编号
   */
  cityId: string

  /**
   * 客户地理位置经度
   */
  lng: number

  /**
   * 客户地理位置纬度
   */
  lat: number
}

/**
 * 机构活动记录
 */
export interface AgencyActivityRecordResponse {
  /**
   * 活动封面图Url
   */
  activityCoverPictureUrl: string
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 活动价格
   */
  activityPrice: number
  /**
   * 活动标题
   */
  activityTitle: string
  /**
   * 城市名称
   */
  cityNames: string[]
  /**
   * 地理距离
   */
  distance: string
  /**
   * 所属商家名称
   */
  merchantName: string
  /**
   * 是否是平台活动
   */
  platformed: number
  /**
   * 所属门店名称
   */
  storeName: string
}

/**
 * 活动购买记录
 */
export interface ActivityPurchaseRecordVo {
  /**
   * 下单客户头像
   */
  avatarUrl: string
  /**
   * 下单客户编号
   */
  customerId: string
  /**
   * 下单客户名称
   */
  customerName: string
  /**
   * 订单金额
   */
  orderAmount: number
  /**
   * 订单编号
   */
  orderId: string
  /**
   * 订单时间
   */
  orderTime: string
}

/**
 * 活动商品阶梯拼团记录
 */
export interface ActivityProductStagedGroupRecordVo {
  /**
   * 拼团价格
   */
  groupPrice: number
  /**
   * 满团人数
   */
  requiredQuantity: number
  /**
   * 阶梯说明
   */
  stagedDescription: string
  /**
   * 阶梯编号
   */
  stagedId: string
}

/**
 * 活动商品记录数据
 */
export interface ActivityProductRecordVo {
  /**
   * 活动价
   */
  activityPrice: number
  /**
   * 按钮文案
   */
  buttonText: string
  /**
   * 是否开启普通拼团
   */
  generalGroupEnabled: boolean
  /**
   * 普通拼团价格
   */
  generalGroupPrice: number
  /**
   * 普通拼团成团人数
   */
  generalGroupRequiredQuantity: number
  /**
   * 原价
   */
  originPrice: number
  /**
   * 是否显示原价
   */
  originPriceVisible: boolean
  /**
   * 商品封面图
   */
  productCoverPicture: string
  /**
   * 是否启用商品详情图
   */
  productDetailPictureEnabled: boolean
  /**
   * 商品编号
   */
  productId: string
  /**
   * 商品名称
   */
  productName: string
  /**
   * 是否开启单独购买
   */
  separatePurchaseEnabled: boolean
  /**
   * 单独购买金额
   */
  separatePurchasePrice: number
  /**
   * 是否开启阶梯拼团
   */
  stagedDescriptionEnabled: boolean
  /**
   * 是否开启阶梯拼团
   */
  stagedGroupEnabled: boolean
  /**
   * 阶梯拼团记录
   */
  stagedGroupRecords: ActivityProductStagedGroupRecordVo[]
  /**
   * 是否开启拼团配置
   */
  groupBuyingEnabled: boolean
}

/**
 * 活动商品详情图片记录
 */
export interface ActivityProductDetailPictureVo {
  /**
   * 图片编号
   */
  pictureId: string
  /**
   * 图片文件
   */
  pictureUrl: string
  /**
   * 排序号
   */
  sort: number
}

/**
 * 活动围观区域数据
 */
export interface ActivityProcessInfoVo {
  /**
   * 浏览数量
   */
  browseQuantity: number
  /**
   * 已抽奖数量
   */
  lotteryQuantity: string
  /**
   * 围观客户头像URL
   */
  processAvatarUrls: string[]
  /**
   * 已报名数量
   */
  registeredQuantity: number
  /**
   * 分享数量
   */
  shareQuantity: string
}

/**
 * 活动导航栏数据
 */
export interface ActivityNavigationBarInfoVo {
  /**
   * 浏览客户头像
   */
  browseCustomerAvatarUrls: string[]
  /**
   * 浏览数量
   */
  browseQuantity: number
}

/**
 * 活动商户门店记录
 */
export interface ActivityMerchantStoreRecordVo {
  /**
   * 中国行政区域名称
   */
  chinaRegionName: string
  /**
   * 地理距离
   */
  distance: string
  /**
   * 商户编号
   */
  merchantId: string
  /**
   * 商户Logo
   */
  merchantLogo: string
  /**
   * 商户名称
   */
  merchantName: string
  /**
   * 门店地址
   */
  storeAddress: string
  /**
   * 门店编号
   */
  storeId: string
  /**
   * 门店地址纬度
   */
  storeLat: number
  /**
   * 门店地址经度
   */
  storeLng: number
  /**
   * 门店名称
   */
  storeName: string
  /**
   * 门店客服联系电话
   */
  storeServiceMobile: string
  /**
   * 门店客服名称
   */
  storeServiceName: string
  /**
   * 门店客服二维码
   */
  storeServiceQRCode: string
  /**
   * 门店类目
   */
  industryCategoryNames: string[]
  /**
   * 年龄段
   */
  ageRange: string
}

/**
 * 活动抽奖中奖记录
 */
export interface ActivityLotteryWinningRecordVo {
  /**
   * 中奖客户编号
   */
  customerId: string
  /**
   * 中奖客户名称
   */
  customerName: string
  /**
   * 中奖奖品编号
   */
  prizeId: string
  /**
   * 中奖奖品名称
   */
  prizeName: string
  /**
   * 中奖记录编号
   */
  recordId: string
  /**
   * 中奖时间
   */
  winningTime: string
}

/**
 * 活动抽奖奖品记录
 */
export interface ActivityLotteryPrizeRecordVo {
  /**
   * 奖品主图
   */
  prizeCoverPicture: string
  /**
   * 奖品编号
   */
  prizeId: string
  /**
   * 奖品名称
   */
  prizeName: string
  /**
   * 排序号
   */
  sort: number
}

/**
 * 活动开团记录
 */
export interface ActivityGroupRecordVo {
  /**
   * 当前人数
   */
  currentQuantity: number
  /**
   * 团记录编号
   */
  groupId: string
  /**
   * 团成员记录
   */
  groupMembers: ActivityGroupMemberItem[]
  /**
   * 团状态码
   */
  groupStateCode: number
  /**
   * 团状态说明
   */
  groupStateDesc: string
  /**
   * 满团人数
   */
  requiredQuantity: number
}

/**
 * 活动团成员记录
 */
export interface ActivityGroupMemberItem {
  /**
   * 成员客户头像
   */
  avatarUrl: string
  /**
   * 成员客户编号
   */
  customerId: string
  /**
   * 成员客户名称
   */
  customerName: string
}

/**
 * 活动内容记录
 */
export interface ActivityContentRecordVo {
  /**
   * 内容文本
   */
  content: string
  /**
   * 内容类型码
   */
  contentTypeCode: number
  /**
   * 内容类型说明
   */
  contentTypeDesc: string
  /**
   * 主图URL
   */
  mainPictureUrl: string
  /**
   * 内容记录编号
   */
  recordId: string
  /**
   * 次图URL
   */
  secondaryPictureUrl: string
  /**
   * 标题内容
   */
  titleContent: string
  /**
   * 标题字体大小
   */
  titleFontSize: number
  /**
   * 标题模版背景图
   */
  titleModulePictureUrl: string
}

/**
 * 活动基本配置信息
 */
export interface ActivityBasicInfoVo {
  /**
   * 是否启用活动结束倒计时
   */
  activityEndCountdownEnabled: boolean
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 是否启用活动开始倒计时
   */
  activityStartCountdownEnabled: boolean
  /**
   * 活动标题
   */
  activityTitle: string
  /**
   * 是否启用活动标题
   */
  activityTitleEnabled: boolean
  /**
   * 活动标题字体颜色
   */
  activityTitleFontColor: string
  /**
   * 活动标题字体大小
   */
  activityTitleFontSize: number
  /**
   * 活动背景颜色
   */
  backgroundColor: string
  /**
   * 活动背景音乐URL
   */
  backgroundMusicUrl: string
  /**
   * 是否启用头图配置
   */
  bannerEnabled: boolean
  /**
   * 是否启用弹幕
   */
  barrageEnabled: boolean
  /**
   * 是否启用活动内容配置
   */
  contentEnabled: boolean
  /**
   * 活动倒计时背景颜色
   */
  countdownBackgroundColor: string
  /**
   * 活动倒计时字体颜色
   */
  countdownFontColor: string
  /**
   * 活动结束时间
   */
  endActivityDate: string
  /**
   * 是否显示开团记录
   */
  groupRecordEnabled: boolean
  /**
   * 是否启用信息收集配置
   */
  informationEnabled: boolean
  /**
   * 是否启用抽奖配置
   */
  lotteryEnabled: boolean
  /**
   * 抽奖模块编号
   */
  lotteryModuleId: string
  /**
   * 是否启用页面主按钮
   */
  mainButtonEnabled: boolean
  /**
   * 页面主按钮文案
   */
  mainButtonText: string
  /**
   * 商户编号
   */
  merchantId: string
  /**
   * 是否启用商户门店
   */
  merchantStoreEnabled: boolean
  /**
   * 是否启用商户门店
   */
  merchantStoreModuleId: string
  /**
   * 是否启用导航栏
   */
  navigationBarEnabled: boolean
  /**
   * 导航栏模块编号
   */
  navigationBarModuleId: string
  /**
   * 是否启用围观区
   */
  onlookersEnabled: boolean
  /**
   * 是否是平台活动
   */
  platformed: boolean
  /**
   * 是否启用商品配置
   */
  productConfigEnabled: boolean
  /**
   * 商品模块编号
   */
  productModuleId: string
  /**
   * 是否显示活动购买记录
   */
  purchaseRecordEnabled: boolean
  /**
   * 是否启用分享配置
   */
  shareEnabled: boolean
  /**
   * 活动开始时间
   */
  startActivityDate: string
  /**
   * 是否启用标题栏
   */
  titleBarEnabled: boolean
  /**
   * 标题栏模块编号
   */
  titleBarModuleId: string
  /**
   * 标题栏风格图片
   */
  titleBarStylePicture: string
  /**
   * 活动浏览记录编号
   */
  activityBrowseId: string
  /**
   * 活动状态码
   */
  activityStateCode: number
  /**
   * 活动状态描述
   */
  activityStateDesc: string
  /**
   * 可选商家数量
   */
  optionalMerchantQuantity: number
  /**
   * 联系电话
   */
  contactPhoneNumber?: string
}

/**
 * 集合数据属性
 */
export interface SetInfoActivityBarrageRecordVo {
  /**
   * 当前页码
   */
  current: number
  /**
   * 是否结束
   */
  finished: boolean
  /**
   * 记录数据
   */
  items: ActivityBarrageRecordVo[]
  /**
   * 页码数量
   */
  pages: number
  /**
   * 每页显示记录数量
   */
  size: number
  /**
   * 总记录数量
   */
  total: number
}

/**
 * 活动弹幕记录数据
 */
export interface ActivityBarrageRecordVo {
  /**
   * 客户头像
   */
  avatarUrl: string
  /**
   * 客户名称
   */
  customerName: string
  /**
   * 是否已购买
   */
  purchased: boolean
}

/**
 * 活动Banner记录数据
 */
export interface ActivityBannerRecordVo {
  /**
   * Banner文件路径
   */
  bannerFileUrl: string
  /**
   * Banner编号
   */
  bannerId: string
  /**
   * Banner文件类型Code
   */
  bannerTypeCode: number
  /**
   * Banner文件类型说明
   */
  bannerTypeDesc: string
  /**
   * 排序号
   */
  sort: number
}

/**
 * 活动分享数据
 */
export interface ActivityShareInfoVo {
  /**
   * 分享活动编号
   */
  shareActivityId: string
  /**
   * 分享封面图URL
   */
  shareCoverPictureUrl: string
  /**
   * 分享标题
   */
  shareTitle: string
}

/**
 * 活动海报数据
 */
export interface ActivityPosterInfoVo {
  /**
   * 海报图片URL
   */
  posterUrl: string
}

/**
 * 活动信息表单记录
 */
export interface ActivityInformationFormRecordVo {
  /**
   * 字段编号
   */
  fieldId: string
  /**
   * 字段名称
   */
  fieldName: string
  /**
   * 选项值
   */
  formItems: ActivityInformationFormItemRecordVo[]
  /**
   * 表单类型码
   */
  formTypeCode: number
  /**
   * 表单类型说明
   */
  formTypeDesc: string
  /**
   * 是否必填
   */
  required: boolean
  /**
   * 排序号
   */
  sort: number
}

/**
 * 活动信息表单选项记录
 */
export interface ActivityInformationFormItemRecordVo {
  /**
   * 选项编号
   */
  itemId: string
  /**
   * 选项值
   */
  itemValue: string
  /**
   * 排序号
   */
  sort: number
}

/**
 * 活动拼团分享信息
 */
export interface ActivityGroupShareInfoVo {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 活动价格
   */
  activityPrice: number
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
  groupRecordId: string
  /**
   * 原始价格
   */
  originalPrice: number
  /**
   * 是否显示原始价格
   */
  originPriceVisible: boolean
  /**
   * 分享图片
   */
  shareCoverPictureUrl: string
  /**
   * 分享标题
   */
  shareTitle: string
}

/**
 * 活动客户抽奖结果
 */
export interface ActivityCustomerLotteryResultVo {
  /**
   * 返回消息
   */
  message: string
  /**
   * 未中奖提示
   */
  noWinningPrompt: string
  /**
   * 中奖奖品编号
   */
  prizeId: string
  /**
   * 中奖奖品名称
   */
  prizeName: string
  /**
   * 中奖奖品图片Url
   */
  prizePictureUrl: string
  /**
   * 是否成功
   */
  successful: boolean
  /**
   * 是否中奖
   */
  winning: boolean
}

/**
 * 活动客户抽奖中奖记录详情
 */
export interface ActivityCustomerLotteryWinningRecordInfoVo {
  /**
   * 废弃时间
   */
  abandonmentTime: string
  /**
   * 活动标题
   */
  activityTitle: string
  /**
   * 是否废弃
   */
  discard: boolean
  /**
   * 中奖奖品编号
   */
  prizeId: string
  /**
   * 中奖奖品名称
   */
  prizeName: string
  /**
   * 中奖奖品图片
   */
  prizePictureUrl: string
  /**
   * 抽奖记录编号
   */
  recordId: string
  /**
   * 核销码
   */
  verificationCode: string
  /**
   * 核销时间
   */
  verificationTime: string
  /**
   * 是否核销
   */
  verified: boolean
  /**
   * 核销者名称
   */
  verifierName: string
  /**
   * 是否中奖
   */
  winning: boolean
  /**
   * 中奖时间
   */
  winningTime: string
}

/**
 * 活动客户抽奖记录
 */
export interface ActivityCustomerLotteryRecordVo {
  /**
   * 废弃时间
   */
  abandonmentTime?: string
  /**
   * 活动编号
   */
  activityId?: string
  /**
   * 活动标题
   */
  activityTitle?: string
  /**
   * 是否废弃
   */
  discard?: boolean
  /**
   * 是否是平台活动
   */
  platformed?: boolean
  /**
   * 中奖奖品编号
   */
  prizeId?: string
  /**
   * 中奖奖品名称
   */
  prizeName?: string
  /**
   * 中奖奖品图片
   */
  prizePictureUrl?: string
  /**
   * 抽奖记录编号
   */
  recordId?: string
  /**
   * 核销时间
   */
  verificationTime?: string
  /**
   * 是否核销
   */
  verified?: boolean
  /**
   * 核销者名称
   */
  verifierName?: string
  /**
   * 是否中奖
   */
  winning?: boolean
  /**
   * 中奖时间
   */
  winningTime?: string
}

export interface SearchActivityCustomerLotteryRecordRequest extends Paging {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 是否核销
   */
  verified: boolean
  /**
   * 是否中奖
   */
  winning: boolean
}

/**
 * 活动抽奖规则记录
 */
export interface ActivityLotteryRuleRecordVo {
  /**
   * 规则编号
   */
  ruleId: string
  /**
   * 规则名称
   */
  ruleName: string
  /**
   * 排序号
   */
  sort: number
}

export interface ActivityMerchantStoreRecordRequest {
  /**
   * 客户纬度
   */
  lat: string
  /**
   * 客户经度
   */
  lng: string
  /**
   * 商户编号
   */
  activityId: string
}

export interface MerchantStoreRecordRequest {
  /**
   * 客户纬度
   */
  lat: string
  /**
   * 客户经度
   */
  lng: string
  /**
   * 商户编号
   */
  merchantId: string
}

/**
 * 商户门店记录
 */
export interface MerchantStoreRecordVo {
  /**
   * 商圈名称
   */
  businessDistrictName?: string
  /**
   * 中国行政区域名称
   */
  chinaRegionName?: string
  /**
   * 地理距离
   */
  distance?: string
  /**
   * 门店地址
   */
  storeAddress?: string
  /**
   * 门店编号
   */
  storeId?: number
  /**
   * 门店地址纬度
   */
  storeLat?: number
  /**
   * 门店地址经度
   */
  storeLng?: number
  /**
   * 门店名称
   */
  storeName?: string
}

/**
 * 活动客户拼团记录
 */
export interface ActivityCustomerGroupRecordVo {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 活动标题
   */
  activityTitle: string
  /**
   * 团编号
   */
  groupId: string
  /**
   * 团成员记录
   */
  groupMembers: ActivityGroupMemberItem[]
  /**
   * 团名称
   */
  groupName: string
  /**
   * 团状态码
   */
  groupStateCode: number
  /**
   * 团状态说明
   */
  groupStateDesc: string
  /**
   * 订单金额
   */
  orderAmount: number
  /**
   * 是否是平台活动
   */
  platformed: boolean
  /**
   * 商品封面图
   */
  productCoverPicture: string
  /**
   * 商品编号
   */
  productId: string
  /**
   * 商品名称
   */
  productName: string
  /**
   * 商品价格
   */
  productPrice: number
}

/**
 * 活动团成员记录
 */
export interface ActivityGroupMemberItem {
  /**
   * 成员客户头像
   */
  avatarUrl: string
  /**
   * 成员客户编号
   */
  customerId: string
  /**
   * 成员客户名称
   */
  customerName: string
}

/**
 * 获取拼团记录入参
 */
export interface CustomerGroupRecordRequest {
  /**
   * 活动编号
   */
  activityId?: number
  /**
   * 拼团团状态-枚举值:<br/>1:待成团<br/>2:已成团<br/>3:已解散<br/>4:未成团
   */
  groupState: OrderStateEnums | null
  /**
   * 页码
   */
  pageIndex: number
  /**
   * 每页显示条数
   */
  pageSize: number
}

/**
 * 获取活动商户记录入参
 */
export interface ActivityMerchantRecordRequest {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 商圈记录编号
   */
  businessDistrictIds: string[]
  /**
   * 行政区县
   */
  districtIds: string[]
  /**
   * 行业类目
   */
  industryCategoryIds: string[]
  /**
   * 搜索关键字
   */
  keyword: string
  /**
   * 页码
   */
  pageIndex: number
  /**
   * 每页显示条数
   */
  pageSize: number
}
/**
 * 活动商户记录
 */
export interface ActivityMerchantRecordVo {
  /**
   * 年龄段
   */
  ageRange: string
  /**
   * 商圈名称
   */
  businessDistrictName: string
  /**
   * 课程数量
   */
  courseQuantity: number
  /**
   * 是否存在详情数据
   */
  existedDetails: boolean
  /**
   * 服务类目
   */
  industryCategoryNames: string[]
  /**
   * 商户编号
   */
  merchantId: string
  /**
   * 商户名称
   */
  merchantName: string
  /**
   * 单节课程时长
   */
  singleCourseDuration: number
  /**
   * 门店地址
   */
  storeAddress: string
  /**
   * 门店纬度
   */
  storeAddressLat: number
  /**
   * 门店经度
   */
  storeAddressLng: number
  /**
   * 门店编号
   */
  storeId: string
  /**
   * 门店名称
   */
  storeName: string
}

/**
 * 活动商户详情
 */
export interface ActivityMerchantInfoVo {
  /**
   * 商户编号
   */
  merchantId: string
  /**
   * 商户Logo
   */
  merchantLogo: string
  /**
   * 商户名称
   */
  merchantName: string
  /**
   * 商户宣传图册
   */
  publicityPictureUrls: string[]
}

/**
 * 活动拼团分享信息
 */
export interface ActivityGroupShareInfoVo {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 活动价格
   */
  activityPrice: number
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
  groupRecordId: string
  /**
   * 原始价格
   */
  originalPrice: number
  /**
   * 是否显示原始价格
   */
  originPriceVisible: boolean
  /**
   * 分享图片
   */
  shareCoverPictureUrl: string
  /**
   * 分享标题
   */
  shareTitle: string
}

/**
 * 购买活动商品请求参数
 */
export interface OriginBuyRequest {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 报名商户信息
   */
  merchantItems?: ActivityRegisterMerchantItem[]
  /**
   * 活动商品编号
   */
  productId: string
  /**
   * 报名信息
   */
  registerItems?: ActivityRegisterItem[]
}

/**
 * 活动参团请求参数
 */
export interface ActivityGroupJoinRequest {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 活动团编号
   */
  groupId: string
  /**
   * 报名商户信息
   */
  merchantItems?: ActivityRegisterMerchantItem[]
  /**
   * 报名信息
   */
  registerItems?: ActivityRegisterItem[]
}

/**
 * 活动开团请求参数
 */
export interface ActivityGroupCreateRequest {
  /**
   * 活动编号
   */
  activityId: string
  /**
   * 报名商户信息
   */
  merchantItems?: ActivityRegisterMerchantItem[]
  /**
   * 活动商品编号
   */
  productId: string
  /**
   * 报名信息
   */
  registerItems?: ActivityRegisterItem[]
  /**
   * 拼团阶梯编号
   */
  stageId?: string
}

/**
 * 活动报名商户信息
 */
export interface ActivityRegisterMerchantItem {
  /**
   * 商户编号
   */
  merchantId?: string
  /**
   * 商户门店编号
   */
  storeId?: string
}

/**
 * 活动报名信息
 */
export interface ActivityRegisterItem {
  /**
   * 字段编号
   */
  fieldId?: string
  /**
   * 字段值，表单输入框的值
   */
  fieldValue?: string
  /**
   * 选项值，单选框或多选框的值
   */
  optionValues?: string[]
}
