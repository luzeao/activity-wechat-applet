<template>
  <GroupGoodsList v-if="activityModule.goodsType === 'group'" />
  <SignGoodsList v-if="activityModule.goodsType === 'sign'" />
</template>

<script setup lang="ts">
import GroupGoodsList from './components/GroupGoodsList/index.vue'
import SignGoodsList from './components/SignGoodsList/index.vue'
defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="scss" scoped></style>
