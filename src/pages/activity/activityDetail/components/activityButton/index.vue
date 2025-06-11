<template>
  <ActivityButtonOne :activityModule="activityModule" />
</template>

<script setup lang="ts">
import ActivityButtonOne from './components/activityButtonOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
