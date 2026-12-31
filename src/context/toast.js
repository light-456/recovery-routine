import { createContext, useContext } from 'react'

export const ToastContext = createContext(() => {})

// 어느 화면에서든 const showToast = useToast() 로 알림을 띄운다
export const useToast = () => useContext(ToastContext)
