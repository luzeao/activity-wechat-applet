import { reactive } from 'vue'
import { defineStore } from 'pinia'
import {} from '@/utils/common'
import {
  authAuthorizeAPI,
  authPhoneNumberAPI,
  getUserInfoAPI,
  getUserState,
  signInAPI,
  signOutAPI,
} from '@/https/customer'

interface AccountInfoType {
  /**
   * token
   */
  accessToken: string | undefined
  /**
   * 是否在线
   */
  online: boolean | undefined
  /**
   * 是否授权
   */
  authorized: boolean | undefined
  /**
   * 是否绑定手机号
   */
  bindMobile: boolean | undefined
  /**
   * 用户openId
   */
  openId: string | undefined
  /**
   * 客户姓名
   */
  customerName: string | undefined
  /**
   * 电话号码
   */
  phoneNumber: string | undefined
  /**
   * 客户性别
   */
  gender: boolean | undefined
  /**
   * 客户头像
   */
  avatarUrl: string | undefined
  /**
   * 是否达人
   */
  promoter: boolean | undefined
  /**
   * 开启推荐达人
   */
  enableRecommendExpert: boolean | undefined
  /**
   * 达人推荐渠道
   */
  recommendExpertChannel: number | undefined
  /**
   * 授权页面
   */
  authorizeUrl: string | undefined
}

const accountInfoOrigin = {
  accessToken: undefined,
  online: undefined,
  authorized: undefined,
  bindMobile: undefined,
  openId: undefined,
  customerName: undefined,
  phoneNumber: undefined,
  gender: undefined,
  avatarUrl: undefined,
  promoter: undefined,
  enableRecommendExpert: undefined,
  recommendExpertChannel: undefined,
  authorizeUrl: undefined,
}

export const useAccountStore = defineStore(
  'account',
  () => {
    const accountInfo = reactive<AccountInfoType>({ ...accountInfoOrigin })

    /**
     * 获取用户信息
     */
    const getAccountInfo = async () => {
      try {
        const res = await getUserInfoAPI()
        if (!res) {
          reset()
          return accountInfo
        }
        accountInfo.avatarUrl = res.avatarUrl
        accountInfo.customerName = res.customerName
        accountInfo.enableRecommendExpert = res.enableRecommendExpert
        accountInfo.gender = res.gender
        accountInfo.phoneNumber = res.phoneNumber
        accountInfo.promoter = res.promoter
        accountInfo.recommendExpertChannel = res.recommendExpertChannel

        return accountInfo
      } catch (err) {
        console.log(err, 'errr')
      }
    }

    /**
     * 获取用户状态
     */
    const getAccountState = async () => {
      const {
        code,
        data: { authorized, bindMobile, online },
      } = await getUserState()
      accountInfo.online = online
      accountInfo.bindMobile = bindMobile
      accountInfo.authorized = authorized
      return {
        online,
        authorized,
        bindMobile,
      }
    }

    /**
     * 授权手机号码
     * @param code 授权code
     */
    const authMobile = async (code: string): Promise<{ successful: boolean; msg: string }> => {
      const {
        data: { online, authorized, bindMobile },
        msg,
      } = await authPhoneNumberAPI(code)
      setTimeout(() => {
        getAccountInfo()
      }, 300)
      return { successful: bindMobile, msg }
    }

    /**
     * 登录获取authorized状态
     */
    const signIn = async () => {
      const res = await new Promise((reslove) => {
        wx.login({
          success: async ({ code }) => {
            const {
              data: {
                accessToken,
                openId,
                userState: { authorized, online, bindMobile },
              },
            } = await signInAPI(code)
            accountInfo.authorized = authorized
            accountInfo.online = online
            accountInfo.bindMobile = bindMobile
            accountInfo.openId = openId
            accountInfo.accessToken = accessToken
            reslove({ online, authorized, bindMobile })
          },
        })
      })
      return res
    }

    /**
     * 获取webview页面
     */
    const getAuthUrl = async () => {
      const {
        data: { authorizeUrl },
      } = await authAuthorizeAPI('pageInfo')
      accountInfo.authorizeUrl = authorizeUrl
      return {
        authorizeUrl,
      }
    }
    /**
     * 退出登录
     */
    const signOut = async () => {
      const {
        code,
        data: { message, successful },
      } = await signOutAPI()
      if (successful) {
        reset()
        return successful
      }
    }

    /**
     * 清除所有accountInfo
     */
    const reset = () => {
      accountInfo.accessToken = undefined
      accountInfo.authorizeUrl = undefined
      accountInfo.authorized = undefined
      accountInfo.avatarUrl = undefined
      accountInfo.bindMobile = undefined
      accountInfo.customerName = undefined
      accountInfo.enableRecommendExpert = undefined
      accountInfo.gender = undefined
      accountInfo.online = undefined
      accountInfo.openId = undefined
      accountInfo.phoneNumber = undefined
      accountInfo.promoter = undefined
      accountInfo.recommendExpertChannel = undefined
    }

    return {
      accountInfo,
      getAccountInfo,
      getAccountState,
      getAuthUrl,
      signIn,
      reset,
      signOut,
      authMobile,
    }
  },
  {
    persist: {
      // 调整为兼容多端的API
      storage: {
        setItem(key, value) {
          uni.setStorageSync(key, value)
        },
        getItem(key) {
          return uni.getStorageSync(key)
        },
      },
    },
  },
)
