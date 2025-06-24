<template>
  <GroupGoodsList
    v-if="productModuleId.some((item) => item == activityModule.productModuleId)"
    :activityId="activityModule.activityId"
    :color="activityModule.backgroundColor"
  />
</template>

<script setup lang="ts">
import GroupGoodsList from './components/groupGoods.vue'

const productModuleId = [
  '1934421231643234306',
  '1934795110953881602',
  '1934815423850713089',
  '1934877579577233409',
  '1935257621297729537',
]
defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="scss" scoped></style>
