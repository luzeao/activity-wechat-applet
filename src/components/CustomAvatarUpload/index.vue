<template>
  <button class="avatar-container" hover-class="none" open-type="chooseAvatar" @chooseavatar="handleChooseAvatarUpload">
    <view class="image-box" v-if="avatarUrl">
      <image :src="avatarUrl" mode="aspectFill" />
    </view>
    <view class="default-avatar" v-else>
      <view class="text">{{ nameAvatar }}</view>
      <image class="camera-icon" :src="localImageUrl('images/avatar-bg.png')" />
    </view>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ProjectFileDirectoryEnums } from '@/types/enums.d'
import { useUploadFile } from '@/core/hooks/useUploadFile'
import { localImageUrl } from '@/utils/common'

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

const { httpUploadFile } = useUploadFile(ProjectFileDirectoryEnums.MpCustomerAvatar)

const handleChooseAvatarUpload = async (e) => {
  const rawFile = e.detail.avatarUrl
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
      z-index: 10;
    }
  }
  .image-box {
    width: 100%;
    height: 100%;
    image {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
