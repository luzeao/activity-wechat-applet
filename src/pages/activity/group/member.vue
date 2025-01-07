<template>
  <view @click="onClick" class="flex flex-col">
    <view class="btn flex items-center justify-center">请选择参团的成员</view>
    <view class="member-group">
      <view class="member-li" v-for="(item, key) in groupList" :key="key" :data="item">
        <MemberItem />
      </view>
    </view>
  </view>
</template>

<script setup>
import { useActivityStore } from '@/stores'

import MemberItem from '@/components/member-manage/member-item.vue'

const { groupList } = useActivityStore()

const onClick = () => {
  console.log('onClick')
  uni.navigateTo({
    url: `/pages/activity/group/member-manage`,
  })
}
</script>

<style scoped lang="scss">
.btn {
  margin: 8rpx 16rpx;
  height: 80rpx;
  background: rgb(247, 247, 249);
}
</style>
