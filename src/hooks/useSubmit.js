import { useState } from 'react'

// 등록·수정·삭제·로그인처럼 '보내는' 일의 진행 중/실패 상태를 관리한다
export function useSubmit(action) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState(null)

  const submit = async (...args) => {
    if (pending) return
    setPending(true)
    setError(null)
    try {
      await action(...args)
    } catch (reason) {
      console.error(reason)
      setError(reason)
    } finally {
      setPending(false)
    }
  }

  return { pending, error, submit }
}
