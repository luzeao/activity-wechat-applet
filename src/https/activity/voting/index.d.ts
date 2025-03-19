import { Paging, PaymentRequest } from '@/https/index.d'

/**
 * 投票活动详情
 */
export interface VotingActivityInfoResponse {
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
 * 投票活动投票机会数据
 */
export interface VotingActivityChanceResponse {
  /**
   * 投票次数
   */
  chanceQuantity: number
}

/**
 * 投票活动选手排名记录
 */
export interface VotingActivityPlayerRankingRecordResponse {
  /**
   * 选手编号
   */
  playerId: number

  /**
   * 活动编号
   */
  activityId: number

  /**
   * 选手序列号
   */
  playerSerialNumber: string

  /**
   * 选手名称
   */
  playerName: string

  /**
   * 选手头像
   */
  playerAvatarUrl: string

  /**
   * 选手排名
   */
  ranking: number

  /**
   * 得票票数
   */
  pollQuantity: number
}

/**
 * 投票活动选手详情
 */
export interface VotingActivityPlayerInfoResponse {
  /**
   * 选手编号
   */
  playerId: number

  /**
   * 活动编号
   */
  activityId: number

  /**
   * 选手序列号
   */
  playerSerialNumber: string

  /**
   * 选手名称
   */
  playerName: string

  /**
   * 选手头像
   */
  playerAvatarUrl: string

  /**
   * 选手排名
   */
  ranking: number

  /**
   * 得票票数
   */
  pollQuantity: number

  /**
   * 活动投票截止时间
   */
  deadlineTime: string

  /**
   * 风采图片
   */
  pictureUrls: string[]
}

/**
 * 参与活动投票请求参数
 */
export interface InvolvedActivityVotingRequest {
  /**
   * 活动编号
   */
  activityId: number

  /**
   * 选手编号
   */
  playerId: number
}

/**
 * 投票活动机会包记录数据
 */
export interface VotingActivityChancePackageRecordResponse {
  /**
   * 机会包编号
   */
  chancePackageId: number

  /**
   * 机会包名称
   */
  chancePackageName: string

  /**
   * 机会次数
   */
  chanceQuantity: number

  /**
   * 机会包价格
   */
  chancePackagePrice: number

  /**
   * 排序号
   */
  sort: number
}

/**
 * 购买投票活动机会包请求参数
 */
export interface PurchaseVotingActivityChancePackageRequest {
  /**
   * 投票活动编号
   */
  activityId: number

  /**
   * 投票选手编号
   */
  playerId: number

  /**
   * 机会包编号
   */
  chancePackageId: number
}
