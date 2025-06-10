<template>
  <ImageSwiperOne :activityId="activityId" />
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import ImageSwiperOne from './components/imageSwiperOne.vue'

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
    if (newVal) activityId.value = newVal.activityId
  },
  {
    immediate: true,
    deep: true,
  },
)
</script>
