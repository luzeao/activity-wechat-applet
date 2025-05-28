<template>
  <ActivityWatchingOne v-if="activityModule.watchModule === 'watchModuleOne'" />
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
