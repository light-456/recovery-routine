import { useEffect, useState } from 'react'
import Toast from '../components/Toast.jsx'
import { ToastContext } from './toast.js'

// 페이지를 옮겨도 알림이 남아 있어야 하므로 앱 전체를 감싸는 전역 상태로 둔다
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  const [showToast] = useState(() => (message) => setToast({ message }))

  return (
    <ToastContext value={showToast}>
      {children}
      <Toast message={toast?.message} />
    </ToastContext>
  )
}
