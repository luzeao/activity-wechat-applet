<template>
  <view class="group-word">
    <view class="group-word-header">
      <view class="group-word-header-title">
        <scroll-view scroll-y class="scroll-container">
          <image src="@/assets/images/pthuodong.png" mode="widthFix" class="full-height-image"></image>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.scroll-container {
  height: 100vh;
  width: 100%;
  padding: 20rpx;
  box-sizing: border-box;
  ::-webkit-scrollbar {
    display: none;
  }
  -webkit-overflow-scrolling: touch;
}

.full-height-image {
  width: 100%;
  display: block;
}
</style>
