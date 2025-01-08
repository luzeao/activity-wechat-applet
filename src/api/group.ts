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
