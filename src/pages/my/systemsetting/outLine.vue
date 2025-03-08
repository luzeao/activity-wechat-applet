<template>
  <div>
    <web-view :src="viewSrc"></web-view>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const viewSrc = ref<string>()

onLoad((options) => {
  const { title, src } = options
  viewSrc.value = src
  uni.setNavigationBarTitle({ title })
})
</script>

<style scoped></style>
