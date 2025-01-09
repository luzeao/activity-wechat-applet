import { reactive, ref } from 'vue'
import { resetObject } from '@/utils/common'
import { onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'

const refreshListHooks = (fetchItems: Function, params: any) => {
  const recordItems = ref<any[]>([])

  const isLoading = ref(false)
  const lasPagesize = ref(0)

  // 是否已完成
  const finished = ref(false)

  const filterParams = reactive(Object.assign({}, params || {}))
  const requestList = async () => {
    try {
      isLoading.value = true
      const { data } = await fetchItems(filterParams)
      const { items: newItems, finished: _finished } = data
      finished.value = _finished
      console.log('newItems', newItems, lasPagesize)
      if (!newItems) return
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

  const resetFilter = (cb?: Function) => {
    console.log('resetFilter', params)
    resetObject(filterParams, params)
    lasPagesize.value = 0
    recordItems.value = []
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
    finished,
  }
}

export const refreshPageHooks = (fetchItems: Function, params: any) => {
  const { recordItems, filterParams, requestList, resetFilter, setFilter, lasPagesize, isLoading, finished } =
    refreshListHooks(fetchItems, params)

  onPullDownRefresh(() => {
    console.log('onPullDownRefresh')
    resetFilter()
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
    setFilter,
    lasPagesize,
    isLoading,
    finished,
  }
}

export default refreshListHooks
