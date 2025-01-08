import { http } from '@/utils/http'

// 获取拼团活动详情
export const getGroupBuyActivityInfo = <T>(activityId: any) => {
  return http<T>({
    url: `/api/group/buying/activity/info/${activityId}`,
    method: 'GET',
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
// // 获取拼团活动图片
// export const getGroupBuyActivityPictures = <T>(activityId: any) => {
//   return http<T>({
//     url: `/api/activity/pictures/${activityId}`,
//     method: 'GET',
//   })
// }
// // 获取活动Banner图片记录
// export const getGroupBuyActivityBannerPictures = <T>(activityId: any) => {
//   return http<T>({
//     url: `/api/activity/banner/pictures/${activityId}`,
//     method: 'GET',
//   })
// }
