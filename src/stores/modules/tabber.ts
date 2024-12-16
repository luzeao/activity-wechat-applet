import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getPagePath } from '@/utils/common'

const pageList = ['pages/index/index', 'pages/index/open', 'pages/index/my']
// 定义 Store
export const useTabberStore = defineStore(
  'tabber',
  () => {
    const page = getPagePath()
    // 当前选择索引
    const tabberIndex = ref<any>(pageList.indexOf(page))

    // 设置index
    const setTabberIndex = (val: any) => {
      tabberIndex.value = val
    }

    return {
      tabberIndex,
      setTabberIndex,
    }
  },
  // TODO: 持久化
  {},
)
