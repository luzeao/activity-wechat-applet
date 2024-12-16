import { useCommonStore } from '@/stores'
import { ref } from 'vue'
export function getLocation<T = () => {}>() {
  // return new Promise<void>((resolve, reject) => {
  //   uni.getLocation({
  //     type: 'wgs84',
  //     success: (res) => {
  //       console.log('当前位置的经度：' + res.longitude)
  //       console.log('当前位置的纬度：' + res.latitude)
  //       commonStore.setCommonData({ lng: res.longitude, lat: res.latitude }, ['lng', 'lat'])
  //       resolve()
  //     },
  //     fail: (error) => {
  //       reject(error)
  //     },
  //   })
  // })
  return new Promise<void>((resolve, reject) => {
    const commonStore = useCommonStore()
    uni.getLocation({
      type: 'wgs84',
      success: (res) => {
        commonStore.setCommonData({ lng: res.longitude, lat: res.latitude }, ['lng', 'lat'])
        // 调用后端接口根据得到的经纬度获取地址
        console.log(res, '根据经纬度获取地址')
        resolve()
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
        reject(err)
      },
    })
  })
}
