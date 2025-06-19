<template>
  <PurchaseRecordOne :activityId="activityModule.activityId" :color="activityModule.backgroundColor" />
</template>

<script setup lang="ts">
import PurchaseRecordOne from './components/purchaseRecordOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
