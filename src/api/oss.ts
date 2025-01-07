import { http } from '@/utils/http'
import { GeneratePolicySignatureRequest, GeneratePolicySignatureResultVo } from './oss.d'

// 删除OSS对象存储空间文件
export const apiOssBucketFile = <T>(data: any) => {
  return http<T>({
    url: `/api/component/oss/bucket/file`,
    method: 'DELETE',
    data,
  })
}
// 生成OSS直传策略签名
export const apiOssGenerateSignature = (data: GeneratePolicySignatureRequest): GeneratePolicySignatureResultVo => {
  return http<GeneratePolicySignatureResultVo>({
    url: `/api/component/oss/generate/policy/signature`,
    method: 'POST',
    data,
  })
}

// 获取选择器组件数据
export const apiComponentSelectorOptions = <T>(selectorType: string | number) => {
  return http<T>({
    url: `/api/component/selector/options?selectorType=${selectorType}`,
    method: 'GET',
  })
}
