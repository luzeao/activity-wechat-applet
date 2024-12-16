export const rules = {
  /*
  * 值是否符合规范
  *   limitVal： 0|2000
  *   输入的数据 在minVal - maxVal 之间
  * */
  valueLimit(val: number, limitVal: any, errorMsg: any) {
    const minVal = limitVal?.split('|')[0]
    const maxVal = limitVal?.split('|')[1]
    if (val < Number(minVal) || val > Number(maxVal)) {
      uni.showToast({
        title: errorMsg,
        icon: 'error'
      })
      return errorMsg
    }
  },
  /*
  * 判断数组length是否 等于 0
  * */
  isLength(val: any, errorMsg: any) {
    if (val?.length === 0 || val === undefined || val === null) {
      uni.showToast({
        title: errorMsg,
        icon: 'error'
      })
      return errorMsg;
    }
  },
  /*
  * 判断是否为空
  * */
  isEmpty(val: string, errorMsg: any) {
    if (!val || val === undefined || val === null || val === 'null' || val === 'undefined') {
      uni.showToast({
        title: errorMsg,
        icon: 'error'
      })
      return errorMsg;
    }
  }
}
