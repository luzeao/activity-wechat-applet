import { http } from '@/utils/http'

// 微信小程序绑定手机号码
export const apiCustomerBindMobile = <T>(data: any) => {
  return http<T>({
    url: '/api/customer/bind/authorized/phoneNumber',
    method: 'POST',
    data,
  })
}

// 微信小程序授权登录
export const apiCustomerSignIn = <T>(data: any) => {
  return http<T>({
    url: '/api/customer/authorized/signIn',
    method: 'POST',
    data,
  })
}
// 更新客户头像
export const apiCustomerUpdateAvatar = <T>(data: any) => {
  return http<T>({
    url: '/api/account/wechat/applet/updateAvatar',
    method: 'PUT',
    data,
  })
}

// 更新客户性别
export const apiCustomerUpdateGender = <T>(data: any) => {
  return http<T>({
    url: '/api/account/wechat/applet/updateGender',
    method: 'PUT',
    data,
  })
}

// 更新客户昵称
export const apiCustomerUpdateNickName = <T>(data: any) => {
  return http<T>({
    url: '/api/account/wechat/applet/updateNickName',
    method: 'PUT',
    data,
  })
}
//微信小程序退出登录
export const apiCustomerSignOut = <T>() => {
  return http<T>({
    url: '/api/customer/signOut',
    method: 'PUT',
  })
}
