<template>
  <view class="verification-code-input">
    <input
      v-for="(digit, index) in digits"
      :key="index"
      type="tel"
      :value="digits[index]"
      @input="(event: any) => handleInput(index, event)"
      maxlength="1"
      class="input-field"
      :focus="index === activeIndex"
    />
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps({
  length: {
    type: Number,
    default: 4,
  },
})

const activeIndex = ref(0)

const emit = defineEmits(['update:value', 'valid'])

const digits = ref(Array(props.length).fill(''))
const inputRefs = ref<(HTMLInputElement | null)[]>(Array(props.length).fill(null))

// 不能使用v-model，否则会报错
const handleInput = (index: number, event: any) => {
  const value = event.target.value
  digits.value[index] = value
  if (digits.value[index].length === 1 && index < props.length - 1) {
    activeIndex.value = index + 1
  }
  emit('update:value', digits.value.join(''))
  validateCode()
}

const validateCode = () => {
  const isComplete = digits.value.every((digit) => digit !== '')
  emit('valid', isComplete)
}

watch(
  () => props.length,
  (newLength) => {
    digits.value = Array(newLength).fill('')
    inputRefs.value = Array(newLength).fill(null)
  },
)
</script>

<style scoped lang="scss">
.verification-code-input {
  display: flex;
  justify-content: space-between;
  margin-top: 34rpx;
  padding: 0 48rpx;
}

.input-field {
  width: 72rpx;
  height: 72rpx;
  padding: 8rpx;
  background: white;
  border-radius: 12rpx;
  font-size: 28rpx;
  text-align: center;
  box-sizing: border-box;
}
</style>
