import { http } from '@/utils/http'

// 获取商家活动记录列表
export const apiActivityRecords = <T>(data: any) => {
  return http<T>({
    url: '/api/activity/records',
    method: 'GET',
    data,
  })
}
// 获取推荐活动
export const apiRecommendActivityRecords = <T>(data: any) => {
  return http<T>({
    url: '/api/activity/recommend/records',
    method: 'GET',
    data,
  })
}

// 详情 - 获取 拼团活动 拼团记录
export const getGroupBuyRecords = <T>(id: any) => {
  return http<T>({
    url: `/api/group/buying/activity/group/records/${id}`,
    method: 'GET',
  })
}

// 获取商家 拼团 活动记录列表
export const apiBusinessActivityRecords = <T>(data: any) => {
  return http<T>({
    url: '/api/activity/business/records',
    method: 'GET',
    data,
  })
}

// 获取商家 地图 活动记录列表
export const getMapActivityRecords = <T>(data: any) => {
  return http<T>({
    url: '/api/activity/map/records',
    method: 'GET',
    data,
  })
}

// 根据坐标获取所属城市信息
export const apiHomeCityPoint = <T>(data: any) => {
  return http<T>({
    url: '/api/component/city/point',
    method: 'POST',
    data,
  })
}

// 地址搜索
export const getSearchAddress = <T>(data: any) => {
  return http<T>({
    url: '/api/component/address/search',
    method: 'POST',
    data,
  })
}

// 根据城市获取行业类目
export const apiHomeIndustryItems = <T>(data: any) => {
  return http<T>({
    url: '/api/component/industry/category/items',
    method: 'GET',
    data,
  })
}

// 获取地图模块 需求总数
export const getMapIndustryItems = <T>(data: any) => {
  return http<T>({
    url: '/api/demand/clue/records',
    method: 'GET',
    data,
  })
}

// 地图模块 开团
export const saveDemandClue = <T>(data: any) => {
  return http<T>({
    url: '/api/demand/clue/record',
    method: 'POST',
    data,
  })
}

// 地图模块 参与开团
export const involvedDemandClue = <T>(id: any) => {
  return http<T>({
    url: `/api/demand/clue/involved/${id}`,
    method: 'POST',
  })
}

// 获取客户拼团订单记录数据
export const apiCustomerRecords = <T>(data: any) => {
  return http<T>({
    url: '/api/account/group/buying/order/records',
    method: 'GET',
    data,
  })
}

// 获取客户待支付订单记录数据
export const getPeddingRecords = <T>(data: any) => {
  return http<T>({
    url: '/api/order/pending/payment/records',
    method: 'GET',
    data,
  })
}

// 发起拼团
export const apiGroupActivityInitiate = <T>(data: any) => {
  return http<T>({
    url: '/api/group/buying/activity/initiate',
    method: 'POST',
    data,
  })
}
// 获取拼团活动详情
export const apiGroupActivityInfo = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/group/buying/activity/info/${activityId}`,
    method: 'GET',
  })
}

// 参与拼团
export const apiGroupActivityInvolved = <T>(data: any) => {
  return http<T>({
    url: '/api/group/buying/activity/involved',
    method: 'POST',
    data,
  })
}
// 活动报名活动详情
export const apiRegistrationActivityInfo = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/registration/activity/info/${activityId}`,
    method: 'GET',
  })
}

// 报名活动 客户记录信息
export const apiRegistrationInvolveInfo = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/registration/activity/involve/records/${activityId}`,
    method: 'GET',
  })
}

// 获取 活动 图片
export const getActivityPictures = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/activity/pictures/${activityId}`,
    method: 'GET',
  })
}

// 参与报名活动报名
export const apiRegistrationInvolved = <T>(data: any) => {
  return http<T>({
    url: '/api/registration/activity/involved',
    method: 'POST',
    data,
  })
}

// 获取 抽奖活动 详情
export const getActivePrizeDetail = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/raffle/activity/info/${activityId}`,
    method: 'GET',
  })
}

// 获取 抽奖活动 奖品池
export const getPrizePoolDetail = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/raffle/activity/prize/poll/${activityId}`,
    method: 'GET',
  })
}

// 获取 抽奖活动 抽奖
export const raffleActivity = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/raffle/activity/involved/${activityId}`,
    method: 'POST',
  })
}

// 获取 抽奖活动 中奖记录
export const getPrizePoolraffle = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/raffle/activity/winning/records/${activityId}`,
    method: 'GET',
  })
}

// 获取 抽奖活动 剩余抽奖次数
export const getPrizeraffleNumber = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/raffle/activity/chance/${activityId}`,
    method: 'GET',
  })
}

// 获取 投票活动 详情
export const getVotingActivity = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/voting/activity/info/${activityId}`,
    method: 'GET',
  })
}

