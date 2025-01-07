<template>
  <button type="primary" open-type="chooseAvatar" @chooseavatar="chooseavatar">上传头像</button>
  <image :src="imageUrl" mode="aspectFill" />
  <view @click="onClick">点击</view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const imageUrl = ref('')
const chooseavatar = async (e) => {
  console.log('chooseavatar', e.detail.avatarUrl)
  imageUrl.value = e.detail.avatarUrl
}
const onClick = () => {
  wx.chooseMessageFile({
    count: 10,
    type: 'image',
    success(res) {
      // tempFilePath可以作为img标签的src属性显示图片
      const tempFilePaths = res.tempFiles
      console.log('tempFilePaths', tempFilePaths)
      imageUrl.value = tempFilePaths[0].path
    },
  })
}
</script>
