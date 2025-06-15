<template>
  <headerModuleOne
    v-if="activityModule.navigationBarModuleId === '1934093430058749953'"
    :activityId="activityId"
  ></headerModuleOne>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import headerModuleOne from './components/headerModuleOne.vue'

const props = defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})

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
