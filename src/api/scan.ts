import { http } from '@/utils/http'

// 获取商家机构可购买的课程包
export const getAgencyRecords = <T>(id: any) => {
  return http<T>({
    url: `/api/scan/code/register/agency/purchasable/course/package/records/${id}`,
    method: 'GET',
  })
}

// 获取商家机构课程包对应的班级记录
export const getPackageClassRecords = <T>(id: any) => {
  return http<T>({
    url: `/api/scan/code/register/agency/course/package/class/records/${id}`,
    method: 'GET',
  })
}

// 获取学员列表
export const getAccountStudents = <T>() => {
  return http<T>({
    url: `/api/account/students`,
    method: 'GET',
  })
}

// 提交购买课程包
export const saveScanPurchase = <T>(data: any) => {
  return http<T>({
    url: `/api/scan/code/register/purchase/agency/course/package`,
    method: 'POST',
	data
  })
}
