<template>
  <headerModuleOne
    v-if="navigationBarModuleId.some((item) => activityModule.navigationBarModuleId == item)"
    :activityId="activityId"
  >
  </headerModuleOne>
  <headerModuleDumn v-if="false" :activityId="activityId"> </headerModuleDumn>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import headerModuleOne from './components/headerModuleOne.vue'
import headerModuleDumn from './components/headerModuleDumn.vue'

const props = defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})

const navigationBarModuleId = [
  '1934420353737658370',
  '1934536926561406978',
  '1934537322742779906',
  '1934537609624784898',
  '1934538044423114754',
  '1934850164360581121',
  '1934850778884837377',
  '1934856092317224961',
  '1951190644994142210',
]
// 活动id
const activityId = ref('')

watch(
  () => props.activityModule,
  (newVal) => {
    activityId.value = newVal.activityId
  },
  {
    immediate: true,
    deep: true,
  },
)
</script>
