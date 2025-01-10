import { http } from '@/utils/http'

export const getUserInfoAPI = <T>() => {
  return http<T>({
    url: '/api/customer/info',
    method: 'GET',
    // data,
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
