import { isNotEmpty } from '@/utils/common'
import { getActivityQRCodeSceneInfoAPI } from '@/https/activity'

type IdType = number | string | undefined | null

/**
 * 活动编号处理
 * @params queryActivityId 活动编号
 * @params scene 场景值
 * @return 活动编号，分享记录编号
 */
export const activityIdHandler = async (
  queryActivityId: IdType,
  scene: string,
): { activityId: IdType; shareRecordId: IdType } => {
  if (isNotEmpty(scene)) {
    const { activityId, shareRecordId } = await getActivityQRCodeSceneInfoAPI(decodeURIComponent(scene))
    return { activityId, shareRecordId }
  }
  return { activityId: queryActivityId, shareRecordId: null }
}

/**
 * 活动不存在处理
 */
export const activityNotExistHandler = () => {
  uni.showModal({
    title: '提示',
    showCancel: false,
    content: '当前活动不存在',
    success: ({ confirm }) => {
      if (confirm) {
        uni.switchTab({
          url: '/pages/index/index',
        })
      }
    },
  })
}
