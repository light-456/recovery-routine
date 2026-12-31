import { useCallback } from 'react'
import { fetchRoutine, fetchRoutines } from '../lib/routinesApi.js'
import { useAsync } from './useAsync.js'

// 목록 데이터
export const useRoutines = () => useAsync(fetchRoutines)

// 상세 데이터: 주소의 id가 바뀌면 다시 불러온다
export const useRoutine = (id) => useAsync(useCallback(() => fetchRoutine(id), [id]))
