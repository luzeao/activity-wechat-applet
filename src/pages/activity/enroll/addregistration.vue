<template>
  <MemberManage
    ref="memberRef"
    @onSearch="onSearch"
    :items="list"
    itemmode="select"
    @item-tap="itemTap"
    placeholder="请选择报名成员"
  >
    <template #footer>
      <view class="btn flex items-center justify-center" @click="addGroupUser">
        <uni-icons type="personadd-filled" size="30" color="white"></uni-icons>
        <view style="margin-left: 8rpx">确认选择</view>
      </view>
    </template>
  </MemberManage>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useDebounce } from '@/utils/common'
import MemberManage from '@/components/member-manage/index.vue'
import { getCustomerStudentList } from '@/api/user'
import { useActivityStore } from '@/stores/activity'
const memberRef = ref()
const activityStore = useActivityStore()
onLoad(() => {
  console.log(activityStore.activityInfo.activityId, '存放的id和报名费2')
  console.log(activityStore.selectedMembers, '已选成员2')
})
const addGroupUser = () => {
  const selectedIds = memberRef.value?.getActiveIds()
  console.log(selectedIds, '已选成员add')
  // selectedIds.forEach((id: any) => {
  //   const member = list.find(item => item.ids === id)
  //   if (member) {
  //     activityStore.addSelectedMember(member)
  //   }
  // })
  uni.navigateBack()
}
const onSearch = useDebounce((val: string) => {
  console.log('onSearch', val)
}, 300)
const itemTap = (val: string, type: string) => {
  console.log('itemTap', val, type)
}
const getStudentList = async () => {
  const res = await getCustomerStudentList()
  console.log(res, '获取客户学员')
}
getStudentList()
const list = [
  { ids: '1', name: '张三' },
  { ids: '2', name: '李四' },
  { ids: '3', name: '克里斯' },
  { ids: '4', name: '李三光' },
  { ids: '5', name: '李三光' },
]
</script>

<style lang="scss" scoped>
.btn {
  margin-bottom: 16rpx;
  background: #8b6ef9;
  color: white;
  font-size: 14px;
  height: 72rpx;
  line-height: 72rpx;
  border-radius: 72rpx;
}
</style>
