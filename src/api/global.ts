import { http } from '@/utils/http'

// 跳转到商家入驻小程序 参数
export const getAgencyAppletParams = <T>() => {
    return http<T>({
        url: '/api/component/navigate/registration/company/agency/applet/params',
        method: 'GET',
    })
}
