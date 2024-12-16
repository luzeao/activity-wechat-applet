import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'

const onShare = () => {
  onShareAppMessage(() => {
    return {
      title: '123',
      path: '/pages/index/index',
    }
  })

  onShareTimeline(() => {
    return {
      title: '456',
      path: '/pages/index/index',
    }
  })

  return { onShareAppMessage, onShareTimeline }
}

export default onShare
