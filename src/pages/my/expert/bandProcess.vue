<template>
  <view class="bind-view h-full flex flex-col">
    <view class="process">
      <view class="process-line">
        <view class="line-item" v-for="(item, index) in list1" :key="index">
          <view
            class="item-before row-line"
            :style="{
              backgroundColor:
                index <= active && index !== 0 ? activeColor : index === 0 ? 'transparent' : deactiveColor,
            }"
          ></view>
          <view class="item-circle" :style="{ backgroundColor: index <= active ? activeColor : deactiveColor }">
            <view :style="{ color: index <= active ? 'white' : '#5C5869' }">{{ index + 1 }}</view>
          </view>
          <view
            class="item-after row-line"
            :style="{
              backgroundColor:
                index < active && index !== list1.length - 1
                  ? activeColor
                  : index === list1.length - 1
                    ? 'transparent'
                    : deactiveColor,
            }"
          ></view>
        </view>
      </view>
      <view class="process-text">
        <view class="text-item" v-for="(item, index) in list1" :key="index">
          <view class="item-title" :style="{ color: index <= active ? '' : '#5C5869' }">
            {{ item.title }}
          </view>
        </view>
      </view>
    </view>

    <view class="bind-content">
      <textMessage v-if="active === 0" @next="next" />
      <idCard v-if="active === 1" @next="next" />
      <bindBankCard v-if="active === 2" @next="next" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import bindBankCard from './components/bind-bank-card.vue'
import idCard from './components/idCard.vue'
import textMessage from './components/text-message.vue'

const deactiveColor = '#D2C9EE'
const activeColor = '#8B6EF9'

const active = ref(0)

const list1 = [
  {
    title: '短信验证',
  },
  {
    title: '身份证验证',
  },
  {
    title: '绑定银行卡',
  },
]

// 下一步
const next = () => {
  active.value++
}
// 上一步
const prev = () => {
  active.value--
}
</script>

<style scoped lang="scss">
.process {
  display: flex;
  flex-direction: column;

  .process-line {
    display: flex;
    flex-direction: row;

    .line-item {
      margin-bottom: 8rpx;
      display: inline-flex;
      flex-direction: row;
      flex: 1;
      align-items: center;
      justify-content: center;

      .row-line {
        flex: 1;
        height: 1px;
        background-color: #b7bdc6;
      }

      .item-circle {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 44rpx;
        height: 44rpx;
        border-radius: 50%;
        background: #d2c9ee;
        color: #5c5869;
      }

      .item-before {
        transform: translateX(-1px);
      }
      .item-after {
        transform: translateX(1px);
      }

      &:first-child {
        .item-before {
          background-color: transparent;
        }
      }
      &:last-child {
        .item-after {
          background-color: transparent;
        }
      }
    }
  }
  .process-text {
    display: flex;
    flex-direction: row;
    align-items: flex-end;
    margin-bottom: 8px;

    .text-item {
      display: inline-flex;
      flex: 1;
      flex-direction: column;

      .item-title {
        font-size: 14px;
        line-height: 16px;
        text-align: center;
      }
    }
  }
}
.bind-view {
  padding-top: 32rpx;
}
.bind-content {
  flex: 1;
  overflow: auto;
}
</style>
