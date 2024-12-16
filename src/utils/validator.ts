import { rules } from './rules'

class Validator {
  cache: any
  constructor() {
    this.cache = [] as any
  }

  /**
   * 添加规则
   * @param {HTMLElement} formItem 被校验的表单项
   * @param {Array<{ rule: string; errorMsg: string }>} ruleConfig 校验规则
   */
  add(formItem: any, ruleConfig: any) {
    // @ts-ignore
    ruleConfig.forEach(({ rule, errorMsg }) => {
      const params = rule.split(':')
      // 将校验函数存入缓存
      this.cache.push(() => {
        // 校验规则
        const _rule = params.shift()
        // 校验的值
        params.unshift(formItem)
        params.push(errorMsg)
        return rules[_rule] && rules[_rule]?.apply(formItem, params)
      })
    })
  }

  validate() {
    // 调用所有校验函数
    for (const fn of this.cache) {
      const errorMsg = fn()
      if (errorMsg) {
        return errorMsg
      }
    }
    this.cache = []
  }
}

export default Validator
