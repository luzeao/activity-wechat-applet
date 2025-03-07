import { http } from '@/utils/http'

// 获取拼团活动详情
export const getGroupBuyActivityInfo = <T>(activityId: any, data: any) => {
  return http<T>({
    url: `/api/group/buying/activity/info/${activityId}`,
    method: 'GET',
    data,
  })
}
// 获取拼团活动图片
export const getGroupBuyActivityPictures = <T>(activityId: any) => {
  return http<T>({
    url: `/api/activity/pictures/${activityId}`,
    method: 'GET',
  })
}
// 获取活动Banner图片记录
export const getGroupBuyActivityBannerPictures = <T>(activityId: any) => {
  return http<T>({
    url: `/api/activity/banner/pictures/${activityId}`,
    method: 'GET',
  })
}
// 获取抽奖次数

export const getGroupBuyActivityChance = <T>(activityId: any) => {
  return http<T>({
    url: `/api/raffle/activity/chance/${activityId}`,
    method: 'GET',
  })
}
// 获取抽奖活动奖品池记录
export const getGroupBuyActivityPrizePoll = <T>(activityId: any) => {
  return http<T>({
    url: `/api/raffle/activity/prize/poll/${activityId}`,
    method: 'GET',
  })
}
// 获取抽奖活动中奖记录
export const getGroupBuyActivityPrizeRecord = <T>(activityId: any) => {
  return http<T>({
    url: `/api/raffle/activity/winning/records/${activityId}`,
    method: 'GET',
  })
}

// 获取抽奖
export const getGroupBuyActivityInvolved = <T>(activityId: any) => {
  return http<T>({
    url: `/api/raffle/activity/involved/${activityId}`,
    method: 'POST',
  })
}
// 获取客户拼团活动拼团记录
export const getGroupBuyActivityCustomerGroupRecords = <T>({
  pageIndex,
  pageSize,
  groupRecordState,
}: {
  pageIndex: number
  pageSize: number
  groupRecordState: string
}) => {
  return http<T>({
    url: `/api/group/buying/activity/customer/group/records?pageIndex=${pageIndex}&pageSize=${pageSize}&groupRecordState=${groupRecordState}`,
    method: 'POST',
  })
}
// 获取当前客户活动报名记录
export const getCustomerRegistrationRecords = <T>({
  pageIndex,
  pageSize,
  activityState,
}: {
  pageIndex: number
  pageSize: number
  activityState: string
}) => {
  return http<T>({
    url: `/api/registration/activity/customer/registration/records?pageIndex=${pageIndex}&pageSize=${pageSize}&activityState=${activityState}`,
    method: 'GET',
  })
}

// 客户交易订单记录
export const getCustomerOrderRecords = <T>({
  pageIndex,
  pageSize,
  orderState,
}: {
  pageIndex: number
  pageSize: number
  orderState: string
}) => {
  return http<T>({
    url: `/api/customer/transaction/order/records?pageIndex=${pageIndex}&pageSize=${pageSize}&orderState=${orderState}`,
    method: 'GET',
  })
}
//取消客户待支付订单
export const cancelOrderpending = <T>(orderId: any) => {
  return http<T>({
    url: `/api/customer/cancel/pending/order/${orderId}`,
    method: 'PUT',
  })
}
// 支付客户待支付订单
export const payOrderpending = <T>(orderId: any) => {
  return http<T>({
    url: `/api/customer/prepay/order/${orderId}`,
    method: 'GET',
  })
}

// 获取当前客户中奖记录
export const getCustomerWinningRecords = <T>(parms: any) => {
  return http<T>({
    url: `/api/raffle/activity/customer/winning/records`,
    method: 'GET',
    data: parms,
  })
}

