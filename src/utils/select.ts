import { isNotEmpty } from './common'

export function formatClassifications(rawData: any[], type?: number) {
  return rawData.flatMap((item) => {
    // 过滤空数据项
    if (!item) return []

    const allItem = { label: type == 1 ? '全部商圈' : type == 2 ? '全部类目' : '全部', value: item.keyId }
    // 创建新对象
    const newNode: any = {
      label: item.value, // 使用原value作为label
      // TODO:需要更换加密方式
      value: isNotEmpty(item.children) ? 'parantId' + item.keyId : item.keyId, // 使用原keyId作为value
      children: null,
    }

    // 递归处理子节点
    if (isNotEmpty(item.children)) {
      newNode.children = [allItem, ...formatClassifications(item.children)]
    }

    return [newNode]
  })
}
