import { useAccountStore } from '@/stores'
import { HttpResult } from './index.d'
import { isNotEmpty } from '@/utils/common'

const baseURL = import.meta.env.MODE === 'development' ? import.meta.env.VITE_HTTP_DEV : import.meta.env.VITE_HTTP_PROD

/**
 * 拦截器配置
 */
const httpInterceptor = {
  // 拦截前触发
  invoke(options: UniApp.RequestOptions) {
    // 非 http 开头需拼接地址
    if (!options.url.startsWith('http')) {
      console.log('options.url before>>>', options.url)
      options.url = baseURL + options.url
      console.log('options.url after>>>', options.url)
    }
    options.timeout = 10000
    // 添加请求头标识
    options.header = {
      'request-client': 'wechart-app',
      ...options.header,
    }
    // 处理请求参数
    if (isNotEmpty(options.data)) {
      const data = {}
      Object.keys(options.data).forEach((key) => {
        const value = options.data[key]
        if (isNotEmpty(value)) {
          if (Array.isArray(value) && options.method === 'GET') {
            data[key] = value.filter((i) => i).join(',')
          } else {
            data[key] = value
          }
        }
      })
      options.data = data
    }
    const { config } = useAccountStore()
    // 添加 token 请求头标识
    if (isNotEmpty(config.token)) {
      options.header.Authorization = `Bearer ${config.token}`
    }
  },
}

/**
 * 拦截 request 请求
 */
uni.addInterceptor('request', httpInterceptor)

/**
 * 拦截 uploadFile 文件上传
 */
uni.addInterceptor('uploadFile', httpInterceptor)

/**
 * Http请求 响应data值
 * @param options 请求参数
 * @returns 响应结果
 */
export const httpData = <T>(options: UniApp.RequestOptions): T => {
  return new Promise<HttpResult<T>>((resolve, reject) => {
    uni.request({
      ...options,
      // 响应成功
      async success(response) {
        const accountStore = useAccountStore()
        const res: HttpResult<T> = response.data
        const { code, msg, data } = res
        const outCode = [3003, 3004, 3005, 4004]
        if (outCode.includes(code)) {
          accountStore.clearConfig()
          return reject(res.data)
        }
        if (isNotEmpty(data) && Object.keys(data).indexOf('items') > -1) {
          res.data.items = isNotEmpty(data.items) ? data.items : []
        }
        if (data === null) {
          res.data = {}
        }

        const successCode = [2000]
        if (successCode.includes(code)) {
          if (msg !== 'SUCCESS') {
            // uni.showToast({ title: msg, icon: 'none' })
          }
          return resolve(res.data)
        }

        const warningCode = [4002, 4003]
        if (warningCode.includes(code)) {
          if (!msg.includes('data')) {
            uni.showToast({ title: msg, icon: 'none' })
          }
          return resolve(res.data)
        }

        const errorCode = [2001, 3000, 3001, 3002, 3006, 3007, 4000, 4001, 4005, 4006, 4007, 5001, 5002, 5003]
        if (errorCode.includes(code)) {
          uni.showToast({ icon: 'none', title: msg })
          return resolve(res.data)
        }
        return resolve(res.data)
      },
      // 响应失败
      fail(err) {
        uni.showToast({
          icon: 'none',
          title: '网络错误，换个网络试试',
        })
        reject(err)
      },
    })
  })
}

/**
 * Http请求 响应全部值
 * @param options
 * @returns
 */
export const http = <T>(options: UniApp.RequestOptions): HttpResult<T> => {
  return new Promise<HttpResult<T>>((resolve, reject) => {
    uni.request({
      ...options,
      // 响应成功
      async success(response) {
        const accountStore = useAccountStore()
        const res: HttpResult<T> = response.data
        const { code, msg, data } = res
        const outCode = [3003, 3004, 3005, 4004]
        if (outCode.includes(code)) {
          accountStore.clearConfig()
          return reject(res)
        }
        if (isNotEmpty(data) && Object.keys(data).indexOf('items') > -1) {
          res.data.items = isNotEmpty(data.items) ? data.items : []
        }
        if (data === null) {
          res.data = {}
        }

        const successCode = [2000]
        if (successCode.includes(code)) {
          if (msg !== 'SUCCESS') {
            // uni.showToast({ title: msg, icon: 'none' })
          }
          return resolve(res)
        }

        const warningCode = [4002, 4003]
        if (warningCode.includes(code)) {
          if (!msg.includes('data')) {
            uni.showToast({ title: msg, icon: 'none' })
          }
          return resolve(res)
        }

        const errorCode = [2001, 3000, 3001, 3002, 3006, 3007, 4000, 4001, 4005, 4006, 4007, 5001, 5002, 5003]
        if (errorCode.includes(code)) {
          uni.showToast({ icon: 'none', title: msg })
          return resolve(res)
        }
        return resolve(res)
      },
      // 响应失败
      fail(err) {
        uni.showToast({
          icon: 'none',
          title: '网络错误，换个网络试试',
        })
        reject(err)
      },
    })
  })
}
