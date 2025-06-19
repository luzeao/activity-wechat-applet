<template>
  <ActivityWatchingOne :activityId="activityModule.activityId" :color="activityModule.backgroundColor" />
</template>

<script setup lang="ts">
import ActivityWatchingOne from './components/activityWatchingOne.vue'

defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