// 获取客户抽奖活动中奖记录详情
export const getCustomerWinningRecordDetail = <T>(recordId: any) => {
  return http<T>({
    url: `/api/raffle/activity/customer/winning/record/${recordId}`,
    method: 'GET',
  })
}
// 获取报名活动详情
// export const getRegistrationActivityInfo = <T>(activityId: any, shareRecordId: any) => {
//   return http<T>({
//     url: `/api/registration/activity/info/${activityId}`,
//     method: 'GET',
//     data: {
//       shareRecordId: shareRecordId,
//     },
//   })
// }
// 获取报名活动详情
export const getRegistrationActivityInfo = <T>(activityId: any, data: any) => {
  return http<T>({
    url: `/api/registration/activity/info/${activityId}`,
    method: 'GET',
    data,
  })
}
// 参与报名活动报名
export const getOrderPayment = <T>(data: any) => {
  return http<T>({
    url: `/api/registration/activity/involved`,
    method: 'POST',
    data,
  })
}
// 发起拼团报名
export const getGroupBuyActivityRegistration = <T>(data: any) => {
  return http<T>({
    url: `/api/group/buying/activity/initiate`,
    method: 'POST',
    data,
  })
}
// 参与拼团报名
export const getGroupBuyActivityRegistrationinvolved = <T>(data: any) => {
  return http<T>({
    url: `/api/group/buying/activity/involved`,
    method: 'POST',
    data,
  })
}
// 原价报名
export const getGroupBuyActivityRegistrationoriginal = <T>(data: any) => {
  return http<T>({
    url: `/api/group/buying/activity/original/price`,
    method: 'POST',
    data,
  })
}
// 获取拼团活动拼团记录
export const getGroupBuyActivityGroupRecords = <T>(activityId: any) => {
  return http<T>({
    url: `/api/group/buying/activity/group/records/${activityId}`,
    method: 'GET',
  })
}
// 获取投票活动选手排名记录
export const getGroupBuyActivityVote = <T>(activityId: any) => {
  return http<T>({
    url: `/api/voting/activity/player/ranking/${activityId}`,
    method: 'GET',
  })
}
//获取当前客户投票活动投票机会数据
export const getGroupBuyActivityVoteChance = <T>(activityId: any) => {
  return http<T>({
    url: `/api/voting/activity/chance/${activityId}`,
    method: 'GET',
  })
}
//参与投票
export const getGroupBuyActivityVoteVoteinvolved = <T>(data: any) => {
  return http<T>({
    url: `/api/voting/activity/involved`,
    method: 'POST',
    data,
  })
}
// 获取投票选手详情
export const getGroupBuyActivityVotePlayerDetail = <T>(playerId: any) => {
  return http<T>({
    url: `/api/voting/activity/player/${playerId}`,
    method: 'GET',
  })
}
// 获取活动详情
export const getGroupBuyActivityDetail = <T>(activityId: any) => {
  return http<T>({
    url: `/api/voting/activity/info/${activityId}`,
    method: 'GET',
  })
}
//获取投票活动机会包记录
export const getGroupBuyActivityChancePackageRecords = <T>() => {
  return http<T>({
    url: `/api/voting/activity/chance/package/records`,
    method: 'GET',
  })
}
//购买投票活动机会包
export const getGroupBuyActivityChancePackagePurchase = <T>(data: any) => {
  return http<T>({
    url: `/api/voting/activity/purchase/chance/package`,
    method: 'POST',
    data,
  })
}
//获取扫码报名机构相关数据
export const getCoursePackageRecords = <T>(params: any) => {
  return http<T>({
    url: `/api/scan/code/register/agency/course/package/records?agencyId=${params.agencyId}&storeId=${params.storeId}&coursePackageType=${params.coursePackageType}`,
    method: 'GET',
  })
}
//获取扫码报名机构相关数据
export const getScanCodeRegisterAgencyData = <T>(storeId: any) => {
  return http<T>({
    url: `/api/scan/code/register/agency/info/${storeId}`,
    method: 'GET',
  })
}
//提交购买课程包
export const CoursePackage = <T>(data: any) => {
  return http<T>({
    url: `/api/scan/code/register/purchase/agency/course/package`,
    method: 'POST',
    data,
  })
}
