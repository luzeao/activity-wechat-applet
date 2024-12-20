<template>
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <view class="banner" style="height: 400rpx; background: #ccc"> </view>

      <view class="content">
        <view class="details">
          <view class="title" style="font-weight: bold; font-size: 20px">{{ details.title }}</view>

          <view class="info-list">
            <view class="info-li flex gap-8" v-for="(item, key) in details.info" :key="key">
              <view class="icon">{{ item.icon }}</view>
              <view class="label" v-show="item.label">{{ item.label }}:</view>
              <view class="name">{{ item.name }}</view>
            </view>
          </view>

          <view class="tag-list flex gap-8">
            <view class="tag-li" v-for="(item, key) in details.tag" :key="key">
              {{ item.label }}
            </view>
          </view>
        </view>

        <view class="image-list">
          <view class="title" style="padding-bottom: 16rpx">活动详情</view>
          <view class="image-li" v-for="(item, key) in imageList" :key="key"> </view>
        </view>
      </view>
    </view>

    <view class="footer flex justify-between items-center" style="padding: 16rpx">
      <view class="actions-left flex justify-around">
        <view class="icon-group flex flex-col">
          <uni-icons type="home" size="20"></uni-icons>
          <view>首页</view>
        </view>
        <view class="icon-group flex flex-col">
          <uni-icons type="more" size="20"></uni-icons>
          <view>分享</view>
        </view>
      </view>
      <view class="lost-time flex" style="width: 280rpx; font-size: 12px; color: #7e7e7e; text-align: center">
        截止至2024年12月1日17:00前可以报名
      </view>
      <view class="btn flex items-center justify-center"> 立即报名 </view>
    </view>
  </view>
</template>

<script setup lang="ts">
/**
 * 报名活动详情
 */
import { ref, reactive } from 'vue'
const count = ref(0)

const details = reactive<any>({
  title: '江汉篮球服第十一届最强中学生比赛活动!江汉篮球服第十一届最强中学生比赛活动',
  info: [
    {
      icon: '',
      label: '活动时间',
      name: '2024年12月1号17:00至19:00',
    },
    {
      icon: '',
      label: '活动报名截至时间',
      name: '2024年12月1号17:00至19:00',
    },
    {
      icon: '',
      label: '活动费用',
      name: '338元/人',
    },
    {
      icon: '',
      label: '活动人数',
      name: '30人',
    },
    {
      icon: '',
      label: '活动负责人',
      name: '张三',
    },
    {
      icon: '',
      label: '活动负责人电话',
      name: '13888888888',
    },
    {
      icon: '',
      label: '',
      name: '安徽省淮北市淮濉溪县恒大名都西门江汉篮球馆',
    },
  ],
  tag: [
    {
      label: '主题活动',
    },
    {
      label: '活动标签',
    },
    {
      label: '收费活动',
    },
  ],
})

const imageList = [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}]
</script>

<style setup lang="scss">
.activity-view {
  position: relative;
}

// 底部样式
.footer {
  height: 100rpx;

  .actions-left {
    width: 222rpx;
  }

  .icon-group {
    font-size: 12px;
  }

  .btn {
    width: 230rpx;
    height: 80rpx;
    background: #8749f5;
    color: white;
    border-radius: 5px;
  }
}

// 内容区域
.content {
  .details {
    padding: 32rpx;

    .info-li {
      padding: 8rpx 0;
    }

    .tag-list {
      margin-top: 16rpx;
    }

    .tag-li {
      padding: 8rpx 16rpx;
      background: red;
      font-size: 12px;
      color: white;
      border-radius: 5px;
    }
  }

  .image-list {
    padding: 0 16rpx;
    margin-top: 32rpx;
  }

  .image-li {
    margin-bottom: 8rpx;
    height: 300rpx;
    background: #ccc;
  }
}
</style>
