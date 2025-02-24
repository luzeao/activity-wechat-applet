<template>
  <div>
    <web-view :src="src"></web-view>
  </div>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'

const src = ref('')

onLoad((options: any) => {
  src.value = options.src
  uni.setNavigationBarTitle({
    title: options.title,
  })
})
</script>

<style scoped></style>
