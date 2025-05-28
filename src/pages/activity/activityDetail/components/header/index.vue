<template>
  <headerModuleOne
    v-if="activityModule.headerModule === 'headerModuleOne'"
    :activityId="activityModule.activityId"
  ></headerModuleOne>
</template>

<script lang="ts" setup>
import headerModuleOne from './components/headerModuleOne.vue'

defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