// 获取 投票活动 选手排名
export const getVotingRankData = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/voting/activity/player/ranking/${activityId}`,
    method: 'GET',
  })
}

// 投票活动 参与投票
export const involvedVoting = <T>(data: any) => {
  return http<T>({
    url: '/api/voting/activity/involved',
    method: 'POST',
    data,
  })
}

// 获取 当前账户 投票次数
export const getVotingChance = <T>(activityId: number | string) => {
  return http<T>({
    url: `/api/voting/activity/chance/${activityId}`,
    method: 'GET',
  })
}

// 获取 投票活动机会记录
export const getVotingPackage = <T>() => {
  return http<T>({
    url: `/api/voting/activity/chance/package/records`,
    method: 'GET',
  })
}

// 投票活动 购买参与投票次数
export const purchasePackage = <T>(data: any) => {
  return http<T>({
    url: '/api/voting/activity/purchase/chance/package',
    method: 'POST',
    data,
  })
}

/**
 * 获取热门活动记录
 */
export const getActivityPopularRecords = (params: any) => {
  return http({
    url: '/api/activity/popular/records',
    method: 'GET',
    data: {
      pageIndex: 1,
      pageSize: 15,
      ...params,
    },
  })
}

/**
 * 获取活动二维码场景值信息
 * @param data
 * @returns
 */
export const getActivityBySceneHandle = <T>(sceneRecordId?: any) => {
  return http<T>({
    url: '/api/activity/qrcode/scene/' + sceneRecordId,
    method: 'GET',
  })
}
/**
 * 获取分销活动记录
 * @param data
 * @returns
 */
export const distributionRecordHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/rebate/activity/records',
    method: 'GET',
    data,
  })
}
/**
 * 获取分销活动分享记录
 * @param data
 * @returns
 */
export const distributionShareRecordHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/share/rebate/activity/records',
    method: 'GET',
    data,
  })
}
/**
 * 获取活动分享二维码
 * @param data
 * @returns
 */
export const getActivityQRCodeHandle = <T>(activityId?: any) => {
  return http<T>({
    url: '/api/activity/share/qrcode/' + activityId,
    method: 'GET',
  })
}
/**
 * 获取活动分享参数值
 * @param data
 * @returns
 */
export const getActivityInfoCodeHandle = <T>(activityId?: any) => {
  return http<T>({
    url: `/api/activity/share/info/${activityId}`,
    method: 'GET',
  })
}
/**
 * 获取活动分享海报
 * @param data
 * @returns
 */
export const getActivityPosterHandle = <T>(activityId?: any) => {
  return http<T>({
    url: `/api/activity/share/poster/${activityId}`,
    method: 'GET',
    responseType: 'arraybuffer',
  })
}

/**
 * 获取活动分享海报
 * @param data
 * @returns
 */
export const getActivityPosterHandleUrl = <T>(activityId?: any) => {
  return http<T>({
    url: `/api/activity/share/poster/url/${activityId}`,
    method: 'GET',
  })
}
/**
 * 获取活动分享记录
 * @param data
 * @returns
 */
export const getActivityRecordsHandle = <T>(activityId?: any) => {
  return http<T>({
    url: '/api/expert/rebate/activity/share/records/' + activityId,
    method: 'GET',
  })
}
/**
 * 达人申请加入
 * @param data
 * @returns
 */
export const expertJoinHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/apply/join/mp/expert',
    method: 'POST',
    data,
  })
}
/**
 * 获取达人钱包流水
 * @param data
 * @returns
 */
export const expertWalletHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/daily/reward/records',
    method: 'GET',
    data,
  })
}
/**
 * 获取达人钱包信息
 * @param data
 * @returns
 */
export const expertWalletInfoHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/wallet/info',
    method: 'GET',
    data,
  })
}
/**
 * 申请提现
 * @param data
 * @returns
 */
export const requestWithdrawalHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/apply/wallet/withdraw/reward',
    method: 'POST',
    data,
  })
}

/**
 * 达人实名
 * @param data
 * @returns
 */
export const expertRealNameHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/fullName',
    method: 'PUT',
    data,
  })
}

// 多商家活动

/**
 * 获取活动可选商家记录
 * @param data
 * @returns
 */
export const getActivityManyMerchantHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/activity/merchant/records',
    method: 'GET',
    data,
  })
}
/**
 * 获取活动商家详情
 * @param data
 * @returns
 */
export const getMerchantDetailHandle = <T>(agencyId?: any) => {
  return http<T>({
    url: `/api/activity/merchant/info/${agencyId}`,
    method: 'GET',
  })
}
/**
 * 获取活动商家门店列表
 * @param data
 * @returns
 */
export const getMerchantStoreListHandle = <T>(data?: any) => {
  return http<T>({
    url: `/api/activity/merchant/stores`,
    method: 'GET',
    data,
  })
}
/**
 * 参与活动可选商家报名
 * @param data
 * @returns
 */
export const getActivityManyMerchantApplyHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/registration/activity/involved/optional/merchant',
    method: 'POST',
    data,
  })
}

/**
 * 获取分佣记录
 * @param data
 * @returns
 */
export const getCommissionRecordsHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/commission/records',
    method: 'GET',
    data,
  })
}
/**
 * 提现记录
 * @param data
 * @returns
 */
export const getWithdrawalRecordsHandle = <T>(data?: any) => {
  return http<T>({
    url: '/api/expert/reward/settlement/records',
    method: 'GET',
    data,
  })
}
/**
 * 取消收款
 * @param data
 * @returns
 */
export const getCancelReceiveHandle = <T>(recordId?: any) => {
  return http<T>({
    url: `/api/expert/cancel/receive/${recordId}`,
    method: 'POST',
  })
}
/**
 * 确认达人提现收款
 * @param data
 * @returns
 */
export const getConfirmReceiveHandle = <T>(recordId?: any) => {
  return http<T>({
    url: `/api/expert/confirm/receive/${recordId} `,
    method: 'POST',
  })
}

/**
 * 客户报名状态
 * @param data
 * @returns
 */
export const customerRegistrationState = <T>(activityId?: any) => {
  return http<T>({
    url: `/api/registration/activity/customer/registration/state/${activityId}`,
    method: 'GET',
  })
}
