import { defineStore } from 'pinia'

export const useActivityStore = defineStore('activity', {
  state: () => ({
    activityInfo: {
      activityId: '',
      registrationFee: '',
      activityType: '',
      groupRecordId: '',
      remainingQuantity: 0,
    },
    selectedMembers: [],
  }),

  actions: {
    setActivityInfo(info: any) {
      this.activityInfo = info
    },

    addSelectedMember() {
      this.selectedMembers.push()
    },

    removeSelectedMember(ids: string) {
      this.selectedMembers = this.selectedMembers.filter((m) => m.ids !== ids)
    },

    clearSelectedMembers() {
      this.selectedMembers = []
    },
  },

  getters: {
    totalAmount(): number {
      return this.selectedMembers.length * Number(this.activityInfo.registrationFee)
    },
  },
})
