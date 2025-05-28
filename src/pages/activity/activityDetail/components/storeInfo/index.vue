<template>
  <StoreInfoOne
    v-if="activityModule.storeInfoModule === 'storeInfoModuleOne'"
    :activityId="activityModule.activityId"
  />
</template>

<script setup lang="ts">
import StoreInfoOne from './components/storeInfoOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
