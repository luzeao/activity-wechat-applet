<template>
  <view class="goods-list">
    <view class="goods-item" v-for="(item, index) in goodsList" :key="index">
      <slot :item="item" name="item"></slot>
    </view>
  </view>
</template>

<script setup lang="ts">
defineProps<{
  goodsList: any[]
}>()
</script>

<style lang="scss" scoped>
.goods-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  .goods-item {
    width: 100%;
    height: 100%;
    background-color: #fff;
  }
}
</style>
