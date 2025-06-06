import { useAccountStore } from '@/stores/index'

export const loginFunc = async () => {
  const { signIn, getAccountState, accountInfo } = useAccountStore()
  if (!accountInfo.accessToken) {
    const res: any = await signIn()
    if (!res.authorized) {
      return true
    }
  }
  const { online, authorized } = await getAccountState()
  if (!online) {
    const res: any = await signIn()
    if (!res.authorized) {
      return true
    }
  } else if (!authorized) {
    return true
  }
  return false
}
