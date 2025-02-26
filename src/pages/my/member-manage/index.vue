<template>
  <MemberManage :hasSearch="false" ref="memberRef">
    <template #footer>
      <view class="btn flex items-center justify-center" @click="addGroupUser">
        <!-- <uni-icons type="personadd-filled" size="30" color="white"></uni-icons> -->
        <view class="text" style="margin-left: 8rpx">添加成员</view>
      </view>
    </template>
  </MemberManage>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import MemberManage from '@/components/member-manage/index.vue'

const memberRef = ref()
const addGroupUser = () => {
  uni.navigateTo({ url: '/pages/activity/group/add-member' })
}
onMounted(() => {
  memberRef.value?.init()
})
</script>

<style lang="scss" scoped>
.btn {
  width: 632rpx;
  height: 72rpx;
  margin-bottom: 16rpx;
  background: #8b6ef9;
  border-radius: 36rpx;
  margin: auto;

  .text {
    font-size: 24rpx;
    color: white;
  }
}
</style>
