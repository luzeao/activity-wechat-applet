import { useCommonStore } from '@/stores'
import { apiHomeCityPoint } from '@/api/activity'
export function uniGetLocation() {
  return new Promise<{
    lng: number
    lat: number
  }>((resolve, reject) => {
    const commonStore = useCommonStore()
    uni.getLocation({
      type: 'wgs84',
      success: (res) => {
        const params = { lng: res.longitude, lat: res.latitude }
        commonStore.setCommonData(params, ['lng', 'lat'])
        // 调用后端接口根据得到的经纬度获取地址
        // console.log(res, '根据经纬度获取地址')
        resolve(params)
      },
      // 若用户点击拒绝获取位置则弹出提示
      fail: (err) => {
        console.log(err)
        uni.showModal({
          content: '检测到您没打开获取位置功能权限，是否去设置打开？',
          confirmText: '确认',
          cancelText: '取消',
          success: (res) => {
            if (res.confirm) {
              uni.openSetting({
                success: (res) => {
                  uni.showToast({
                    title: '授权后请重新打开此页面',
                    icon: 'none',
                  })
                },
                fail: (err) => {
                  console.log(err)
                },
              })
            } else {
              uni.showToast({
                title: '获取地理位置授权失败',
                icon: 'none',
                success: () => {
                  // 返回上一页
                  // setTimeout(() => {
                  //   uni.showToast({
                  //     title: '返回上一页',
                  //     icon: 'none',
                  //   })
                  //   // uni.navigateBack({
                  //   //   delta: 1
                  //   // })
                  // }, 500)
                },
              })
            }
          },
        })
        const params: any = { lng: null, lat: null }
        commonStore.setCommonData(params, ['lng', 'lat'])
        // reject(err)
        resolve(params)
      },
    })
  })
}

export const useCustomLocation = () => {
  const commonStore = useCommonStore()
  const getLocation = async (): Promise<any> => {
    const params = await uniGetLocation()
    return params
  }

  const getHomeCityPoint = async (): Promise<any> => {
    const { lat, lng } = await getLocation()

    try {
      const res = await apiHomeCityPoint<Record<string, any>>({
        lat,
        lng,
      })
      const { data, code } = res
      if (code == 2000) {
        commonStore.setCommonData(data, [
          'cityId',
          'cityName',
          'districtId',
          'districtName',
          'provinceId',
          'provinceName',
          'streetName',
        ])
        return {
          ...data,
          lat,
          lng,
        }
      }
    } catch (e) {
      console.log(e)
    }
  }

  return {
    getLocation,
    getHomeCityPoint,
  }
}
