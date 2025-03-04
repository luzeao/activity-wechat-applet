import { ref } from 'vue'
import { apiCustomerSignIn } from '@/api/sign'
import { useUserStore } from '@/stores'

export const wxLogin = function () {
  return new Promise((resolve, reject) => {
    const userStore = useUserStore()
    wx.login({
      success(res) {
        if (res.code) {
          apiCustomerSignIn({
            code: res.code,
          }) //获取openid
            .then(
              function (v: any) {
                const userInfo = { ...v }
                console.log(userInfo, 'userInfo')

                console.log('准备存储token:', userInfo.data.token)

                userStore.setToken(userInfo.data.token)
                uni.setStorageSync('token', userInfo.data.token)

                userStore.setUserInfo(userInfo.data)
                console.log('存储后检查token:', uni.getStorageSync('token'))
                if (!userInfo.data.bindMobile) {
                  // uni.showModal({
                  //   title: '提示',
                  //   content: '请先绑定手机号',
                  //   confirmText: '前往绑定',
                  //   success: (res) => {
                  //     if (res.confirm) {
                  //       uni.navigateTo({
                  //         url: '/pages/login/index',
                  //       })
                  //     }
                  //   },
                  // })
                  return false
                }
                resolve(res.code)
              },
              function (error) {
                reject(error)
              },
            )
        } else {
          reject(res.errMsg)
        }
      },
    })
  })
}
// /*微信小程序登录*/
// const wechatAppLogin = function () {
//   /*登录提示*/
//   return new Promise((resolve, reject) => {
//     uni.showLoading({ title: '正在授权' })
//     uni.getUserProfile({
//       desc: '获取用户授权',
//       success: (res) => {
//         const userInfo = res.userInfo
//         console.log(userInfo)
//         wxLogin().then((code) => {
//           // 引用uni.login()封装
//           apiCustomerSignIn({
//             code: code,
//           }) //获取openid
//             .then(
//               function (v) {
//                 console.log(v)
//                 uni.hideLoading()
//                 uni.setStorageSync('useInfo', res.userInfo)
//                 uni.setStorageSync('openid', v.openid)
//                 // wx.navigateTo({
//                 //   url: '/pages/login/index',
//                 // })
//               },
//               function (error) {
//                 reject(error)
//               },
//             )
//         })
//       },
//       fail: (error) => {
//         reject(error)
//       },
//     })
//   })
// }
// module.exports = {
//   wechatAppLogin,
//   getPhoneNumber,
// }
