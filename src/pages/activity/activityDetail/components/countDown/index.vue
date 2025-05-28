<template>
  <CountDownOne
    v-if="activityModule.countdownModule === 'countdownModuleOne'"
    :activityId="activityModule.activityId"
  />
</template>

<script setup lang="ts">
import CountDownOne from './components/countDownOne.vue'
defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
