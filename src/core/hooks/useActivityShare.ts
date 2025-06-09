import { generatePathQuery, objectToQueryString } from '@/utils/common'

export const useActivityShare = () => {
  /**
   * 生成分享活动到好友
   * @param shareActivityId 活动编号
   * @param canShared 能否分享 默认可以分享
   */
  const generateShareAppMessage = async (
    shareActivityId: number,
    canShared?: boolean = true,
  ): { title: string; path: string; imageUrl: string } => {
    // if (!canShared) {
    //   return uni.showToast({ title: '当前活动不可分享', icon: 'none' })
    // }
    // const { activityId, activityTitle, activityCoverPictureUrl, shareRecordId, sharePagePath } =
    //   await getActivityShareRecordResultAPI(shareActivityId)
    // const path = generatePathQuery(sharePagePath, { activityId, shareRecordId })
    // return {
    //   title: activityTitle,
    //   path,
    //   imageUrl: activityCoverPictureUrl,
    // }
  }

  /**
   * 生成分享活动到朋友圈
   * @param shareActivityId 活动编号
   * @param canShared 能否分享 默认可以分享
   */
  const generateShareTimeLine = async (
    shareActivityId: number,
    canShared?: boolean = true,
  ): { title: string; query: string; imageUrl: string } => {
    // if (!canShared) {
    //   return uni.showToast({ title: '当前活动不可分享', icon: 'none' })
    // }
    // const { activityId, activityTitle, activityCoverPictureUrl, shareRecordId, sharePagePath } =
    //   await getActivityShareRecordResultAPI(shareActivityId)
    // const query = objectToQueryString({ activityId, shareRecordId })
    // return {
    //   title: activityTitle,
    //   query,
    //   imageUrl: activityCoverPictureUrl,
    // }
  }

  /**
   * 生成活动海报
   * @param activityId 活动编号
   * @param canShared 能否分享 默认可以分享
   */
  const generateActivityPoster = async (activityId: number, canShared?: boolean = true) => {
    // if (!canShared) {
    //   return uni.showToast({ title: '当前活动不可分享', icon: 'none' })
    // }
    // uni.showLoading()
    // const { successful, data, message } = await generateActivitySharePosterFileAPI(activityId)
    // if (!successful) {
    //   uni.hideLoading()
    //   return uni.showToast({ title: message, icon: 'none' })
    // }
    // uni.downloadFile({
    //   url: data,
    //   success: (res) => {
    //     uni.hideLoading()
    //     uni.showShareImageMenu({ path: res.tempFilePath, style: 'v2' })
    //   },
    //   fail: (e) => {
    //     uni.hideLoading()
    //     return uni.showToast({ title: '获取海报文件失败!', icon: 'none' })
    //   },
    // })
  }

  /**
   * 分享拼团活动到好友
   * @param shareActivityId 活动编号
   * @param shareGroupRecordId 团编号
   */
  const generateGroupShareAppMessage = async (
    shareActivityId: number,
    shareGroupRecordId: number,
  ): { title: string; path: string; imageUrl: string } => {
    // const { activityId, activityTitle, activityCoverPictureUrl, shareRecordId, sharePagePath } =
    //   await getActivityShareRecordResultAPI(shareActivityId)
    // const path = generatePathQuery(sharePagePath, { activityId, shareRecordId, shareGroupRecordId })
    // return {
    //   title: activityTitle,
    //   path,
    //   imageUrl: activityCoverPictureUrl,
    // }
  }

  return {
    generateShareAppMessage,
    generateShareTimeLine,
    generateActivityPoster,
    generateGroupShareAppMessage,
  }
}
