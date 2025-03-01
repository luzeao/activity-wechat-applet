<template>
  <view class="vote-page">
    <!-- 活动名称区域 -->
    <view class="audio">
      <image
        :class="['img', { active: musicActive }]"
        src="@/assets/images/music.svg"
        mode="widthFix"
        @click="changeStateMusic"
        v-if="hasBackgroundMusic"
      >
      </image>
    </view>
    <view class="activity-name">
      <view class="name-box">
        <text class="name">{{ activityInfo.activityTitle }}</text>
        <!-- <text class="sub-name">活动名</text> -->
      </view>
      <view class="trophy-box">
        <image class="trophy" src="@/assets/images/jiangbei.png" mode="aspectFit" />
      </view>
    </view>

    <!-- 投票排名区域 -->
    <view class="vote-list">
      <view class="vote-header">
        <text>投票排名</text>
        <text class="remain-votes">剩余票数：{{ remainVotes }}票</text>
      </view>

      <!-- 排名卡片 -->
      <view class="rank-cards">
        <view
          class="rank-card"
          v-for="(item, index) in rankList"
          :key="item.id"
          @click="handlegodetail(item)"
          :class="index < 3 ? `ranks-${index + 1}` : 'ranks-0'"
        >
          <view class="rightTopTag">
            {{ item.playerSerialNumber }}
          </view>
          <view class="number-box">
            <view class="rank-tag" :class="index < 3 ? `rank-${index + 1}` : 'rank-0'">
              第 {{ numberToChinese(item.ranking + 1) }}名
            </view>
            <text class="number">{{ item.number }}</text>
          </view>
          <view class="card-content">
            <view class="avatar-box">
              <image
                class="avatar"
                v-if="index == 0"
                src="@/assets/images/one.png"
                mode="aspectFill"
                style="width: 37rpx; height: 37rpx"
              />
              <image
                class="avatar"
                v-else-if="index == 1"
                src="@/assets/images/two.png"
                mode="aspectFill"
                style="width: 37rpx; height: 37rpx"
              />
              <image
                class="avatar"
                v-else-if="index == 2"
                src="@/assets/images/san.png"
                mode="aspectFill"
                style="width: 37rpx; height: 37rpx"
              />
              <image
                class="avatar"
                :src="item.playerAvatarUrl"
                mode="aspectFill"
                style="width: 100rpx; height: 100rpx; border-radius: 50%"
              />
            </view>
            <view class="name">{{ item.playerName }}</view>
            <view class="votes">{{ item.pollQuantity }}票</view>
            <button class="vote-btn" @click.stop="handleVote(item)" style="margin: 17rpx auto">投票</button>
          </view>
        </view>
      </view>
    </view>

    <view
      class="beMember"
      @click="nextPage('/pages/my/platformEnter/index?channel=' + activityInfo.recommendExpertChannel)"
      v-if="activityInfo.enableRecommendExpert"
    >
      达人
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { checkAndGetUserInfo } from '@/utils/user'
import {
  getGroupBuyActivityVote,
  getGroupBuyActivityVoteChance,
  getGroupBuyActivityVoteVoteinvolved,
  getGroupBuyActivityDetail,
} from '@/api/group'
import { getActivityBySceneHandle } from '@/api/activity'
import { reactive } from 'vue'
import { onUnmounted } from 'vue'
const activityId = ref('')

const shareData = reactive({
  title: '',
  path: '',
  imageUrl: '',
})
const getVoteChance = async (activityIdPrivate: any) => {
  const token = uni.getStorageSync('token')
  if (!token) return
  const res: any = await getGroupBuyActivityVoteChance(activityIdPrivate)
  console.log('投票机会', res)
  remainVotes.value = res?.data?.chanceQuantity || 0
}
const getVoteList = async (activityIdPrivate: any) => {
  const res: any = await getGroupBuyActivityVote(activityIdPrivate)
  console.log('投票记录', res)
  rankList.value = res.data.items
  shareData.imageUrl = rankList.value[0].playerAvatarUrl
}
const getActivityDetail = async (activityIdPrivate: any) => {
  const res: any = await getGroupBuyActivityDetail(activityIdPrivate)
  console.log('活动详情', res)
  if (res.code === 2000) {
    activityInfo.value = res.data
    activityId.value = res.data.activityId
    shareData.title = res.data.activityTitle
    if (res.data.backgroundMusic) {
      initAudio(res.data.backgroundMusic)
      hasBackgroundMusic.value = true
    }
  }
}
const handlegodetail = (item: any) => {
  console.log('详情', item)
  uni.navigateTo({
    url: `/pages/activity/vote/detail?playerId=${item.playerId}&activityId=${activityId.value}`,
  })
}

