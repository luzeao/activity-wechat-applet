<template>
  <MemberManage :hasSearch="false" ref="memberRef" @onSearch="onSearch">
    <template #footer>
      <view class="btn flex items-center justify-center" @click="addGroupUser">
        <uni-icons type="personadd-filled" size="30" color="white"></uni-icons>
        <view style="margin-left: 8rpx">添加学员</view>
      </view>
    </template>
  </MemberManage>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import MemberManage from '@/components/member-manage/index.vue'

const memberRef = ref()
const addGroupUser = () => {
  // uni.navigateTo({ url: '/pages/activity/group/add-member' })
  console.log(memberRef.value?.getActiveStudent())
}
const onSearch = (val: string) => {
  console.log('onSearch', val)
}

onMounted(() => {
  console.log('memberRef', memberRef.value)
  memberRef.value?.init()
})
</script>

<style lang="scss" scoped>
.btn {
  height: 80rpx;
  margin-bottom: 16rpx;
  background: rgb(51, 111, 255);
  color: white;
  font-size: 14px;
  border-radius: 5px;
}
</style>
