<template>
  <div>
    <div class="tabs">
      <div class="item" v-for="item in tabsList" :key="item.id">全部</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const currencyTab = ref(-1)
const tabsList = ref([
  {
    id: -1,
    name: '全部',
  },
  {
    id: 0,
    name: '篮球',
  },
  {
    id: 1,
    name: '美术',
  },
  {
    id: 2,
    name: '音乐',
  },
  {
    id: 3,
    name: '书法',
  },
  {
    id: 4,
    name: '游泳',
  },
  {
    id: 5,
    name: '编程',
  },
])
</script>

<style scoped lang="scss"></style>
