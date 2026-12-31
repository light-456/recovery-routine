import { useEffect, useState } from 'react'
import { watchUser } from '../lib/authApi.js'
import { AuthContext } from './auth.js'

// 로그인한 사람은 머리글, 상세, 등록 화면이 모두 알아야 하므로 전역 상태로 둔다
export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, checking: true })

  // 로그인·로그아웃할 때마다 Firebase가 알려 준다. 돌려받은 함수를 return 하면 화면을 떠날 때 구독이 끊긴다.
  useEffect(() => watchUser((user) => setState({ user, checking: false })), [])

  return <AuthContext value={state}>{children}</AuthContext>
}
