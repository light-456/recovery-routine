import Button from './Button.jsx'
import EmptyState from './EmptyState.jsx'

export default function RoutineMissing() {
  return (
    <EmptyState title="루틴을 찾을 수 없습니다" message="삭제되었거나 주소가 잘못되었을 수 있습니다.">
      <Button to="/routines">루틴 목록 보기</Button>
    </EmptyState>
  )
}
