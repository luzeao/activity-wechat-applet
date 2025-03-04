import { useUserStore } from '@/stores'
import { wxLogin } from '@/core/sign/index'
import { isNotEmpty } from '@/utils/common'

// const baseURL = process.env.NODE_ENV === 'development' ? '' : import.meta.env.VITE_HTTP
const baseURL = import.meta.env.MODE === 'development' ? import.meta.env.VITE_HTTP_DEV : import.meta.env.VITE_HTTP_PROD
// const baseURL = 'https://customer-applet-api.qieziyk.com'
// const baseURL = import.meta.env.VITE_HTTP_PROD
// 拦截器配置
const httpInterceptor = {
  // 拦截前触发
  invoke(options: UniApp.RequestOptions) {
    // 非 http 开头需拼接地址
    if (!options.url.startsWith('http')) {
      options.url = baseURL + options.url
    }
    options.timeout = 10000
    // 添加请求头标识
    options.header = {
      'request-client': 'wechart-app',
      ...options.header,
    }
    // 添加 token 请求头标识
    const userStore = useUserStore()
    const token = userStore?.token
    if (token) {
      options.header.Authorization = `Bearer ${token}`
    }
  },
}

// 拦截 request 请求
uni.addInterceptor('request', httpInterceptor)
// 拦截 uploadFile 文件上传
uni.addInterceptor('uploadFile', httpInterceptor)

/**
 * 请求函数
 * @param  UniApp.RequestOptions
 * @returns Promise
 */
// Data类型根据后台返回数据去定义
type Data<T> = {
  code: string | number
  msg: string
  data: T | Record<string, any>
}
export const http = <T>(options: UniApp.RequestOptions, navtype?: string) => {
  return new Promise<Data<T>>((resolve, reject) => {
    uni.request({
      ...options,
      // 响应成功
      async success(response) {
        const userStore = useUserStore()
        const res: any = response.data
        const { code, msg, data } = res
        const outCode = [3003, 3004, 3005, 4004]
        if (outCode.includes(code)) {
          // const { confirm } = await uni.showModal({
          //   title: '提示',
          //   content: '登录已过期',
          //   confirmText: '授权登录',
          // })

          // if (confirm) {
          //   userStore.clearAll()
          //   await wxLogin()
          // }
          // userStore.clearAll()
          // await wxLogin()
          return reject(data)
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
