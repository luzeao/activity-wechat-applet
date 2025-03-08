<template>
  <button class="avatar-container" hover-class="none" open-type="chooseAvatar" @chooseavatar="handleChooseAvatarUpload">
    <image class="image-box" :src="avatarUrl" v-if="avatarUrl" mode="aspectFill" />
    <view class="default-avatar" v-else>
      <view class="text">{{ nameAvatar }}</view>
      <image class="camera-icon" :src="AvatarBg" />
    </view>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ProjectFileDirectoryEnums } from '@/api/oss.d'
import { useUploadFile } from '@/core/hooks/useUploadFile'
import AvatarBg from '@/assets/images/avatar-bg.png'

const props = defineProps<{
  nickName: string
  avatarUrl: string
}>()

const nameAvatar = computed(() => {
  if (props.nickName) {
    return props.nickName[0]
  }
  return ''
})

const emits = defineEmits<{
  (e: 'update:avatarUrl', value: string): void
  (e: 'uploaded', value: string): void
}>()

const { httpUploadFile } = useUploadFile(ProjectFileDirectoryEnums.AgencyMerchantCAvatar)

const handleChooseAvatarUpload = async (e) => {
  const rawFile = e.detail.avatarUrl
  emits('update:avatarUrl', rawFile)
  const fileKey = await httpUploadFile(rawFile)
  emits('uploaded', fileKey)
}
</script>

<style lang="scss" scoped>
.avatar-container {
  width: 64 * 2rpx;
  height: 58 * 2rpx;

  .default-avatar {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    position: relative;
    .text {
      width: 56 * 2rpx;
      height: 56 * 2rpx;
      line-height: 56 * 2rpx;
      text-align: center;
      font-size: 20 * 2rpx;
      font-weight: 500 * 2rpx;
      border-radius: 2 * 2rpx;
      background-color: #f8f7fa;
    }
    .camera-icon {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 20 * 2rpx;
      height: 20 * 2rpx;
    }
  }
  .image-box {
    width: 56 * 2rpx;
    height: 56 * 2rpx;
  }
}
</style>
