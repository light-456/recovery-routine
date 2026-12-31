import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import HomePage from './pages/HomePage.jsx'
import RoutineListPage from './pages/RoutineListPage.jsx'
import RoutineDetailPage from './pages/RoutineDetailPage.jsx'
import RoutineNewPage from './pages/RoutineNewPage.jsx'
import RoutineEditPage from './pages/RoutineEditPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// 주소 → 페이지 연결표. Layout(머리글·바닥글)은 모든 페이지에 공통으로 붙는다.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="routines" element={<RoutineListPage />} />
        <Route path="routines/:id" element={<RoutineDetailPage />} />
        <Route path="login" element={<LoginPage />} />
        {/* 로그인해야 들어갈 수 있는 화면 */}
        <Route element={<ProtectedRoute />}>
          <Route path="routines/new" element={<RoutineNewPage />} />
          <Route path="routines/:id/edit" element={<RoutineEditPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
