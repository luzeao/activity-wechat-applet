import { http, httpData } from '@/https'
import { SetsResult, HttpResult, ExecuteResult, OperateResult, ExecuteState, PaymentRequest } from '@/https/index.d'

import {
  ActivityBannerRecordVo,
  ActivityBasicInfoVo,
  ActivityContentRecordVo,
  ActivityCustomerLotteryRecordVo,
  ActivityCustomerLotteryResultVo,
  ActivityCustomerLotteryWinningRecordInfoVo,
  ActivityGroupRecordVo,
  ActivityGroupShareInfoVo,
  ActivityInformationFormRecordVo,
  ActivityLotteryPrizeRecordVo,
  ActivityLotteryWinningRecordVo,
  ActivityMerchantStoreRecordVo,
  ActivityNavigationBarInfoVo,
  ActivityPosterInfoVo,
  ActivityProcessInfoVo,
  ActivityProductDetailPictureVo,
  ActivityProductRecordVo,
  ActivityPurchaseRecordVo,
  ActivityShareInfoVo,
  AgencyActivityRecordResponse,
  SearchActivityCustomerLotteryRecordRequest,
  SearchAgencyActivityRecordRequest,
  SetInfoActivityBarrageRecordVo,
  ActivityLotteryRuleRecordVo,
  ActivityMerchantStoreRecordRequest,
  ActivityCustomerGroupRecordVo,
  CustomerGroupRecordRequest,
  ActivityMerchantRecordRequest,
  ActivityMerchantRecordVo,
  ActivityMerchantInfoVo,
  ActivityBarrageRecordVo,
  OriginBuyRequest,
  ActivityGroupJoinRequest,
  ActivityGroupCreateRequest,
  MerchantStoreRecordRequest,
  MerchantStoreRecordVo,
} from './index.d'

/**
 * 获取机构活动记录
 * @param data 请求参数
 * @returns
 */
