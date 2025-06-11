<template>
  <!-- v-if="activityModule.storeInfoModule === 'storeInfoModuleOne'" -->
  <StoreInfoOne :activityModule="activityModule" />
</template>

<script setup lang="ts">
import StoreInfoOne from './components/storeInfoOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
