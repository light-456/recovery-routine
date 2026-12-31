import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import RoutineListPage from './pages/RoutineListPage.jsx'
import RoutineDetailPage from './pages/RoutineDetailPage.jsx'
import RoutineNewPage from './pages/RoutineNewPage.jsx'
import RoutineEditPage from './pages/RoutineEditPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// 주소 → 페이지 연결표. Layout(머리글·바닥글)은 모든 페이지에 공통으로 붙는다.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="routines" element={<RoutineListPage />} />
        <Route path="routines/new" element={<RoutineNewPage />} />
        <Route path="routines/:id" element={<RoutineDetailPage />} />
        <Route path="routines/:id/edit" element={<RoutineEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
