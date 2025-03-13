export function formatClassifications(rawData: any[]) {
  return rawData.flatMap((item) => {
    // 过滤空数据项
    if (!item) return []

    // 创建新对象
    const newNode = {
      label: item.value, // 使用原value作为label
      value: item.keyId, // 使用原keyId作为value
    }

    // 递归处理子节点
    if (item.children && item.children.length > 0) {
      newNode.children = formatClassifications(item.children)
    }

    return [newNode]
  })
}
