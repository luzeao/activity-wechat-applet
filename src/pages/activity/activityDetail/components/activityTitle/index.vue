<template>
  <ActivityTitleOne
    v-if="activityModule.activityTitleModule === 'activityTitleModuleOne'"
    :activityModule="activityModule"
  />
</template>

<script setup lang="ts">
import ActivityTitleOne from './components/activityTitleOne.vue'

defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
