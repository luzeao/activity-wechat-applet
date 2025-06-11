<template>
  <PurchaseRecordOne :activityId="activityModule.activityId" />
</template>

<script setup lang="ts">
import PurchaseRecordOne from './components/purchaseRecordOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
