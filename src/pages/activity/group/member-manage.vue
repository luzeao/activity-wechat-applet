<template>
  <view class="flex flex-col">
    <uni-easyinput
      v-model="value"
      :styles="styles"
      :placeholderStyle="placeholderStyle"
      placeholder="请输入内容"
      @input="input"
    ></uni-easyinput>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const value = ref()
const styles = {
  color: '#2979FF',
  borderColor: '#2979FF',
}
</script>

<style></style>
