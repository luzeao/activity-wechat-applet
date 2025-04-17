<template>
  <image
    :src="currentSrc"
    :class="customClass"
    :style="styleObject"
    :lazy-load="lazyLoad"
    :show-menu-by-longpress="showMenuByLongpress"
    :mode="mode"
    @error="handleImageError"
    @load="handleImageLoad"
    @click="handleClick"
  ></image>
</template>

<script setup lang="ts">
import { localImageUrl } from '@/utils/common'
import { ref, computed, watch } from 'vue'

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  mode: {
    type: String,
    default: 'scaleToFill',
  },
  customClass: {
    type: String,
    default: '',
  },
  style: {
    type: [String, Object],
    default: '',
  },
  lazyLoad: {
    type: Boolean,
    default: false,
  },
  showMenuByLongpress: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'image',
  },
})

const emit = defineEmits(['error', 'load', 'click'])

const currentSrc = ref(props.src)

// 将style转换为对象形式
const styleObject = computed(() => {
  if (typeof props.style === 'string') {
    // 如果是字符串，保持原样
    return props.style
  }
  return props.style
})

// 监听src变化
watch(
  () => props.src,
  (newVal) => {
    currentSrc.value = newVal
  },
  {
    immediate: true,
  },
)

const handleImageError = (e: any) => {
  if (props.type == 'user') {
    currentSrc.value = localImageUrl('images/customer-error.png')!
  } else {
    currentSrc.value = localImageUrl('images/image-error.png')!
  }
  emit('error', e)
}

const handleImageLoad = (e: any) => {
  emit('load', e)
}

const handleClick = (e: any) => {
  emit('click', e)
}
</script>
<style lang="scss">
image {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
