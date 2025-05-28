<template>
  <DanmuBoxOne v-if="activityModule.danmuModule === 'danmuModuleOne'" :activityId="activityModule.activityId" />
</template>

<script setup lang="ts">
import DanmuBoxOne from './components/DanmuBoxOne.vue'
const props = defineProps({
  activityModule: {
    type: Object,
    default: () => ({}),
  },
})
</script>
