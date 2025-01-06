import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'

export const useActivityStore = defineStore(
  'activity',
  () => {
    let groupList = reactive<any>([])

    const setGroupList = (val: any[]) => {
      groupList.splice(0, groupList.length, ...val)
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
