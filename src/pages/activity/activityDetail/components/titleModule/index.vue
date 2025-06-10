<template>
  <TitleModuleOne v-if="activityModule.titleBarModuleId === '1925869795980447745'" :activityModule="activityModule" />
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import TitleModuleOne from './components/titleModuleOne.vue'
const props = defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
