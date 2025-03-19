import { Paging } from '@/https/index.d'

/**
 * 抽奖活动详情
 */
export interface RaffleActivityInfoResponse {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 活动标题
   */
  activityTitle: string

  /**
   * 活动状态Code
   */
  activityStateCode: number

  /**
   * 活动状态说明
   */
  activityStateDesc: string

  /**
   * 活动背景图
   */
  activityBackgroundPictureUrl: string

  /**
   * 兑奖地址
   */
  activityAddress: string

  /**
   * 兑奖地址经度
   */
  activityAddressLng: number

  /**
   * 兑奖地址纬度
   */
  activityAddressLat: number

  /**
   * 奖品兑换说明
   */
  exchangeRemarks: string

  /**
   * 是否仅限新人
   */
  onlyNew: boolean

  /**
   * 背景音乐
   */
  backgroundMusic: string

  /**
   * 开启推荐达人
   */
  enableRecommendExpert: boolean

  /**
   * 推荐达人渠道
   */
  recommendExpertChannel: number

  /**
   * 活动分享图片
   */
  activitySharePicture: string
}

/**
 * 抽奖活动详情池记录
 */
export interface RaffleActivityPrizePoolRecordResponse {
  /**
   * 记录编号
   */
  recordId: number

  /**
   * 活动编号
   */
  activityId: number

  /**
   * 奖品编号
   */
  prizeId: number

  /**
   * 奖品名称
   */
  prizeName: string

  /**
   * 奖品图片Url
   */
  prizePictureUrl: string

  /**
   * 中奖率
   */
  winningRate: number

  /**
   * 是否是安慰鼓励奖
   */
  comforted: boolean

  /**
   * 排序号
   */
  sort: number
}

/**
 * 抽奖活动中奖记录数据
 */
export interface RaffleActivityWinningRecordResponse {
  /**
   * 抽奖记录编号
   */
  recordId: number

  /**
   * 抽奖客户名称
   */
  customerName: string

  /**
   * 中奖奖品名称
   */
  prizeName: string

  /**
   * 中奖时间
   */
  winningTime: string
}

/**
 * 抽奖活动抽奖机会数据
 */
export interface RaffleActivityChanceResponse {
  /**
   * 抽奖次数
   */
  chanceQuantity: number
}

/**
 * 抽奖活动参与抽奖结果
 */
export interface RaffleActivityLotteryResultResponse {
  /**
   * 是否中奖
   */
  winning: boolean

  /**
   * 中奖奖品编号
   */
  prizeId: number

  /**
   * 中奖奖品名称
   */
  prizeName: string

  /**
   * 中奖奖品图片Url
   */
  prizePictureUrl: string

  /**
   * 未中奖提示
   */
  noWinningPrompt: string
}

/**
 * 查询客户抽奖活动中奖记录请求参数
 */
export interface SearchCustomerActivityRaffleWinningRecordRequest extends Paging {
  /**
   * 是否已领取
   */
  received: boolean
}

/**
 * 客户抽奖活动中奖记录
 */
export interface CustomerActivityRaffleWinningRecordResponse {
  /**
   * 记录编号
   */
  recordId: number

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
   * 奖品兑换地址
   */
  activityAddress: string

  /**
   * 奖品兑换地址经纬度
   */
  activityAddressLng: number

  /**
   * 奖品兑换地址经纬度
   */
  activityAddressLat: number

  /**
   * 奖品编号
   */
  prizeId: number

  /**
   * 奖品名称
   */
  prizeName: string

  /**
   * 奖品封面图
   */
  prizeCoverPictureUrl: string

  /**
   * 奖品兑换过期时间
   */
  prizeExpireDate: string

  /**
   * 是否已领取
   */
  received: boolean

  /**
   * 核销时间
   */
  verificationTime: string
}

/**
 * 客户抽奖活动中奖记录详情
 */
export interface CustomerActivityRaffleWinningRecordInfoResponse {
  /**
   * 抽奖记录编号
   */
  recordId: number

  /**
   * 是否已核销
   */
  verified: boolean

  /**
   * 奖品兑换核销码
   */
  verificationCode: string

  /**
   * 奖品兑换说明
   */
  exchangeRemarks: string
}
