<template>
  <GroupGoodsList v-if="activityModule.goodsType === 'group'" :activityId="activityModule.activityId" />
  <SignGoodsList v-if="activityModule.goodsType === 'sign'" :activityId="activityModule.activityId" />
</template>

<script setup lang="ts">
import GroupGoodsList from './components/groupGoods.vue'
import SignGoodsList from './components/signGoods.vue'
defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="scss" scoped></style>
