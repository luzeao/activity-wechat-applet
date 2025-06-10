<template>
  <GroupGoodsList :activityId="activityModule.activityId" />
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
