import { http, httpData } from '@/https'
import { SetsResult, HttpResult, ExecuteResult, OperateResult, ExecuteState } from '@/https/index.d'

import {
  ActivityBannerRecordVo,
  ActivityBasicInfoVo,
  ActivityContentRecordVo,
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
  SearchAgencyActivityRecordRequest,
  SetInfoActivityBarrageRecordVo,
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
    url: `/api/activity/processes/${activityId}`,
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
export const getActivityMerchantStoreRecordAPI = (activityId: string): SetsResult<ActivityMerchantStoreRecordVo> => {
  return httpData<SetsResult<ActivityMerchantStoreRecordVo>>({
    url: `/api/activity/merchant/stores/${activityId}`,
    method: 'GET',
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
export const getActivityBarrageRecordAPI = (activityId: string): SetsResult<SetInfoActivityBarrageRecordVo> => {
  return httpData<SetsResult<SetInfoActivityBarrageRecordVo>>({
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
 * 获取活动海报
 * @param activityId 活动编号
 * @returns
 */
export const getActivityPosterAPI = (activityId: string): HttpResult<ActivityPosterInfoVo> => {
  return httpData<HttpResult<ActivityPosterInfoVo>>({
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
}): HttpResult<ActivityGroupShareInfoVo> => {
  return httpData<HttpResult<ActivityGroupShareInfoVo>>({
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
