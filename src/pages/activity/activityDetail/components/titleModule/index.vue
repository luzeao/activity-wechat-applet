<template>
  <TitleModuleOne
    v-if="activityModule.titleModule === 'titleModuleOne'"
    :backgroundId="activityModule.backgroundId"
    :activityId="activityModule.activityId"
  />
</template>

<script lang="ts" setup>
import TitleModuleOne from './components/titleModuleOne.vue'
defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
