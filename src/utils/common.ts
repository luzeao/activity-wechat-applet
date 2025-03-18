/**
 * 获取文件后缀名称
 * @param fileName 文件名称
 * @returns
 */
export const getFileSuffix = (fileName: string) => {
  const startIndex = fileName.lastIndexOf('.')
  if (startIndex !== -1) {
    return fileName.substring(startIndex + 1, fileName.length).toLowerCase()
  }
  return null
}

// 支付
export const payment = (
  data: any,
  successMsg: string = '',
  errorMsg: string = '',
  callback?: (isPaid: boolean) => void,
) => {
  try {
    uni.requestPayment({
      ...(data?.paymentRequest || data),
      package: (data?.paymentRequest || data)?.prepayPackage,
      success() {
        uni.showToast({
          title: successMsg || '支付成功',
        })
        callback?.(true)
      },
      fail(error: any) {
        if (error.errMsg === 'requestPayment:fail cancel') {
          uni.showToast({
            title: errorMsg || '支付已取消',
          })
        } else {
          uni.showToast({
            title: '支付失败',
            icon: 'none',
          })
        }
        callback?.(false)
      },
      complete() {},
    })
  } catch (e) {
    uni.showToast({
      title: '支付错误',
      icon: 'none',
    })
    callback?.(false)
  }
}

/**
 * 判断对象是否不为空
 * @param {*} obj
 * @returns
 */
export const isNotEmpty = (obj: any): boolean => {
  return !isEmpty(obj)
}

/**
 * 判断对象是否为空
 * @param {*} obj
 * @returns
 */
export const isEmpty = (obj: any): boolean => {
  if (obj === null) {
    return true
  }
  if (obj === 'null') {
    return true
  }
  if (obj === undefined) {
    return true
  }
  if (obj === 'undefined') {
    return true
  }
  if (obj === '') {
    return true
  }
  if (obj instanceof Date) {
    return false
  }
  if (obj instanceof Array) {
    if (obj.length === 0) {
      return true
    }
  }
  if (obj instanceof Object) {
    if (Object.keys(obj).length === 0) {
      return true
    }
  }
  return false
}

/**
 * 判断数据是否相同
 * @param {*} v1
 * @param {*} v2
 * @returns
 */
export const isEquals = (v1: any, v2: any): boolean => {
  return v1 === v2 || (v1 !== null && v1 !== undefined && v1 === v2)
}

export const parseBoolean = (value: string): boolean => {
  if (isEmpty(value)) {
    return false
  }
  return value.toLowerCase() === 'true'
}

/**
 * Object类型转换成Query字符串
 * 仅限于单层对象转换
 * @param data 对象数据
 * @returns
 */
export const objectToQueryString = (data: object): string => {
  if (isEmpty(data)) {
    return ''
  }
  return Object.keys(data)
    .map((key) => {
      const value = data[key]
      return `${key}=${value}`
    })
    .join('&')
}

/**
 * 生成路径参数
 * @param path 路径
 * @param params 参数
 */
export const generatePathQuery = (path: string, params: object): string => {
  const query = objectToQueryString(params)
  if (isNotEmpty(query)) {
    return `${path}?${query}`
  }
  return path
}

/**
 * 跳转至指定页面
 * @param path 页面路径
 * @param params 请求参数
 */
export const navigateToPage = (path: string, params?: Object) => {
  if (isNotEmpty(path)) {
    const url = generatePathQuery(path, params)
    uni.navigateTo({ url })
  }
}

/**
 * 格式化金额
 * @param amount 金额
 * @returns
 */
export const formatterAmount = (amount: number): string => {
  if (/[^0-9\\.]/.test(amount)) {
    return '0.00'
  }
  if (amount === null || amount === 'null' || amount === '') {
    return '0.00'
  }
  const fixedValue = amount.toFixed(2)
  const parts = fixedValue.split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}

/**
 * 处理第一个字符
 * @param str
 */
export const handleFirstCharacter = (str: string): string => {
  if (isEmpty(str)) {
    return ''
  }
  return str.slice(0, 1)
}

export const common = () => {}
