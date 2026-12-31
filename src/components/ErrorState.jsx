import Button from './Button.jsx'

export default function ErrorState({ message = '요청에 실패했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.', onRetry }) {
  return (
    <div className="state" role="alert">
      <p className="state__title">불러오지 못했습니다</p>
      <p>{message}</p>
      {onRetry && <Button variant="outline" onClick={onRetry}>다시 시도</Button>}
    </div>
  )
}
