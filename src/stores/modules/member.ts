import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'

export const useMemberStore = defineStore(
  'memberStore',
  () => {
    const activeMember = ref<any[]>([])

    const setActiveMemberList = (val: any[]) => {
      activeMember.value = val
    }

    const clearActiveMemberList = () => {
      activeMember.value = []
    }

    return {
      activeMember,
      setActiveMemberList,
      clearActiveMemberList,
    }
  },
  // TODO: 持久化
  {},
)
