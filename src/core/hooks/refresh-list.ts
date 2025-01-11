import { reactive, ref } from 'vue'
import { resetObject } from '@/utils/common'
import { onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'

const refreshListHooks = (fetchItems: Function, params: any, Fixedparameters: any) => {
  const recordItems = ref<any[]>([])

  const isLoading = ref(false)
  const lasPagesize = ref(0)

  // 是否已完成
  const finished = ref(false)

  const filterParams = reactive(Object.assign({}, params || {}))
  const requestList = async () => {
    try {
      isLoading.value = true
      const { data } = await fetchItems({ ...filterParams, ...Fixedparameters })
      const { items: newItems, finished: _finished } = data
      finished.value = _finished
      if (!newItems) {
        recordItems.value = []
        return
      }
      if (lasPagesize.value > 0) {
        recordItems.value.splice(-lasPagesize.value)
      }

      recordItems.value = [...recordItems.value, ...newItems]

      if (newItems.length == filterParams.pageSize) {
        filterParams.pageIndex++
        lasPagesize.value = 0
      } else {
        lasPagesize.value = newItems.length
      }
    } catch (e) {
      console.log(e)
    } finally {
      isLoading.value = false
    }
  }

  const resetFilter = async (cb?: Function) => {
    resetObject(filterParams, params)
    lasPagesize.value = 0
    recordItems.value = []
    await requestList()
    if (typeof cb === 'function') {
      cb()
    }
  }

  const setFilter = (queryParams: any) => {
    resetObject(filterParams, queryParams)
  }

  const setFilterParams = (fieldKey: string, value: any) => {
    filterParams[fieldKey] = value
  }

  return {
    recordItems,
    filterParams,
    requestList,
    resetFilter,
    setFilterParams,
    setFilter,
    lasPagesize,
    isLoading,
    finished,
  }
}

export const refreshPageHooks = (fetchItems: Function, params: any, Fixedparameters: any) => {
  const {
    recordItems,
    filterParams,
    requestList,
    resetFilter,
    setFilter,
    setFilterParams,
    lasPagesize,
    isLoading,
    finished,
  } = refreshListHooks(fetchItems, params, Fixedparameters)

  onPullDownRefresh(() => {
    console.log('onPullDownRefresh')
    resetFilter(() => {
      uni.stopPullDownRefresh()
    })
  })

  onReachBottom(() => {
    console.log('onReachBottom')
    requestList()
  })

  return {
    recordItems,
    filterParams,
    requestList,
    resetFilter,
    setFilterParams,
    setFilter,
    lasPagesize,
    isLoading,
    finished,
  }
}

export default refreshListHooks
