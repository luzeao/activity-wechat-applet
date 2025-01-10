import { http } from '@/utils/http'

// 新增客户学员
export const addCustomerStudent = (data: any) => {
  return http({
    url: '/api/customer/student',
    method: 'POST',
    data,
  })
}

// 修改客户学员
export const editCustomerStudent = (data: any) => {
  return http({
    url: '/api/customer/student',
    method: 'PUT',
    data,
  })
}

// 获取客户学员
export const getCustomerStudents = () => {
  return http({
    url: '/api/customer/students',
    method: 'GET',
  })
}

// 删除客户学员
export const deleteCustomerStudent = (studentId: string) => {
  return http({
    url: `/api/customer/student/${studentId}`,
    method: 'DELETE',
  })
}