// 活动详情
const activityInfo = ref<any>({})
// 排名列表数据
const rankList = ref<any[]>([])
// 剩余票数
const remainVotes = ref(0)

// 投票方法
const handleVote = async (item: any) => {
  console.log('投票', item)
  const userInfo = await checkAndGetUserInfo(() => {
    getVoteChance(activityId.value)
  })
  if (!userInfo) return

  if (remainVotes.value <= 0) {
    uni.showToast({
      title: '已无剩余票数',
      icon: 'none',
    })
    return
  }

  const params = {
    activityId: activityId.value,
    playerId: item.playerId,
  }
  console.log('投票参数', params)
  const res: any = await getGroupBuyActivityVoteVoteinvolved(params)
  console.log('投票结果', res)
  if (res.data.state) {
    uni.showToast({
      title: '投票成功',
      icon: 'none',
    })
    getVoteList(activityId.value)
    getVoteChance(activityId.value)
  } else {
    uni.showToast({
      title: res.msg || '投票失败',
      icon: 'none',
    })
  }
}
const getActivityId = async (sceneRecordId: any) => {
  const res: any = await getActivityBySceneHandle(sceneRecordId)
  if (res.code === 2000) {
    activityId.value = res.data.activityId
  }
}

const numberToChinese = (num: any) => {
  const chineseNumbers = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
  const chineseUnits = ['', '十', '百', '千']

  if (num === 0) {
    return chineseNumbers[0]
  }

  let result = ''
  let strNum = num.toString()
  let length = strNum.length

  for (let i = 0; i < length; i++) {
    let digit = parseInt(strNum[i])
    let unit = chineseUnits[length - i - 1]

    if (digit === 0) {
      // 避免重复的“零”
      if (result[result.length - 1] !== chineseNumbers[0]) {
        result += chineseNumbers[digit]
      }
    } else {
      result += chineseNumbers[digit] + unit
    }
  }

  // 处理以“一十”开头的特殊情况，通常简化为“十”
  if (result.startsWith('一十')) {
    result = result.substring(1)
  }

  // 去除末尾的“零”
  if (result.endsWith('零')) {
    result = result.substring(0, result.length - 1)
  }

  return result
}

const musicActive = ref(true)
const hasBackgroundMusic = ref()

let audio: any = {}
const initAudio = (src: string) => {
  audio = uni.createInnerAudioContext()
  audio.autoplay = true
  audio.src = src
  audio.onPlay(() => {})
  audio.onError((res: any) => {})
  musicActive.value = true
}
const changeStateMusic = () => {
  if (audio) {
    if (musicActive.value) {
      musicActive.value = false
      audio.pause()
    } else {
      musicActive.value = true
      audio.play()
    }
  }
}
const disposeAudio = () => {
  if (audio && hasBackgroundMusic.value) {
    audio.stop()
    audio.destroy()
    audio = null
    musicActive.value = false
  }
}

const nextPage = (url: string) => {
  uni.navigateTo({
    url,
  })
}

onShareAppMessage((res: any) => {
  // if (res.from === 'button') {
  // }
  return {
    title: shareData.title,
    path: '/pages/activity/vote/index?activityId' + activityId.value,
    imageUrl: shareData.imageUrl,
  }
})
onShareTimeline(() => {
  return {
    title: shareData.title,
    query: `activityId=${activityId.value}`,
    imageUrl: shareData.imageUrl || '',
  }
})

