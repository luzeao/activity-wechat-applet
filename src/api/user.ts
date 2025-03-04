import { http } from '@/utils/http'

export const getUserInfoAPI = <T>() => {
  return http<T>({
    url: '/api/customer/info',
    method: 'GET',
    // data,
  })
}
// 更新客户基本资料
export const updateCustomerInfoAPI = <T>(data: any) => {
  return http<T>({
    url: '/api/customer/info',
    method: 'PUT',
    data,
  })
}

// 获取学员列表
export const getStudentList = <T>() => {
  return http<T>({
    url: '/api/account/students',
    method: 'GET',
  })
}

// 获取客户学员
export const getCustomerStudentList = <T>() => {
  return http<T>({
    url: '/api/customer/students',
    method: 'GET',
  })
}

/**
 * 检查用户在线状态
 * @param data
 * @returns
 */
export const checkLoginHandle = (data: any) => {
  return http({
    url: '/api/customer/online/check',
    method: 'GET',
    data,
  })
}
