import { exitActivityBrowseAPI } from '@/https/activity'
import { isEmpty } from './common'

export function timeRangeBuryingPoint(viewRecordId: string) {
  if (isEmpty(viewRecordId)) return
  exitActivityBrowseAPI(viewRecordId)
}
