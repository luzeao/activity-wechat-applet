<template>
  <ActivityButtonOne :activityModule="activityModule" :color="activityModule.backgroundColor" />
</template>

<script setup lang="ts">
import ActivityButtonOne from './components/activityButtonOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
