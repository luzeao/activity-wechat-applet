<template>
  <StoreInfoOne
    :activityModule="activityModule"
    :showMap="activityModule.merchantStoreModuleId === mapModuleId"
    :color="activityModule.backgroundColor"
  />
</template>

<script setup lang="ts">
import StoreInfoOne from './components/storeInfoOne.vue'
const mapModuleId = '1935259545770233858'
const storeInfoModuleId = '1935259624774144002'
defineProps<{
  activityModule: any
}>()
</script>
