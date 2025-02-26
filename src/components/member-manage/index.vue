<template>
  <view class="member-view flex flex-col h-full">
    <view v-if="props.hasSearch" class="member-filter flex items-center">
      <uni-easyinput prefixIcon="search" v-model="value" placeholder="请输入内容" @input="input"></uni-easyinput>
    </view>
    <view :class="['grou-list', 'flex-1', 'overflow-auto']">
      <template v-if="$slots.item">
        <slot name="item" v-for="(item, key) in recordItems" :key="key" :item="item"></slot>
      </template>
      <template v-else>
        <ManageItem
          v-for="(item, key) in recordItems"
          :key="key"
          :mode="props.itemmode"
          @onClick="onClick"
          :data="item"
          :actives="actives"
          linkIcon
        />
      </template>
    </view>
    <view class="member-footer">
      <slot name="footer"></slot>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { onUnload, onLoad } from '@dcloudio/uni-app'
import { useDebounce } from '@/utils/common'
import { getCustomerStudents, deleteCustomerStudent } from '@/api/customer'

import ManageItem from './member-item.vue'

const recordItems = ref<any>()

const props = withDefaults(
  defineProps<{
    // 最大选择人数
    max?: number
    hasSearch?: boolean
    itemmode?: string
    defaultActives?: any
  }>(),
  {
    max: 5,
    hasSearch: true,
    itemmode: 'primary',
    defaultActives: [],
  },
)

const value = ref()

const emits = defineEmits(['item-tap', 'onSearch'])

const input = useDebounce((val: string) => {
  emits('onSearch', val)
}, 300)

const actives = ref<any>([])

const itemTap = async (data: any, type: string) => {
  const { studentId } = data

  if (type === 'swipe') {
    const { code, msg } = await deleteCustomerStudent(studentId)
    if (code === 2000) {
      // init()
    } else {
      uni.showToast({
        title: msg,
        icon: 'none',
      })
    }
    return
  }
  uni.navigateTo({
    url: `/pages/activity/group/add-member?id=${studentId}`,
    success: function (res) {
      res.eventChannel.emit('acceptDataOpenerPage', data)
    },
  })
}

const onClick = (data: any, type: string) => {
  // emits('item-tap', data, type)
  const { studentId: ids } = data
  if (type === 'swipe' || props.itemmode === 'primary') {
    itemTap(data, type)
    return
  }
  if (actives.value.includes(ids)) {
    // 如果已经存在，则移除
    actives.value = actives.value.filter((id) => id !== ids)
  } else {
    if (actives.value.length >= props.max) {
      uni.showToast({
        title: '数量已达上限',
        duration: 2000,
        icon: 'error',
      })
      return
    }
    // 否则添加
    actives.value.push(ids)
  }
}

watch(
  () => props.defaultActives,
  (val) => {
    actives.value = val
  },
  { deep: true, immediate: true },
)

const init = async () => {
  const { data }: { data: any } = await getCustomerStudents()
  recordItems.value = data?.items || []
}

defineExpose({
  getActiveStudent: () => {
    const activeIds = actives.value
    return recordItems.value.filter((item: any) => activeIds.includes(item.studentId))
  },
  getActiveIds: () => actives.value,

  init,
})
onLoad(() => {
  uni.$on('update', function (data) {
    if (data.update) init()
  })
})

onUnload(() => {
  uni.$off('update')
})
</script>

<script lang="ts">
/**
 * 解除样式隔离
 */
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

<style lang="scss" scoped>
.member-view {
  padding: 20rpx 16rpx;
}

.member-filter {
  margin-bottom: 18rpx;
}

::v-deep .uni-easyinput {
  border: 1px solid #8b6ef9;
  border-radius: 40rpx;
}

::v-deep .is-input-border {
  border-radius: 40rpx;
}

::v-deep .uni-easyinput__content-input {
  height: 80rpx;
  line-height: 80rpx;
}

.grou-list {
  display: flex;
  flex-direction: column;
  gap: 28rpx;
  padding-bottom: 28rpx;
}

.member-footer {
  height: 164rpx;
}
</style>
