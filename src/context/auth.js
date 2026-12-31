import { createContext, useContext } from 'react'

export const AuthContext = createContext({ user: null, checking: true })

// const { user, checking } = useAuth() : user가 null이면 로그인 전
export const useAuth = () => useContext(AuthContext)
