<template>
  <swiper indicator-dots autoplay circular class="swiper" :style="{ height: getHeight }" @change="change">
    <swiper-item v-for="(item, index) in imageList" :key="item.id">
      <image :src="item.src" mode="widthFix" @load="(e) => getswiperImgH(e, index)" v-if="item.type === 'image'" />
      <video
        :src="item.src"
        :autoplay="index === swiperCurrent"
        v-if="item.type === 'video'"
        object-fit="cover"
        loop
        muted
        :id="'myVideo' + index"
      ></video>
    </swiper-item>
  </swiper>
</template>

<script lang="ts" setup>
import { isNotEmpty } from '@/utils/common'
import { computed, ref, watch } from 'vue'

interface ImageItem {
  src: string
  type: string
  id: number
}

const props = defineProps({
  imageList: {
    type: Array as () => ImageItem[],
    default: () => [],
    required: true,
  },
})

const imgheights = ref<Array<{ index: number; height: string }>>([])
const swiperCurrent = ref<number>(0)
const videoList = ref<Array<{ index: number; video: any }>>([])

const change = (e: any) => {
  swiperCurrent.value = e.detail.current
  videoList.value.forEach((item) => {
    item.video.pause()
  })
}

watch(
  swiperCurrent,
  (newVal) => {
    if (newVal !== undefined && props.imageList && props.imageList.length > 0) {
      if (props.imageList[newVal]?.type === 'video') {
        const video = videoList.value.find((item) => item.index === newVal)
        if (video && video.video) {
          video.video.play()
        }
      }
    }
  },
  { immediate: true, deep: true },
)

watch(
  () => props.imageList,
  (newVal) => {
    if (isNotEmpty(newVal)) {
      // 清空之前的视频列表
      videoList.value = []

      // 重新创建视频控制器
      newVal.forEach((item, index) => {
        if (item.type === 'video') {
          const videoContext = uni.createVideoContext('myVideo' + index)
          if (videoContext) {
            videoList.value.push({ index, video: videoContext })
          }
        }
      })
    }
  },
  { deep: true, immediate: true },
)

const getHeight = computed(() => {
  if (props.imageList && props.imageList.length > 0) {
    const currentIndex = swiperCurrent.value

    if (props.imageList[currentIndex]?.type === 'video') {
      return '400rpx'
    }

    if (props.imageList[currentIndex]?.type === 'image') {
      const height = imgheights.value.find((item) => item.index === currentIndex)?.height
      if (height) {
        return height
      }
    }
  }
  return '400rpx'
})

const getswiperImgH = (e: any, index: number) => {
  //获取当前屏幕的宽度
  const winWid = wx.getSystemInfoSync().windowWidth
  //图片高度
  const imgh = e.detail.height
  //图片宽度
  const imgw = e.detail.width
  //计算的高度值
  const swiperH = (winWid * imgh) / imgw + 'px'
  //把每一张图片的高度记录到数组里
  imgheights.value.push({ index, height: swiperH })
}
</script>

<style lang="scss" scoped>
.swiper {
  width: 100%;
  swiper-item {
    width: 100%;
    video {
      width: 100%;
      height: 400rpx;
    }
  }
}
</style>
