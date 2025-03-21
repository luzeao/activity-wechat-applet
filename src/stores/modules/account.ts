import { reactive } from 'vue'
import { defineStore } from 'pinia'
import { isEmpty, isNotEmpty } from '@/utils/common'
import {
  checkOnlineAPI,
  wechatAppletSignInAPI,
  wechatAppletBindMobileAPI,
  getCustomerInfoAPI,
  wechatAppletSignOutAPI,
} from '@/https/customer/index'

export interface IAccountConfig {
  /**
   * 请求令牌
   */
  token: string

  /**
   * 账户openId
   */
  openId: string

  /**
   * 账户昵称
   */
  nickName: string

  /**
   * 手机号码
   */
  phoneNumber: string

  /**
   * 性别
   */
  gender: boolean

  /**
   * 客户头像URL
   */
  avatarUrl: string

  /**
   * 是否是活动达人
   */
  promoter: boolean

  /**
   * 是否查看金额
   */
  viewAmount: boolean

  /**
   * 开启推荐达人
   */
  enableRecommendExpert: boolean

  /**
   * 推荐达人渠道
   */
  recommendExpertChannel: number
}

export interface IAccountLoginState {
  /**
   * 是否登录
   */
  readonly isLogin: boolean

  /**
   * 是否绑定了手机号码
   */
  readonly isMobile: boolean

  /**
   * 是否是活动达人
   */
  readonly isPromoter: boolean
}

export const useAccountStore = defineStore(
  'account',
  () => {
    /**
     * 账户配置信息
     */
    const config = reactive<IAccountConfig>({
      token: null,
      openId: null,
      nickName: null,
      phoneNumber: null,
      gender: null,
      avatarUrl: null,
      promoter: false,
      viewAmount: true,
      enableRecommendExpert: false,
      recommendExpertChannel: null,
    })

    /**
     * 用户登录
     * @param code 授权code
     * @returns
     */
    const signIn = async (code: string): { openId: string; isAuthMobile: boolean } => {
      const { openId, bindMobile, token } = await wechatAppletSignInAPI(code)
      // 保存Token令牌和openId
      config.openId = openId
      config.token = token
      setTimeout(() => {
        getAccountConfig()
      }, 300)
      return { openId, isAuthMobile: bindMobile }
    }

    /**
     * 授权手机号码
     * @param code 授权code
     */
    const authMobile = async (code: string): { successful: boolean; msg: string } => {
      const {
        data: { state },
        msg,
      } = await wechatAppletBindMobileAPI({ code, openId: config.openId })
      setTimeout(() => {
        getAccountConfig()
      }, 300)
      return { successful: state, msg }
    }

    /**
     * 获取账户配置信息
     * @returns
     */
    const getAccountConfig = async (): IAccountConfig => {
      const { customerName, phoneNumber, gender, avatarUrl, promoter, enableRecommendExpert, recommendExpertChannel } =
        await getCustomerInfoAPI()
      config.nickName = customerName
      config.phoneNumber = phoneNumber
      config.avatarUrl = avatarUrl
      config.gender = gender
      config.promoter = promoter
      config.enableRecommendExpert = enableRecommendExpert
      config.recommendExpertChannel = recommendExpertChannel
      return config
    }

    /**
     * 检查用户登录状态
     * @returns 登录状态
     */
    const checkLoginState = async (): IAccountLoginState => {
      if (isEmpty(config.token)) {
        return { isLogin: false, isMobile: false, isPromoter: false }
      }
      const { online } = await checkOnlineAPI()
      if (!online) {
        return { isLogin: false, isMobile: false, isPromoter: false }
      }
      return { isLogin: true, isMobile: isNotEmpty(config.phoneNumber), isPromoter: config.promoter }
    }

    /**
     * 用户授权登录
     * @returns
     */
    const accountAuthorizeLogin = (): Promise<{ openId: string; isAuthMobile: boolean }> => {
      return new Promise((resolve, reject) => {
        wx.login({
          async success({ code }) {
            if (code) {
              const { openId, isAuthMobile } = await signIn(code)
              return resolve({ openId, isAuthMobile })
            } else {
              return reject({ errCode: -1, errMsg: 'wx.login获取code失败!' })
            }
          },
          fail({ errMsg, errno }) {
            return reject({ errCode: errno, errMsg })
          },
        })
      })
    }

    /**
     * 用户退出登录
     */
    const signOut = async () => {
      const { state } = await wechatAppletSignOutAPI()
      if (state) {
        clearConfig()
      }
    }

    /**
     * 设置是否查看金额
     * @param isView 是否查看
     */
    const setViewAmount = (isView: boolean) => {
      config.viewAmount = isView
    }

    /**
     * 清除配置
     */
    const clearConfig = () => {
      config.token = null
      config.openId = null
      config.nickName = null
      config.phoneNumber = null
      config.avatarUrl = null
      config.gender = null
      config.promoter = false
      config.viewAmount = true
      config.enableRecommendExpert = false
      config.recommendExpertChannel = null
    }

    return {
      config,
      signIn,
      authMobile,
      getAccountConfig,
      checkLoginState,
      accountAuthorizeLogin,
      setViewAmount,
      clearConfig,
      signOut,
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
