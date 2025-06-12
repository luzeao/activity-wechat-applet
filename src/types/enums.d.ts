/**
 * 订单支付状态枚举
 */
export enum PayOrderStateEnums {
  /**
   * 待支付 下了预支付订单 未支付的订单
   */
  PendingPayment = 1,

  /**
   * 已超时 下了预支付订单 超时未支付的订单
   */
  TimeExpired = 2,

  /**
   * 已取消 取消订单支付
   */
  Canceled = 3,

  /**
   * 已支付 下了预支付订单 正常支付的订单
   */
  Paid = 4,
}

/**
 * 选择器数据类型枚举
 */
export enum SelectorTypeEnums {
  /**
   * 入驻城市
   */
  PopularCity = 10001,
  /**
   * 省份城市
   */
  ProvinceCity = 10002,
  /**
   * 城市区县
   */
  CityDistrict = 10003,
  /**
   * 行业类目
   */
  IndustryCategory = 10004,
  /**
   * 账单状态
   */
  BillState = 10005,
  /**
   * 城市商圈
   */
  CityBusinessDistrict = 10006,
  /**
   * 多级行业类目
   */
  MultilevelIndustryCategory = 10007,
}

/**
 * 项目文件夹枚举
 */
export enum ProjectFileDirectoryEnums {
  /**
   * 用户头像
   */
  MpCustomerAvatar = 20000,
  /**
   * 达人身份证
   */
  MpExpertIDCard = 103,
}

/**
 * 机构拼团活动开团团记录状态枚举
 */
export enum AgencyGroupRecordStateEnums {
  /**
   * 待成团
   */
  UnformedGroup = 1,

  /**
   * 已成团
   */
  CompletedGroup = 2,

  /**
   * 未成团
   */
  NotGroup = 3,
}

/**
 * 机构课包类型枚举
 */
export enum AgencyCoursePackageTypeEnums {
  /**
   * 课时卡
   */
  LessonCard = 1,

  /**
   * 期限卡
   */
  DeadlineCard = 2,

  /**
   * 储值卡
   */
  StoredCard = 3,
}

/**
 * 达人入驻渠道枚举
 */
export enum ExpertJoinChannelEnums {
  /**
   * 平台活动
   */
  PlatformActivity = 1,

  /**
   * 商户活动
   */
  MerchantActivity = 2,

  /**
   * 邀约链接
   */
  InvitationLink = 3,

  /**
   * 自然入驻
   */
  Natural = 4,

  /**
   * 线下推广
   */
  Offline = 5,
}

/**
 * 账单状态枚举
 */
export enum BillStateEnums {
  /**
   * 待提现
   */
  PendingExtract = 1,

  /**
   * 提取中
   */
  Extracting = 2,

  /**
   * 已提现
   */
  Extracted = 3,
}

/**
 * 活动类型枚举
 */
export enum ActivityTypeEnums {
  /**
   * 拼团活动
   */
  GroupBuying = 1,

  /**
   * 报名活动
   */
  Registration = 2,

  /**
   * 抽奖活动
   */
  Raffle = 3,

  /**
   * 投票活动
   */
  Vote = 4,
}

/**
 * 活动状态枚举
 */
export enum ActivityStateEnums {
  /**
   * 未发布
   */
  Unpublished = 1,

  /**
   * 待开始
   */
  Pending = 2,

  /**
   * 进行中
   */
  InProgress = 3,

  /**
   * 已结束
   */
  Ended = 4,
}
/**
 * 认证状态枚举
 */
export enum CertificationStateEnums {
  /**
   * 待认证
   */
  PendingCertification = 1,
  /**
   * 已认证
   */
  Certified = 4,
  /**
   * 身份信息即将过期
   */
  IdentityInfoWillExpire = 2,
  /**
   * 身份信息已过期
   */
  IdentityInfoExpired = 3,
}

/**
 * 活动内容类型枚举
 */
export enum ActivityContentTypeEnums {
  /**
   * 单图
   */
  SingleImage = 1,
  /**
   * 多图
   */
  MultiImage = 2,
  /**
   * 标题
   */
  Title = 3,
  /**
   * 富文本
   */
  RichText = 4,
}

export enum InformationTypeEnums {
  /**
   * 文本
   */
  Text = 1,
  /**
   * 数值输入框
   */
  NumberInput = 2,
  /**
   * 日期选择框
   */
  DatePicker = 3,
  /**
   * 单选
   */
  SingleChoice = 4,
  /**
   * 多选
   */
  MultiChoice = 5,
}

/**
 * 订单状态枚举
 */
export enum OrderStateEnums {
  // 待支付
  WaitingPayment = 1,
  // 已超时
  TimeOut = 2,
  // 已取消
  Canceled = 3,
  // 已支付
  Paid = 4,
  // 已核销
  Verified = 5,
  // 售后中
  AfterSale = 6,
  // 已退款
  Refunded = 7,
}
