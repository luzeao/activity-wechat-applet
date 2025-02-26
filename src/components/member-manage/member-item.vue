<template>
  <uni-swipe-action-item
    :right-options="options"
    @click="onSwipeClick"
    v-if="props.mode === 'primary'"
    style="margin-bottom: 16rpx"
  >
    <view :class="['flex member-item items-center']" @click="onClick">
      <view
        class="flex items-center justify-center avatar"
        style="width: 104rpx; height: 104rpx; border-radius: 50%; background: rgb(51, 111, 255); overflow: hidden"
      >
        <image :src="props.data.avatarUrl" style="width: 100%; height: 100%" />
        <view class="text" v-if="!props.data.avatarUrl">{{ props.data?.studentName[0] }}</view>
      </view>
      <view class="flex-1" style="padding-left: 22rpx">
        <view class="flex">
          <view class="title" style="margin-right: 22rpx">{{ props.data?.studentName }}</view>
          <view>{{ props.data.phoneNumber }}</view>
        </view>

        <view class="infos flex gap-8" style="padding: 8rpx 0">
          <view>{{ props.data.gender ? '男' : '女' }}</view>
          <view>{{ age }}岁</view>
          <view v-show="props.data.height">{{ props.data.height }}cm</view>
          <view v-show="props.data.weight">{{ props.data.weight }}kg</view>
        </view>
      </view>
      <view class="icon" v-if="linkIcon">
        <uni-icons type="right" size="22" color="#c0c4cc"></uni-icons>
      </view>
    </view>
  </uni-swipe-action-item>
  <view
    v-else-if="props.mode === 'select'"
    :class="['flex member-item items-center', active && 'active']"
    @click="onClick"
  >
    <view
      class="flex items-center justify-center"
      style="width: 104rpx; height: 104rpx; border-radius: 50%; background: rgb(51, 111, 255)"
    >
      <image :src="props.data.avatarUrl" style="width: 100%; height: 100%; border-radius: 50%" />
    </view>
    <view class="flex-1" style="padding-left: 22rpx">
      <view class="flex">
        <view class="title" style="margin-right: 22rpx">{{ props.data?.studentName }}</view>
        <view>{{ props.data.phoneNumber }}</view>
      </view>

      <view class="infos flex gap-8" style="padding: 8rpx 0">
        <view>{{ props.data.gender ? '男' : '女' }}</view>
        <view>{{ age }}岁</view>
        <view v-show="props.data.height">{{ props.data.height }}cm</view>
        <view v-show="props.data.weight">{{ props.data.weight }}kg</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch, toRaw, computed } from 'vue'
import dayjs from 'dayjs'

interface ItemData {
  // 根据实际数据结构定义
  studentId: string
  name: string
  [key: string]: string
}

const props = withDefaults(
  defineProps<{
    data: ItemData
    actives?: []
    mode: string
    linkIcon?: Boolean
  }>(),
  {
    mode: 'primary',
  },
)
const emits = defineEmits(['onClick'])

const options: any[] = [
  {
    text: '删除',
    style: {
      backgroundColor: '#dd524d',
    },
  },
]
const age = computed(() => {
  return dayjs().diff(props.data.birthday, 'year')
})

const onClick = () => {
  emits('onClick', props.data, 'view')
}

const onSwipeClick = () => {
  emits('onClick', props.data, 'swipe')
}

const active = ref<any>()

watch(
  () => props.actives,
  (val) => {
    active.value = toRaw(val)?.includes(props.data.studentId)
  },
  {
    immediate: true,
    deep: true,
  },
)
</script>

<style scoped lang="scss">
.avatar {
  position: relative;

  .text {
    position: absolute;
    font-size: 52rpx;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #fff;
  }
}

.member-item {
  padding: 30rpx 26rpx;
  border: 1px solid transparent;
  background: white;
  border-radius: 12rpx;
  height: 164rpx;

  font-size: 14px;
  color: #5c5869;

  .title {
    font-size: 16px;
    color: #13111a;
  }

  &.active {
    background: #eee9ff;
    border-color: #761cf5;
  }
}
</style>
