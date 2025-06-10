<template>
  <CountDownOne :activityModule="activityModule" />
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
