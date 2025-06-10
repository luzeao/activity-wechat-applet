<template>
  <DanmuBoxOne :activityId="activityId" />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import DanmuBoxOne from './components/DanmuBoxOne.vue'
const props = defineProps({
  activityModule: {
    type: Object,
    require: true,
  },
})

const activityId = ref('')

watch(
  () => props.activityModule,
  (newVal) => {
    if (newVal) activityId.value = newVal.activityId
  },
  {
    immediate: true,
    deep: true,
  },
)
</script>
