import { ref, type Ref } from 'vue'

export interface UseCustomDialogActions {
  /**
   * 显示Dialog
   * @returns
   */
  show: (row?: any) => void

  /**
   * 关闭Dilog
   * @returns
   */
  close: () => void

  /**
   * 设置标题
   * @param title
   * @returns
   */
  setTitle: (title: string) => void
}

export interface UseCustomDialogLifeCycle {
  /**
   * Dialog打开之前执行
   * @returns
   */
  beforeOpen?: () => void

  /**
   * Dialog打开之后执行
   * @returns
   */
  opened: (row?: any) => void

  /**
   * @returns
   */
  closed?: () => void

  /**
   * 生命周期钩子函数
   */
  life: UseCustomDialogLifeCycle
}

export type UseCustomDialogResult = {
  /**
   * 是否显示
   */
  visible: Readonly<Ref<boolean>>

  /**
   * 显示标题
   */
  title: Readonly<Ref<string | undefined>>

  /**
   * 执行方法
   */
  actions: UseCustomDialogActions
}

export const useCustomDialog = (life?: UseCustomDialogLifeCycle): UseCustomDialogResult => {
  const visible = ref<boolean>(false)
  const title = ref<string>()

  const setTitle = (value: string) => {
    title.value = value
  }

  const show = (row?: any) => {
    visible.value = true
    life?.opened ? life?.opened(row) : null
  }

  const close = () => {
    visible.value = false
    life?.closed ? life?.closed() : null
  }

  return {
    visible,
    title,
    actions: {
      show,
      close,
      setTitle,
    },
  }
}
