<template>
  <web-view :src="src" />
</template>

<script lang="ts" setup>
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { useAccountStore } from '@/stores/index'
const { getAuthUrl } = useAccountStore()

const src = ref('')
onLoad(async () => {
  const { authorizeUrl } = await getAuthUrl()
  src.value = authorizeUrl
  console.log(authorizeUrl, 11111111111)
})
</script>
