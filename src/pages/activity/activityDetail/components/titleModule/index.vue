<template>
  <TitleModuleOne
    v-if="titleBarModuleId.some((item) => item == activityModule.titleBarModuleId)"
    :activityModule="activityModule"
  />
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import TitleModuleOne from './components/titleModuleOne.vue'

const titleBarModuleId = [
  '1934426839314436098',
  '1934555903668883457',
  '1934563047239684097',
  '1934563564955209730',
  '1934877152555143170',
]

const props = defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
