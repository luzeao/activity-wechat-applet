import { reactive } from 'vue'
import { defineStore } from 'pinia'
import { getCustomerInfoAPI } from '@/https/customer/index'
export interface AccountConfig {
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
   * 开启推荐达人
   */
  enableRecommendExpert: boolean

  /**
   * 推荐达人渠道
   */
  recommendExpertChannel: number
}

export const useAccountStore = defineStore(
  'account',
  () => {
    /**
     * 账户配置信息
     */
    const config = reactive<AccountConfig>({
      token: null,
      openId: null,
      nickName: null,
      phoneNumber: null,
      gender: null,
      avatarUrl: null,
      promoter: false,
      enableRecommendExpert: false,
      recommendExpertChannel: null,
    })

    /**
     * 获取账户配置信息
     * @returns
     */
    const getAccountConfig = async (): AccountConfig => {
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

    const setToken = (token: string) => {
      config.token = token
    }

    const setOpenId = (openId: string) => {
      config.openId = openId
    }

    const clearConfig = () => {
      config.token = null
      config.openId = null
      config.nickName = null
      config.phoneNumber = null
      config.avatarUrl = null
      config.gender = null
      config.promoter = false
      config.enableRecommendExpert = false
      config.recommendExpertChannel = null
    }

    return {
      config,
      getAccountConfig,
      setToken,
      setOpenId,
      clearConfig,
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
