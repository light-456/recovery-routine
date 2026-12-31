import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth.js'
import Loading from './Loading.jsx'

// 로그인한 사람만 안쪽 화면을 본다. 로그인하고 나면 원래 가려던 주소(from)로 돌아온다.
export default function ProtectedRoute() {
  const { user, checking } = useAuth()
  const { pathname } = useLocation()
  if (checking) return <Loading label="로그인 상태를 확인하는 중입니다" />
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />
  return <Outlet />
}
