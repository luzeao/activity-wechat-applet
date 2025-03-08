/**
 * 课程表学员记录数据
 */
export interface ClassScheduleStudentRecordResponse {
  /**
   * 学员编号
   */
  studentId: number

  /**
   * 学员名称
   */
  studentName: string
}

/**
 * 查询课程表记录数据请求参数
 */
export interface SearchClassScheduleRecordRequest {
  /**
   * 学员编号
   */
  studentId: number

  /**
   * 查询日期段-开始日期
   */
  startDate: string

  /**
   * 查询日期段-结束日期
   */
  endDate: string
}

/**
 * 课程表日历记录数据
 */
export interface ClassScheduleCalendarRecordRequest {
  /**
   * 课程日期
   */
  scheduleDate: string

  /**
   * 是否存在课程记录
   */
  existedSchedule: boolean
}

/**
 * 课程表记录数据
 */
export interface ClassScheduleRecordResponse {
  /**
   * 排课日期编号
   */
  scheduleId: number

  /**
   * 机构名称
   */
  agencyName: string

  /**
   * 班级所属门店名称
   */
  storeName: string

  /**
   * 班级名称
   */
  className: string

  /**
   * 教室名称
   */
  classRoomName: string

  /**
   * 班级封面图
   */
  classCoverPictureUrl: string

  /**
   * 上课日期
   */
  scheduleDate: string

  /**
   * 上课时间
   */
  startClassTime: string

  /**
   * 下课时间
   */
  endClassTime: string

  /**
   * 课程状态
   */
  scheduleStateDesc: string
}

/**
 * 课程表上课记录数据
 */
export interface ClassScheduleClassRecordResponse {
  /**
   * 记录编号
   */
  recordId: number

  /**
   * 排课编号
   */
  scheduleId: number

  /**
   * 是否是视频文件
   */
  isVideo: boolean

  /**
   * 记录文件Url
   */
  recordFileUrl: string
}
