import { http } from '@/utils/http'

// 获取客户中奖记录
export const getRaffleRecords = <T>() => {
  return http<T>({
    url: '/api/raffle/activity/customer/winning/records',
    method: 'GET',
  })
}

// 获取客户中奖记录详情
export const getRaffleRecordDetails = <T>(id: any) => {
  return http<T>({
    url: `/api/raffle/activity/customer/winning/record/${id}`,
    method: 'GET',
  })
}

// 获取客户全部订单数据
export const getOrderRecords = <T>(data: any) => {
  return http<T>({
    url: '/api/order/records',
    method: 'GET',
    data,
  })
}

// 获取客户待支付订单数据
export const getOrderPendingPayment = <T>(data: any) => {
  return http<T>({
    url: '/api/order/pending/payment/records',
    method: 'GET',
    data,
  })
}

// 获取客户订单详情
export const getOrderDetail = <T>(id: any) => {
  return http<T>({
    url: `/api/order/info/${id}`,
    method: 'GET',
  })
}

// 获取客户订单支付请求参数
export const getOrderPayment = <T>(id: any) => {
  return http<T>({
    url: `/api/order/payment/params/${id}`,
    method: 'GET',
  })
}
// 获取课程表日历记录数据
export const getScheduleCalendarRecords = <T>(data: { endDate: string; startDate: string; studentId: string }) => {
  return http<T>({
    url: '/api/edu/schedule/calendar/records',
    method: 'GET',
    data,
  })
}

// 获取课程表日历数据
export const getScheduleRecords = <T>(data: any) => {
  return http<T>({
    url: `/api/edu/schedule/records`,
    method: 'GET',
    data,
  })
}

// 获取课程表学员数据
export const getScheduleStudentRecords = <T>() => {
  return http<T>({
    url: `/api/edu/schedule/student/records`,
    method: 'GET',
  })
}

// 获取上课记录数据
export const getClassScheduleRecords = <T>(scheduleId: string) => {
  return http<T>({
    url: `/api/edu/schedule/class/records/${scheduleId}`,
    method: 'GET',
  })
}

// 获取学员列表
export const getStudentData = <T>() => {
  return http<T>({
    url: `/api/account/students`,
    method: 'GET',
  })
}

// 新增学员
export const addStudent = <T>(data: any) => {
  return http<T>({
    url: `/api/account/student`,
    method: 'POST',
    data,
  })
}

// 获取当前客户投票记录
export const getRegistratRecords = <T>() => {
  return http<T>({
    url: `/api/registration/activity/customer/registration/records`,
    method: 'GET',
  })
}
