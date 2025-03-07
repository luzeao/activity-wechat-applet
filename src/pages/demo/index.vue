<template>
  <view>
    <button hover-class="button-hover" @click="handleLogin">业务按钮</button>
  </view>
  <CustomAuthorize />
</template>

<script setup lang="ts" name="">
import CustomAuthorize from './CustomAuthorize/index.vue'
const handleLogin = () => {}
</script>

<style lang="scss" scoped></style>
