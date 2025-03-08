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
   * 热门城市
   */
  PopularCity = 1,
  /**
   * 省份城市
   */
  ProvinceCity = 2,
  /**
   * 城市区县
   */
  CityDistrict = 3,
  /**
   * 行业类目
   */
  IndustryCategory = 4,
  /**
   * 账单状态
   */
  BillState = 5,
}

/**
 * 项目文件夹枚举
 */
export enum ProjectFileDirectoryEnums {
  MpCustomerAvatar = 100,
}
