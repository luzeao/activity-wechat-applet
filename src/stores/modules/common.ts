import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'

// 定义 Store
export const useCommonStore = defineStore(
  'common',
  () => {
    // 保存经纬度
    const commonData = reactive<Record<string, any>>({
      lng: '',
      lat: '',
      cityId: null,
      cityName: '',
      districtId: null,
      districtName: '',
      provinceId: null,
      provinceName: '',
      streetName: '',
    })
    // 保存信息
    const setCommonData = (val: any, keys: string[] | string) => {
      if (Array.isArray(keys)) {
        keys.forEach((v) => {
          if (val?.[v]) commonData[v] = val[v]
        })
      } else {
        commonData[keys] = val
      }
    }

    return {
      commonData,
      setCommonData,
    }
  },
  // // TODO: 持久化
  // {
  //   persist: {
  //     // 调整为兼容多端的API
  //     storage: {
  //       setItem(key, value) {
  //         uni.setStorageSync(key, value)
  //       },
  //       getItem(key) {
  //         return uni.getStorageSync(key)
  //       },
  //     },
  //   },
  // },
)
