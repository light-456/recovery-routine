import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

export default function NotFoundPage() {
  usePageTitle('없는 페이지')
  return (
    <div className="container page">
      <EmptyState title="없는 페이지입니다" message="주소를 다시 확인하거나 처음 화면에서 찾아보세요.">
        <Button to="/">처음으로</Button>
      </EmptyState>
    </div>
  )
}
