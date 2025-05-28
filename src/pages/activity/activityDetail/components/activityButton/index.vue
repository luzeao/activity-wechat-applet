<template>
  <ActivityButtonOne
    v-if="activityModule.activityButtonModule === 'activityButtonModuleOne'"
    :activityId="activityModule.activityId"
  />
</template>

<script setup lang="ts">
import ActivityButtonOne from './components/activityButtonOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
