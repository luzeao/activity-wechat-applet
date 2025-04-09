import { ActivityTypeEnums } from '@/types/enums.d'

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

/**
 * 判断参数的boolean状态
 * @param value 参数值
 * @returns
 */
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
      if (isNotEmpty(value)) {
        return `${key}=${value}`
      }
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
 * 姓名格式化
 * @param name 姓名
 * @returns
 */
export const formatterName = (name: string): string => {
  // 名字如果是两个字字，则只显示第一个字，第二个展示星号，名字长度如果大于两个字只展示首位两个字，中间用一个星号替代
  if (name.length > 2) {
    return `${name.slice(0, 1)}*${name.slice(-1)}`
  } else {
    return name.slice(0, 1) + '*'
  }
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

/**
 * 显示轻提示弹窗
 * @param title 显示标题
 * @param icon 显示icon
 */
export const showToastEvent = (title: string, icon?: string = 'none') => {
  uni.showToast({ title, icon })
}

/**
 * 跳转到活动详情
 * @param activityId 活动编号
 * @param activityTypeCode 活动类型Code
 * @param shareRecordId 分享记录编号
 */
export const toActivityInfo = (activityId: number, activityTypeCode: number, shareRecordId?: number) => {
  switch (activityTypeCode) {
    case ActivityTypeEnums.GroupBuying:
      navigateToPage('/pages/activity/group/index', { activityId, shareRecordId })
      break
    case ActivityTypeEnums.Registration:
      navigateToPage('/pages/activity/enroll/index', { activityId, shareRecordId })
      break
    case ActivityTypeEnums.Raffle:
      navigateToPage('/pages/activity/prize/index', { activityId, shareRecordId })
      break
    case ActivityTypeEnums.Vote:
      navigateToPage('/pages/activity/vote/index', { activityId, shareRecordId })
      break
  }
}

/**
 * 节流函数
 * @param func 需要节流的函数
 * @param wait 间隔时间
 * @return 返回一个新函数
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => Promise<ReturnType<T>> {
  let lastTime = 0 // 上一次执行的时间戳
  let pendingResolve: ((value: ReturnType<T>) => void) | null = null

  return function (this: ThisParameterType<T>, ...args: Parameters<T>) {
    const context = this // 保存 this 上下文
    const now = Date.now() // 当前时间戳

    return new Promise<ReturnType<T>>((resolve) => {
      // 如果当前时间与上一次执行的时间差大于等待时间，则执行函数
      if (now - lastTime >= wait) {
        lastTime = now // 更新上一次执行的时间
        resolve(func.apply(context, args)) // 执行传入的函数并返回结果
      } else {
        // 如果未达到间隔时间，则将 resolve 保存，等待下一次执行
        pendingResolve = resolve
      }
    })
  }
}

/**
 * 防抖函数
 * @param func 需要防抖的函数
 * @param wait 等待时间
 * @param immediate 是否立即执行
 * @return 返回一个新函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate: boolean = false,
): (...args: Parameters<T>) => Promise<ReturnType<T>> {
  let timeout: ReturnType<typeof setTimeout> | null = null
  let pendingResolve: ((value: ReturnType<T>) => void) | null = null

  return function (this: ThisParameterType<T>, ...args: Parameters<T>) {
    const context = this

    return new Promise<ReturnType<T>>((resolve) => {
      if (timeout) clearTimeout(timeout)

      if (immediate) {
        const callNow = !timeout
        timeout = setTimeout(() => {
          timeout = null
          if (pendingResolve) {
            pendingResolve(func.apply(context, args))
            pendingResolve = null
          }
        }, wait)
        if (callNow) {
          resolve(func.apply(context, args))
        } else {
          pendingResolve = resolve
        }
      } else {
        timeout = setTimeout(() => {
          resolve(func.apply(context, args))
        }, wait)
      }
    })
  }
}

/**
 * 加载网络图片
 * @param path 图片路径
 * @returns
 */
export const localImageUrl = (path: string): string | null => {
  if (isEmpty(path)) {
    return null
  }
  const baseUrl = import.meta.env.VITE_PROJECT_RESOURCES_BASE_URL
  if (path.startsWith('/')) {
    return baseUrl + path
  } else {
    return `${baseUrl}/${path}`
  }
}

/**
 * 加载当前项目下资源
 * @param path 资源路径
 * @returns
 */
export const localProjectResources = (path: string): string | null => {
  if (isEmpty(path)) {
    return null
  }
  const baseUrl = import.meta.env.VITE_HTTP_PROD
  if (path.startsWith('/')) {
    return baseUrl + path
  } else {
    return `${baseUrl}/${path}`
  }
}

export const common = () => {}
