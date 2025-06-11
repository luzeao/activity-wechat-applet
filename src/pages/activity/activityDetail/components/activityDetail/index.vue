<template>
  <ActivityDetailOne :activityId="activityModule.activityId" />
</template>

<script setup lang="ts">
import ActivityDetailOne from './components/activityDetailOne.vue'
defineProps<{
  activityModule: any
}>()
</script>
