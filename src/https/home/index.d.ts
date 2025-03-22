/**
 * 首页Banner记录数据
 */
export interface HomeBannerRecordResponse {
  /**
   * banner 图片链接
   */
  bannerPictureUrl: string

  /**
   * 能否跳转
   */
  isJump: boolean

  /**
   * 跳转页面
   */
  jumpPage: string
}
interface HomeBannerRecordRequest {
  /**
   * 城市id
   */
  cityId?: number
}
