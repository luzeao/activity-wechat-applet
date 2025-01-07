<template>
  <button class="avatar-btn" open-type="chooseAvatar" @chooseavatar="chooseavatar">
    <image open-type="chooseAvatar" :src="imageUrl" mode="aspectFill" />
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ProjectFileDirectoryEnums } from '@/api/oss.d'
import { useUploadFile } from '@/core/hooks/useUploadFile'

const imageUrl = ref('')

const emits = defineEmits<{
  (e: 'update:imgKey', value: string): void
}>()

const { httpUploadFile } = useUploadFile(ProjectFileDirectoryEnums.AgencyMerchantCAvatar)
const chooseavatar = async (e) => {
  const rawFile = e.detail.avatarUrl
  imageUrl.value = rawFile
  console.log('chooseavatar', rawFile)
  const fileKey = await httpUploadFile(rawFile)
  console.log('chooseavatar-upload', fileKey)
  emits('update:imgKey', fileKey)
}
</script>

<style lang="scss" scoped>
.avatar-btn {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  background: #ccc;
  box-shadow: 0 0 4px #ccc;

  image {
    width: 100%;
    height: 100%;
  }
}
</style>
