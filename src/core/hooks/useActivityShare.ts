import { getActivityPosterAPI, getActivityShareInfoAPI, getActivityShareGroupInfoAPI } from '@/https/activity'
import { generatePathQuery, objectToQueryString } from '@/utils/common'

export const useActivityShare = () => {
  /**
   * 生成分享活动到好友
   * @param shareActivityId 活动编号
   * @param canShared 能否分享 默认可以分享
   */
  const generateShareAppMessage = async (
    activityId: string,
    canShared?: boolean = true,
  ): { title: string; path: string; imageUrl: string } => {
    if (!canShared) {
      return uni.showToast({ title: '当前活动不可分享', icon: 'none' })
    }
    const { shareActivityId, shareCoverPictureUrl, shareTitle } = await getActivityShareInfoAPI(activityId)
    const path = generatePathQuery('/pages/activity/activityDetail/index', { activityId: shareActivityId })
    return {
      title: shareTitle,
      path,
      imageUrl: shareCoverPictureUrl,
    }
  }

  /**
   * 生成分享活动到朋友圈
   * @param shareActivityId 活动编号
   * @param canShared 能否分享 默认可以分享
   */
  const generateShareTimeLine = async (
    activityId: string,
    canShared: boolean = true,
  ): { title: string; query: string; imageUrl: string } => {
    if (!canShared) {
      return uni.showToast({
        title: '当前活动无法分享！',
        icon: 'none',
      })
    }
    const { shareActivityId, shareTitle, shareCoverPictureUrl } = await getActivityShareInfoAPI(activityId)
    const query = objectToQueryString({ activityId: shareActivityId })
    return {
      title: shareTitle,
      query,
      imageUrl: shareCoverPictureUrl,
    }
  }

  /**
   * 生成活动海报
   * @param activityId 活动编号
   * @param canShared 能否分享 默认可以分享
   */
  const generateActivityPoster = async (activityId: string, canShared: boolean = true) => {
    if (!canShared) {
      return uni.showToast({ title: '当前活动不可分享', icon: 'none' })
    }
    uni.showLoading()
    const { data, msg, code } = await getActivityPosterAPI(activityId)
    if (code !== 200) {
      uni.hideLoading()
      return uni.showToast({ title: msg, icon: 'none' })
    }
    uni.downloadFile({
      url: data.posterUrl,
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

  /**
   * 分享拼团活动到好友
   * @param activityId 活动编号
   * @param groupRecordId 团编号
   */
  const generateGroupShareAppMessage = async (
    shareActivityId: string,
    groupRecordId: string,
  ): { title: string; path: string; imageUrl: string } => {
    const { activityId, shareTitle, shareCoverPictureUrl } = await getActivityShareGroupInfoAPI({
      shareActivityId,
      groupId: groupRecordId,
    })
    const path = generatePathQuery('/pages/activity/activityDetail/index', { activityId, groupRecordId })
    return {
      title: shareTitle,
      path,
      imageUrl: shareCoverPictureUrl,
    }
  }

  return {
    generateShareAppMessage,
    generateShareTimeLine,
    generateActivityPoster,
    generateGroupShareAppMessage,
  }
}
