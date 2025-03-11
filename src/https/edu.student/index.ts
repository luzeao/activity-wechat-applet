import { httpData } from '@/https'
import { SetsResult } from '@/https/index.d'
import {
  ClassScheduleCalendarRecordRequest,
  ClassScheduleClassRecordResponse,
  ClassScheduleRecordResponse,
  ClassScheduleStudentRecordResponse,
  SearchClassScheduleRecordRequest,
} from './index.d'

/**
 * 获取课程表学员信息
 * @returns
 */
export const getClassScheduleStudentRecordAPI = (): SetsResult<ClassScheduleStudentRecordResponse> => {
  return httpData<SetsResult<ClassScheduleStudentRecordResponse>>({
    url: '/api/edu/schedule/student/records',
    method: 'GET',
  })
}

/**
 * 获取课程表日历记录数据
 * @param data 请求参数
 * @returns
 */
export const getClassScheduleCalendarRecordAPI = (
  data: SearchClassScheduleRecordRequest,
): SetsResult<ClassScheduleCalendarRecordRequest> => {
  return httpData<SetsResult<ClassScheduleCalendarRecordRequest>>({
    url: '/api/edu/schedule/calendar/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取课程表记录数据
 * @param data 请求参数
 * @returns
 */
export const getClassScheduleRecordAPI = (
  data: SearchClassScheduleRecordRequest,
): SetsResult<ClassScheduleRecordResponse> => {
  return httpData<SetsResult<ClassScheduleRecordResponse>>({
    url: '/api/edu/schedule/records',
    method: 'GET',
    data,
  })
}

/**
 * 获取课程表上课记录数据
 * @param scheduleId 课程排期记录编号
 * @returns
 */
export const getClassScheduleClassRecordAPI = (scheduleId: number): SetsResult<ClassScheduleClassRecordResponse> => {
  return httpData<SetsResult<ClassScheduleClassRecordResponse>>({
    url: `/api/edu/schedule/class/records/${scheduleId}`,
    method: 'GET',
  })
}
