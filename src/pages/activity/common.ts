import { getActivityQRCodeSceneInfoAPI } from '@/https/activity'
import { isNotEmpty } from '@/utils/common'
type IdType = number | string | undefined | null
/**
 * 活动id处理
 * @params queryActivityId 活动编号
 * @params scene 场景值
 * @return 活动编号，分享记录编号
 */
export const activityIdHandler = async (
  queryActivityId: IdType,
  scene: string,
): { activityId: IdType; shareRecordId: IdType } => {
  if (isNotEmpty(scene)) {
    const { activityId, shareRecordId } = await getActivityQRCodeSceneInfoAPI(scene)
    return { activityId, shareRecordId }
  }
  return { activityId: queryActivityId, shareRecordId: null }
}
