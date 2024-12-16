import { reactive, ref } from 'vue'
import { onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
function refreshHooks<T>(getList: Function, reset: Function) {
  const listInfo = ref<Record<string, any>>({
    total: 0,
    pages: 1,
    size: 10,
    current: 1,
    finished: true,
  })
  onPullDownRefresh(() => {
    console.log('onPullDownRefresh')
    reset()
    requestList()
  })
  onReachBottom(() => {
    console.log('onReachBottom')
    console.log(listInfo.value)
    if (!listInfo.value.finished) {
      requestList()
    }
  })
  const requestList = async () => {
    try {
      await getList()
    } catch (e) {
      console.log(e)
    } finally {
      uni.stopPullDownRefresh()
    }
  }
  return {
    listInfo,
  }
}
export default refreshHooks
