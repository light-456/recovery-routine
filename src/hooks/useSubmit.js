import { useState } from 'react'

// 등록·수정·삭제처럼 '보내는' 일의 진행 중/실패 상태를 관리한다
export function useSubmit(action) {
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)

  const submit = async (...args) => {
    if (pending) return
    setPending(true)
    setFailed(false)
    try {
      await action(...args)
    } catch (error) {
      console.error(error)
      setFailed(true)
    } finally {
      setPending(false)
    }
  }

  return { pending, failed, submit }
}
