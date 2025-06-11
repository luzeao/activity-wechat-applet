<template>
  <GroupGoodsList
    v-if="activityModule.productModuleId === '1925847218042015745'"
    :activityId="activityModule.activityId"
  />
</template>

<script setup lang="ts">
import GroupGoodsList from './components/groupGoods.vue'
defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="scss" scoped></style>
