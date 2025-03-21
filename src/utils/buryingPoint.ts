import { exitActivityViewAPI } from '@/https/activity'
import { isEmpty } from './common'

export function timeRangeBuryingPoint(viewRecordId: number) {
  if (isEmpty(viewRecordId)) return
  exitActivityViewAPI(viewRecordId)
}
