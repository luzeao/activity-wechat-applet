<template>
  <view class="page">
    <EtalyaTabs :type="1" :tabsList="tabsList_course" v-model:currentTab="currentTab_course" :bottom-line="true">
    </EtalyaTabs>
    <EtalyaTabs :type="2" :tabsList="tabsList_area" v-model:currentTab="currentTab_area"></EtalyaTabs>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import EtalyaTabs, { TabItem } from '@/components/Etalya/tabs.vue'
const currentTab_course = ref(-1)
const tabsList_course = ref<TabItem[]>([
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
const currentTab_area = ref(-1)
const tabsList_area = ref<TabItem[]>([
  {
    id: -1,
    name: '全部',
  },
  {
    id: 0,
    name: '濉溪县',
  },
  {
    id: 1,
    name: '烈山区',
  },
  {
    id: 2,
    name: '杜基区',
  },
  {
    id: 3,
    name: '相山区',
  },
])
</script>

<style scoped lang="scss">
.page {
  position: relative;
  background-color: #f8f6fe;
}
</style>
