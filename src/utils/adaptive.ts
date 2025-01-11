/**
 * 获取屏幕信息
 */
export const getWindowInfo = () => {
  // 条件编译判断
  const platform = process.env.VUE_APP_PLATFORM
  if (platform === 'mp-weixin') {
    return wx.getWindowInfo()
  }
}
