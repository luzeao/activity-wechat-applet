import { navigateToPage } from '@/utils/common'
import { ActivityTypeEnums } from '@/types/enums.d'
import { MpActivityRecordResponse } from '@/https/expert/index.d'
import { generateActivitySharePosterFileAPI } from '@/https/activity'

/**
 * 跳转详情页面
 * @param item
 */
export const toDetail = (item: MpActivityRecordResponse) => {
  const { activityId, activityTypeCode } = item
  switch (item.activityTypeCode) {
    case ActivityTypeEnums.GroupBuying:
      navigateToPage('/pages/activity/group/index', { activityId })
      break
    case ActivityTypeEnums.Registration:
      navigateToPage('/pages/activity/enroll/index', { activityId })
      break
    case ActivityTypeEnums.Raffle:
      navigateToPage('/pages/activity/prize/index', { activityId })
      break
    case ActivityTypeEnums.Vote:
      navigateToPage('/pages/activity/vote/index', { activityId })
      break
  }
}

/**
 * 处理分享海报
 * @param item
 */
export const handleSharePoster = async (item: MpActivityRecordResponse) => {
  const { activityId, canShared } = item
  if (!canShared) {
    return uni.showToast({ title: '当前活动不可分享', icon: 'none' })
  }
  // TODO 此处的Loading状态后期优化
  uni.showLoading()
  const { successful, data, message } = await generateActivitySharePosterFileAPI(activityId)
  if (!successful) {
    uni.hideLoading()
    return uni.showToast({ title: message, icon: 'none' })
  }
  uni.downloadFile({
    url: data,
    success: (res) => {
      uni.hideLoading()
      uni.showShareImageMenu({ path: res.tempFilePath, style: 'v2' })
    },
    fail: (e) => {
      uni.hideLoading()
      return uni.showToast({ title: '获取海报文件失败!', icon: 'none' })
    },
  })
}
