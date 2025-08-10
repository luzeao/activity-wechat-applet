<template>
  <headerModuleOne
    v-if="navigationBarModuleId.some((item) => activityModule.navigationBarModuleId == item)"
    :activityId="activityId"
  >
  </headerModuleOne>
  <headerModuleDumn
    v-if="navigationBarModuleIdTwo.some((item) => activityModule.navigationBarModuleId == item)"
    :activityId="activityId"
  >
  </headerModuleDumn>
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

const navigationBarModuleId = ['1951190644994142210']
const navigationBarModuleIdTwo = ['1951190709582229505']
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
