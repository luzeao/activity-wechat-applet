<template>
  <StoreInfoOne
    :activityModule="activityModule"
    :showMap="activityModule.merchantStoreModuleId === 'storeInfoModuleOne'"
    :color="activityModule.backgroundColor"
  />
</template>

<script setup lang="ts">
import StoreInfoOne from './components/storeInfoOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
