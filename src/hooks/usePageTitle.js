import { useEffect } from 'react'

// 페이지가 바뀌면 브라우저 탭 제목을 바꾼다
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | 나만의 회복 루틴` : '나만의 회복 루틴'
  }, [title])
}
