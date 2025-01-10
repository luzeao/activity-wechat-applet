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

import { getCustomerStudents, deleteCustomerStudent } from '@/api/customer'

import MemberManage from '@/components/member-manage/index.vue'

const memberRef = ref()

const studentsList = ref()
const addGroupUser = () => {
  uni.navigateTo({ url: '/pages/activity/group/add-member' })
}
const onSearch = useDebounce((val: string) => {
  console.log('onSearch', val)
}, 300)
const itemTap = async (data: any, type: string) => {
  console.log('itemTap', data, type)

  const { studentId } = data

  if (type === 'swipe') {
    const { code, msg } = await deleteCustomerStudent(studentId)
    if (code === 2000) {
      init()
    } else {
      uni.showToast({
        title: msg,
        icon: 'none',
      })
    }
    return
  }

  uni.navigateTo({ url: `/pages/activity/group/add-member?id=${studentId}` })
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

const init = async () => {
  const { data } = await getCustomerStudents()
  studentsList.value = data?.items || []
}

onLoad(() => {
  init()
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
