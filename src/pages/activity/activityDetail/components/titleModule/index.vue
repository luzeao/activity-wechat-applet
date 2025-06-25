<template>
  <titleModuleCount
    v-if="titleModuleCountId.some((item) => item == activityModule.titleBarModuleId)"
    :activityModule="activityModule"
  />
  <titleModuleNoCount
    v-if="titleModuleNoCountId.some((item) => item == activityModule.titleBarModuleId)"
    :activityModule="activityModule"
  />
  <titleModuleNoTitle
    v-if="titleModuleNoTitleId.some((item) => item == activityModule.titleBarModuleId)"
    :activityModule="activityModule"
  />
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import titleModuleCount from './components/titleModuleCount.vue'
import titleModuleNoCount from './components/titleModuleNoCount.vue'
import titleModuleNoTitle from './components/titleModuleNoTitle.vue'

const titleModuleCountId = [
  '1934426839314436098',
  '1934555903668883457',
  '1934563047239684097',
  '1934877152555143170',
  '1935257061060349953',
]
const titleModuleNoCountId = ['1935518035214438401']
const titleModuleNoTitleId = ['1935515791391821825']

const props = defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
