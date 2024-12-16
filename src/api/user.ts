import { http } from '@/utils/http'

export const getUserInfoAPI = <T>(data: any) => {
  return http<T>({
    url: '/user/info',
    method: 'POST',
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
