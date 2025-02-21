<template>
  <button class="avatar-view" hover-class="none" open-type="chooseAvatar" @chooseavatar="chooseavatar">
    <view class="avatar-btn">
      <image :src="imageUrl" mode="aspectFill" />
      <div class="text" v-if="!imageUrl && nick">{{ nick }}</div>
    </view>
    <image class="avatar-bg" :src="AvatarBg" v-if="!imageUrl"></image>
  </button>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ProjectFileDirectoryEnums } from '@/api/oss.d'
import { useUploadFile } from '@/core/hooks/useUploadFile'
import AvatarBg from '@/assets/images/avatar-bg.png'

const props = defineProps<{
  imgurl: string
  nick: string
}>()

const imageUrl = ref('')

const emits = defineEmits<{
  (e: 'update:imgKey', value: string): void
}>()

const { httpUploadFile } = useUploadFile(ProjectFileDirectoryEnums.AgencyMerchantCStudentAvatar)
const chooseavatar = async (e) => {
  const rawFile = e.detail.avatarUrl
  imageUrl.value = rawFile
  const fileKey = await httpUploadFile(rawFile)
  emits('update:imgKey', fileKey)
}

watch(
  () => props.imgurl,
  (val: string) => {
    console.log('imageUrlimageUrl', val)

    if (val) {
      imageUrl.value = val
    } else {
      imageUrl.value = ''
    }
  },
  {
    immediate: true,
  },
)
</script>

<style lang="scss" scoped>
.avatar-view {
  position: relative;
  width: 124rpx;
  height: 124rpx;
  overflow: visible;

  .avatar-bg {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 42rpx;
    height: 42rpx;
  }
}

.avatar-btn {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #8b6ef9;
  box-shadow: 0 0 4px #ccc;
  border-radius: 50%;

  .text {
    position: absolute;
    font-size: 52rpx;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #fff;
  }

  image {
    width: 100%;
    height: 100%;
  }
}
</style>