export const getAgencyActivityRecordAPI = (
  data: SearchAgencyActivityRecordRequest,
): SetsResult<AgencyActivityRecordResponse> => {
  return httpData<SetsResult<AgencyActivityRecordResponse>>({
    url: '/api/activity/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取活动购买记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityPurchaseRecordAPI = (activityId: string): SetsResult<ActivityPurchaseRecordVo> => {
  return httpData<SetsResult<ActivityPurchaseRecordVo>>({
    url: `/api/activity/purchases/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动商品记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityGoodsRecordAPI = (activityId: string): SetsResult<ActivityProductRecordVo> => {
  return httpData<SetsResult<ActivityProductRecordVo>>({
    url: `/api/activity/products/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动商品详情图片记录
 * @param productId 商品编号
 * @returns
 */
export const getActivityGoodsDetailRecordAPI = (productId: string): SetsResult<ActivityProductDetailPictureVo> => {
  return httpData<SetsResult<ActivityProductDetailPictureVo>>({
    url: `/api/activity/product/details/${productId}`,
    method: 'GET',
  })
}

/**
 * 获取活动围观区域信息
 * @param activityId 活动编号
 * @returns
 */
export const getActivityProcessRecordAPI = (activityId: string): ActivityProcessInfoVo => {
  return httpData<ActivityProcessInfoVo>({
    url: `/api/activity/process/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动导航栏数据
 * @param activityId 活动编号
 * @returns
 */
export const getActivityNavigationBarInfoAPI = (activityId: string): ActivityNavigationBarInfoVo => {
  return httpData<ActivityNavigationBarInfoVo>({
    url: `/api/activity/navigation/bar/info/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动商户门店记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityMerchantStoreRecordAPI = (
  data: ActivityMerchantStoreRecordRequest,
): SetsResult<ActivityMerchantStoreRecordVo> => {
  return httpData<SetsResult<ActivityMerchantStoreRecordVo>>({
    url: `/api/activity/merchant/stores`,
    method: 'GET',
    data,
  })
}

/**
 * 获取商户门店记录
 * @returns
 */
export const getMerchantStoreRecordAPI = (data: MerchantStoreRecordRequest): SetsResult<MerchantStoreRecordVo> => {
  return httpData<SetsResult<MerchantStoreRecordVo>>({
    url: `/api/merchant/stores`,
    method: 'GET',
    data,
  })
}

/**
 * 获取活动抽奖中奖记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityLotteryWinningsRecordAPI = (activityId: string): SetsResult<ActivityLotteryWinningRecordVo> => {
  return httpData<SetsResult<ActivityLotteryWinningRecordVo>>({
    url: `/api/activity/lottery/winnings/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动抽奖奖品记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityLotteryPrizeRecordAPI = (activityId: string): SetsResult<ActivityLotteryPrizeRecordVo> => {
  return httpData<SetsResult<ActivityLotteryPrizeRecordVo>>({
    url: `/api/activity/lottery/prizes/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动开团记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityGroupRecordAPI = (activityId: string): SetsResult<ActivityGroupRecordVo> => {
  return httpData<SetsResult<ActivityGroupRecordVo>>({
    url: `/api/activity/groups/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动内容记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityContentRecordAPI = (activityId: string): SetsResult<ActivityContentRecordVo> => {
  return httpData<SetsResult<ActivityContentRecordVo>>({
    url: `/api/activity/contents/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动基本配置信息
 * @param activityId 活动编号
 * @returns
 */
export const getActivityBasicInfoAPI = (activityId: string): ActivityBasicInfoVo => {
  return httpData<ActivityBasicInfoVo>({
    url: `/api/activity/basic/info/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动弹幕记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityBarrageRecordAPI = (activityId: string): SetsResult<ActivityBarrageRecordVo> => {
  return httpData<SetsResult<ActivityBarrageRecordVo>>({
    url: `/api/activity/barrages/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动Banner记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityBannerRecordAPI = (activityId: string): SetsResult<ActivityBannerRecordVo> => {
  return httpData<SetsResult<ActivityBannerRecordVo>>({
    url: `/api/activity/banners/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动分享信息
 * @param activityId 活动编号
 * @returns
 */
export const getActivityShareInfoAPI = (activityId: string): ActivityShareInfoVo => {
  return httpData<ActivityShareInfoVo>({
    url: `/api/activity/share/info/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动分享信息
 * @param activityId 活动编号
 * @returns
 */
export const getActivityShareGroupInfoAPI = (activityId): ActivityShareInfoVo => {
  return httpData<ActivityShareInfoVo>({
    url: `/api/activity/share/info/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动海报
 * @param activityId 活动编号
 * @returns
 */
export const getActivityPosterAPI = (activityId: string): HttpResult<ActivityPosterInfoVo> => {
  return http<HttpResult<ActivityPosterInfoVo>>({
    url: `/api/activity/poster/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动自定义信息表单
 * @param activityId 活动编号
 * @returns
 */
export const getActivityInformationFormAPI = (activityId: string): SetsResult<ActivityInformationFormRecordVo> => {
  return httpData<SetsResult<ActivityInformationFormRecordVo>>({
    url: `/api/activity/information/forms/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动拼团分享信息
 * @param activityId 活动编号
 * @param groupId 拼团编号
 * @returns
 */
export const getActivityGroupShareAPI = ({
  activityId,
  groupId,
}: {
  activityId: string
  groupId: string
}): ActivityGroupShareInfoVo => {
  return httpData<ActivityGroupShareInfoVo>({
    url: `/api/activity/group/share/${activityId}/${groupId}`,
    method: 'GET',
  })
}

/**
 * 退出活动浏览
 * @param activityBrowseId 活动浏览编号
 * @returns
 */
export const exitActivityBrowseAPI = (activityBrowseId: string): ExecuteState => {
  return httpData<ExecuteState>({
    url: `/api/activity/exit/browse/${activityBrowseId}`,
    method: 'PUT',
  })
}

/**
 * 活动客户自助核销抽奖中奖记录
 * @param recordId 中奖记录编号
 * @returns
 */
export const activityCustomerLotteryWinningSelfVerifyAPI = (recordId: string): ExecuteState => {
  return httpData<ExecuteState>({
    url: `/api/activity/customer/lottery/winning/self/verify/${recordId}`,
    method: 'PUT',
  })
}

/**
 * 参与抽奖
 * @param activityId 活动编号
 * @returns
 */
export const activityCustomerLotteryInvolvedAPI = (activityId: string): ActivityCustomerLotteryResultVo => {
  return httpData<ActivityCustomerLotteryResultVo>({
    url: `/api/activity/customer/lottery/involved/${activityId}`,
    method: 'POST',
  })
}

/**
 * 获取活动客户抽奖中奖记录详情
 * @param recordId 中奖记录编号
 * @returns
 */
export const getActivityCustomerLotteryWinningAPI = (recordId: string): ActivityCustomerLotteryWinningRecordInfoVo => {
  return httpData<ActivityCustomerLotteryWinningRecordInfoVo>({
    url: `/api/activity/customer/lottery/winning/${recordId}`,
    method: 'GET',
  })
}

/**
 * 获取活动客户抽奖记录
 * @param data 请求参数
 * @returns
 */
export const getActivityCustomerLotteryRecordAPI = (
  data: SearchActivityCustomerLotteryRecordRequest,
): SetsResult<ActivityCustomerLotteryRecordVo> => {
  return httpData<SetsResult<ActivityCustomerLotteryRecordVo>>({
    url: `/api/activity/customer/lottery/records`,
    method: 'GET',
    data,
  })
}

/**
 * 获取活动客户抽奖机会
 * @param activityId 活动编号
 * @returns
 */
export const getActivityCustomerLotteryChanceAPI = (activityId: string): { chanceQuantityId: string } => {
  return httpData<{ chanceQuantityId: string }>({
    url: `/api/activity/customer/lottery/chances/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动抽奖规则记录
 * @param activityId 活动编号
 * @returns
 */
export const getActivityLotteryRuleAPI = (activityId: string): SetsResult<ActivityLotteryRuleRecordVo> => {
  return httpData<SetsResult<ActivityLotteryRuleRecordVo>>({
    url: `/api/activity/lottery/rules/${activityId}`,
    method: 'GET',
  })
}

/**
 * 获取活动客户拼团记录
 * @param data 请求入参
 * @returns
 */
export const getCustomerGroupRecordAPI = (
  data: CustomerGroupRecordRequest,
): SetsResult<ActivityCustomerGroupRecordVo> => {
  return httpData<SetsResult<ActivityCustomerGroupRecordVo>>({
    url: `/api/activity/customer/group/records`,
    method: 'GET',
    data,
  })
}

/**
 * 获取活动商户记录
 * @param data 请求入参
 * @returns
 */
export const getActivityMerchantRecordAPI = (
  data: ActivityMerchantRecordRequest,
): SetsResult<ActivityMerchantRecordVo> => {
  return httpData<SetsResult<ActivityMerchantRecordVo>>({
    url: `/api/activity/merchant/records`,
    method: 'GET',
    data,
  })
}

/**
 * 获取活动商户详情
 * @param merchantId 商户编号
 * @returns
 */
export const getActivityMerchantInfoAPI = (merchantId: string): ActivityMerchantInfoVo => {
  return httpData<ActivityMerchantInfoVo>({
    url: `/api/merchant/info/${merchantId}`,
    method: 'GET',
  })
}

/**
 * 原价购买
 * @data
 * @returns
 */
export const originBuyAPI = (data: OriginBuyRequest): ExecuteResult<PaymentRequest> => {
  return httpData<ExecuteResult<PaymentRequest>>({
    url: `/api/activity/product/purchase`,
    data,
    method: 'POST',
  })
}

/**
 * 活动参团
 * @data
 * @returns
 */
export const activityGroupJoinAPI = (data: ActivityGroupJoinRequest): ExecuteResult<PaymentRequest> => {
  return httpData<ExecuteResult<PaymentRequest>>({
    url: `/api/activity/group/join`,
    data,
    method: 'POST',
  })
}

/**
 * 活动开团
 * @data
 * @returns
 */
export const activityGroupCreateAPI = (data: ActivityGroupCreateRequest): ExecuteResult<PaymentRequest> => {
  return httpData<ExecuteResult<PaymentRequest>>({
    url: `/api/activity/group/create`,
    data,
    method: 'POST',
  })
}
