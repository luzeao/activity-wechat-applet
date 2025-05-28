<template>
  <FullGroupOne
    v-if="activityModule.fullGroupModule === 'fullGroupModuleOne'"
    :activityId="activityModule.activityId"
  />
</template>

<script setup lang="ts">
import FullGroupOne from './components/fullGroupOne.vue'

defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