onLoad((options: any) => {
  const scene = decodeURIComponent(options.scene)
  // if (options.sceneRecordId) {
  //   getActivityId(options.sceneRecordId)
  // }
  // if (options.scene) {
  //   getActivityId(options.scene)
  // }
  if (scene !== 'undefined') {
    getActivityId(scene)
  }
  if (options.activityId) {
    activityId.value = options.activityId
    getVoteList(activityId.value)
    getVoteChance(activityId.value)
    getActivityDetail(activityId.value)
  }
})
onUnmounted(() => {
  disposeAudio()
})
</script>

<style lang="scss">
.beMember {
  width: 88rpx;
  height: 88rpx;
  position: relative;
  border-radius: 50%;
  background-color: #8b6ef9;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  right: 20rpx;
  top: 80vh;
}

.vote-page {
  min-height: 100vh;
}

.header {
  text-align: center;
  padding: 20rpx 0;

  .title {
    font-size: 32rpx;
    font-weight: 500;
  }
}

.activity-name {
  padding: 58rpx 68rpx 0rpx 48rpx;
  height: 300rpx;
  position: relative;
  display: flex;
  justify-content: space-between;
  background: linear-gradient(209deg, rgba(203, 187, 255, 0.8) 0%, rgba(255, 255, 255, 0.02) 100%);

  .name {
    font-size: 52rpx;
    color: #2f1b7a;
    font-weight: bold;
    display: block;
  }

  .sub-name {
    font-size: 52rpx;
    color: #2f1b7a;
    margin-top: 10rpx;
    font-weight: bold;
    display: block;
  }

  .trophy {
    width: 240rpx;
    height: 240rpx;
  }
}

.vote-list {
  padding: 42rpx 46rpx 0rpx 42rpx;
  background: #ffffff;
  border-top-left-radius: 36rpx;
  border-top-right-radius: 36rpx;
  position: absolute;
  top: 133px;
  width: 100%;

  .vote-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    font-size: 28rpx;

    .remain-votes {
      color: #666;
    }
  }
}

.rank-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 22rpx;
  justify-content: flex-start;
  overflow: auto;
  max-height: calc(100vh - 400rpx);
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }

  .ranks-0 {
    background: #f6f5ff;
  }

  .ranks-1 {
    background: #fffef6;
  }

  .ranks-2 {
    background: #f6fbff;
  }

  .ranks-3 {
    background: #fff6eb;
  }

  .rank-card {
    width: 318rpx;
    height: 344rpx;
    flex: 0 0 calc(50% - 12rpx);
    border-radius: 12rpx;
    box-sizing: border-box;
    position: relative;

    .rightTopTag {
      font-size: 20rpx;
      position: absolute;
      top: 9rpx;
      right: 24rpx;
      width: fit-content;
      color: #13111a;
    }

    .rank-tag {
      width: 116rpx;
      height: 44rpx;
      font-size: 24rpx;
      color: #fff;
      text-align: center;
      line-height: 44rpx;
      border-radius: 12rpx 0rpx 35rpx 0;
    }

    .rank-0 {
      background: #b3a2f6;
    }

    .rank-1 {
      background: #ffbd3a;
    }

    .rank-2 {
      background: #9abfed;
    }

    .rank-3 {
      background: #cc8964;
    }

    .card-content {
      text-align: center;

      .avatar-box {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
    }

    .avatar {
      width: 120rpx;
      height: 120rpx;
      border-radius: 50%;
    }

    .name {
      font-size: 28rpx;
      color: #333;
      margin-top: 8rpx;
    }

    .votes {
      font-size: 24rpx;
      color: #666;
    }

    .vote-btn {
      width: 186rpx;
      height: 56rpx;
      line-height: 56rpx;
      background: #8b6ef9;
      color: #ffffff;
      font-size: 28rpx;
      border-radius: 33rpx;
      padding: 0;
      margin: 0;

      &::after {
        border: none;
      }
    }
  }
}

.number-box {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .number {
    font-size: 24rpx;
    color: #999;
  }
}

.audio {
  position: fixed;
  top: 20rpx;
  right: 20rpx;
  z-index: 99;

  .img {
    width: 64rpx;
    display: block;

    &.active {
      animation: rotate 5s linear infinite;
    }
  }
}

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
