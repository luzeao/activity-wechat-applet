<template>
  <MemberManage :hasSearch="false" ref="memberRef" @onSearch="onSearch" :items="studentsList" @item-tap="itemTap">
    <template #footer>
      <view class="btn flex items-center justify-center" @click="addGroupUser">
        <uni-icons type="personadd-filled" size="30" color="white"></uni-icons>
        <view style="margin-left: 8rpx" @click="onClick">添加学员</view>
      </view>
    </template>
  </MemberManage>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useDebounce } from '@/utils/common'

import { getCustomerStudents } from '@/api/customer'

import MemberManage from '@/components/member-manage/index.vue'

const memberRef = ref()

const studentsList = ref()
const addGroupUser = () => {
  console.log('addGroupUser', memberRef.value?.getActiveIds())
  uni.navigateTo({ url: '/pages/activity/group/add-member' })
}
const onSearch = useDebounce((val: string) => {
  console.log('onSearch', val)
}, 300)
const itemTap = (val: string, type: string) => {
  console.log('itemTap', val, type)
}

const list = [
  { ids: '1', name: '张三' },
  { ids: '2', name: '李四' },
  { ids: '3', name: '克里斯' },
  { ids: '4', name: '李三光' },
  { ids: '5', name: '李三光' },
  { ids: '6', name: '李三光' },
  { ids: '7', name: '李三光' },
  { ids: '8', name: '李三光' },
  { ids: '9', name: '李三光' },
  { ids: '10', name: '李三光' },
  { ids: '11', name: '李三光' },
]

const onClick = () => {
  console.log('onClick')
  uni.navigateTo({ url: `/pages/activity/group/add-member` })
}

onLoad(async () => {
  const { data } = await getCustomerStudents()
  studentsList.value = data?.items || []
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
