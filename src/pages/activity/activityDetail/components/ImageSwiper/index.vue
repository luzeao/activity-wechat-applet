<template>
  <ImageSwiperOne
    v-if="activityModule.imageSwiperModule === 'imageSwiperModuleOne'"
    :activityId="activityModule.activityId"
  />
</template>

<script lang="ts" setup>
import ImageSwiperOne from './components/imageSwiperOne.vue'

defineProps({
  activityModule: {
    type: Object,
    required: true,
  },
})
</script>
