<template>
  <MemberManage :hasSearch="false" ref="memberRef" itemmode="select" :max="maxlength">
    <template #footer>
      <view class="btn flex items-center justify-center" @click="addGroupUser">
        <!-- <uni-icons type="personadd-filled" size="30" color="white"></uni-icons> -->
        <view style="margin-left: 8rpx">确认选择</view>
      </view>
    </template>
  </MemberManage>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import MemberManage from '@/components/member-manage/index.vue'
import { useActivityStore } from '@/stores/activity'
const memberRef = ref()
import { storeToRefs } from 'pinia'
const activityStore = useActivityStore()
const { selectedMembers } = storeToRefs(activityStore)
const maxlength = ref(1)
const addGroupUser = () => {
  console.log(memberRef.value?.getActiveStudent(), '0000')
  selectedMembers.value = memberRef.value?.getActiveStudent()
  uni.navigateBack()
}

onMounted(() => {
  console.log(activityStore.activityInfo.remainingQuantity, 'activityStore.activityInfo.remainingQuantity')
  if (activityStore.activityInfo.remainingQuantity > 0) {
    maxlength.value = activityStore.activityInfo.remainingQuantity
  }
  console.log('memberRef', memberRef.value)
  memberRef.value?.init()
})
</script>

<style lang="scss" scoped>
.btn {
  height: 72rpx;
  width: 90%;
  margin-bottom: 16rpx;
  background: rgb(51, 111, 255);
  color: white;
  font-size: 14px;
  border-radius: 5px;
  margin: 0 auto;
  background: #8b6ef9;
  border-radius: 36rpx 36rpx 36rpx 36rpx;
}
</style>
