<template>
  <view class="video">
    <view class="video-box" v-if="isNotEmpty(src)" @click="changeStateMusic">
      <image :class="['img', { active: musicActive }]" :src="localImageUrl('icons/music.png')"> </image>
      <view class="text">{{ musicActive ? '播放中' : '已暂停' }}</view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { isNotEmpty, localImageUrl } from '@/utils/common'
import { onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
})
const musicActive = ref<boolean>(false)
let audio: any = {}
/**
 * 初始化音乐播放器
 * @param src 音乐地址
 */
const initAudio = (src: string) => {
  audio = uni.createInnerAudioContext()
  audio.autoplay = true
  audio.loop = true
  audio.src = src
  audio.onPlay(() => {})
  audio.onError((res: any) => {})
  musicActive.value = true
}

/**
 * 切换音乐播放状态
 */
const changeStateMusic = () => {
  if (audio) {
    if (musicActive.value) {
      musicActive.value = false
      audio.pause()
    } else {
      musicActive.value = true
      audio.play()
    }
  }
}

const pause = () => {
  if (audio) {
    musicActive.value = false
    audio.pause()
  }
}

/**
 * 释放音乐播放器资源
 */
const disposeAudio = () => {
  if (audio && isNotEmpty(props.src)) {
    audio.stop()
    audio.destroy()
    audio = null
    musicActive.value = false
  }
}
onUnmounted(() => {
  disposeAudio()
})

watch(
  props,
  (val) => {
    if (isNotEmpty(val.src)) {
      initAudio(val.src)
    }
  },
  {
    immediate: true,
    deep: true,
  },
)
defineExpose({
  pause,
  changeStateMusic,
})
</script>
<style lang="scss" scoped>
.video {
  position: fixed;
  right: 20rpx;
  top: 176rpx;
  z-index: 10;
  .video-box {
    width: 100rpx;
    height: 136rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.7);
    border-radius: 14rpx;
    .img {
      width: 64rpx;
      height: 64rpx;

      &.active {
        animation: rotate 5s linear infinite;
      }
    }
    .text {
      font-size: 20rpx;
      color: #13111a;
      margin-top: 16rpx;
    }
  }
}
@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
