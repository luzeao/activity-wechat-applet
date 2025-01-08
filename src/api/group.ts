import { http } from '@/utils/http'

// 获取拼团活动详情
export const getGroupBuyActivityInfo = <T>(activityId: any) => {
  return http<T>({
    url: `/api/group/buying/activity/info/${activityId}`,
    method: 'GET',
  })
}
