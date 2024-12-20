import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'

export const useActivityStore = defineStore(
  'activity',
  () => {
    let groupList = reactive([])

    const setGroupList = (val: any[]) => {
      groupList = reactive(val)
    }

    const clearGroupList = () => {
      groupList = reactive([])
    }

    return {
      groupList,
      setGroupList,
      clearGroupList,
    }
  },
  // TODO: 持久化
  {},
)
