import { apiHomeCityPoint } from '@/api/activity'
import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
interface LocationState {
  longitude: number | null | undefined
  latitude: number | null | undefined
  cityName: string | null | undefined
  cityId: number | null | undefined
}

// 定义 Store
export const useLocationStore = defineStore(
  'location',
  () => {
    const userLocation = reactive<LocationState>({
      longitude: null,
      latitude: null,
      cityName: null,
      cityId: null,
    })

    const getWxLocation = async (): Promise<LocationState> => {
      return new Promise((resolve) => {
        uni.getLocation({
          type: 'wgs84',
          success: async ({ longitude: lng, latitude: lat }) => {
            // console.log(lng, lat, 'getLocation')
            const { data } = await apiHomeCityPoint({
              lng,
              lat,
            })
            const result: LocationState = {
              longitude: lng,
              latitude: lat,
              cityName: data.cityName,
              cityId: data.cityId,
            }
            resolve(result)
          },
        })
      })
    }

    const getLocation = async (): Promise<LocationState> => {
      // const { cityId, cityName } = userLocation
      if (userLocation.cityId) {
        return userLocation
      }
      const { cityId, cityName, longitude, latitude } = await getWxLocation()
      userLocation.cityId = cityId
      userLocation.cityName = cityName
      userLocation.longitude = longitude
      userLocation.latitude = latitude
      return userLocation
    }

    const setCityInfo = (cityId: number, cityName: string) => {
      userLocation.cityId = cityId
      userLocation.cityName = cityName
    }

    return {
      getWxLocation,
      getLocation,
      setCityInfo,
      userLocation,
    }
  },
  // TODO: 持久化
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
