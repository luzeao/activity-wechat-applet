import { reactive, ref } from 'vue'
import { resetObject } from '@/utils/common'
import { onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'

const refreshListHooks = (fetchItems: Function, params: any) => {
  const recordItems = ref<any[]>([])

  const isLoading = ref(false)
  const lasPagesize = ref(0)

  const filterParams = reactive(Object.assign({}, params || {}))
  const requestList = async (type?: string) => {
    try {
      const newItems = await fetchItems()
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
      uni.stopPullDownRefresh()
    }
  }

  const resetFilter = (cb?: Function) => {
    resetObject(filterParams, params)
    lasPagesize.value = 0
    requestList()
    if (typeof cb === 'function') {
      cb()
    }
  }

  const setFilter = (queryParams: any) => {
    resetObject(filterParams, queryParams)
  }

  return {
    recordItems,
    filterParams,
    requestList,
    resetFilter,
    setFilter,
    lasPagesize,
    isLoading,
  }
}

export const refreshPageHooks = (fetchItems: Function, params: any) => {
  const { recordItems, filterParams, requestList, resetFilter, setFilter, lasPagesize, isLoading } = refreshListHooks(
    fetchItems,
    params,
  )

  onPullDownRefresh(() => {
    resetFilter()
  })

  onReachBottom(() => {
    requestList()
  })
}

export default refreshListHooks
