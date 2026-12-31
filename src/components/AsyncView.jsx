import ErrorState from './ErrorState.jsx'
import Loading from './Loading.jsx'

// 로딩·에러·빈 상태를 고르는 곳은 여기 한 군데뿐이다. 성공하면 children(data)를 그린다.
export default function AsyncView({ status, data, reload, empty, children }) {
  if (status === 'loading') return <Loading />
  if (status === 'error') return <ErrorState onRetry={reload} />
  if (data === null || data.length === 0) return empty
  return children(data)
}
