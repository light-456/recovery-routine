import { useCallback, useEffect, useState } from 'react'

// 데이터를 불러오는 모든 화면이 함께 쓰는 훅. 상태는 loading → success 또는 error 로만 바뀐다.
// load 는 useCallback 으로 감싼 함수여야 한다. load 가 바뀌면(예: 다른 id) 다시 불러온다.
export function useAsync(load) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ load: null, attempt: -1, status: 'loading', data: null })

  useEffect(() => {
    let ignore = false // 화면을 떠났거나 다른 id로 바뀌면 늦게 온 응답은 버린다
    load().then(
      (data) => !ignore && setResult({ load, attempt, status: 'success', data }),
      (error) => {
        console.error(error)
        if (!ignore) setResult({ load, attempt, status: 'error', data: null })
      },
    )
    return () => {
      ignore = true
    }
    // load: 무엇을 불러올지, attempt: 몇 번째 시도인지. 둘 중 하나가 바뀔 때만 다시 요청한다
  }, [load, attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])
  // 지금 요청에 대한 응답이 아직 없으면 '불러오는 중'
  const current = result.load === load && result.attempt === attempt
  return { status: current ? result.status : 'loading', data: current ? result.data : null, reload }
}
