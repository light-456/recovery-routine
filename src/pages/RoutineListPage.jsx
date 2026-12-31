import { useSearchParams } from 'react-router-dom'
import AsyncView from '../components/AsyncView.jsx'
import Button from '../components/Button.jsx'
import ChoiceGroup from '../components/ChoiceGroup.jsx'
import EmptyState from '../components/EmptyState.jsx'
import RoutineList from '../components/RoutineList.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { useRoutines } from '../hooks/useRoutines.js'
import { CATEGORIES, TIMES, filterRoutines } from '../lib/routine.js'

const CATEGORY_OPTIONS = [{ value: '', label: '전체' }, ...CATEGORIES.map((name) => ({ value: name, label: name }))]
const TIME_OPTIONS = [{ value: '', label: '상관없음' }, ...TIMES.map((n) => ({ value: String(n), label: `${n}분 이내` }))]

export default function RoutineListPage() {
  usePageTitle('루틴 목록')
  const { status, data, reload } = useRoutines()

  // 필터는 주소(?category=호흡&max=5)에 둔다. 상세를 보고 뒤로 와도 고른 값이 남는다.
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const max = params.get('max') ?? ''

  const setFilter = (name, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    setParams(next, { replace: true })
  }

  return (
    <div className="container page">
      <div className="page__head">
        <h1>루틴 목록</h1>
        <Button to="/routines/new">루틴 등록</Button>
      </div>
      <div className="filters">
        <ChoiceGroup legend="분류" name="category" options={CATEGORY_OPTIONS} value={category} onChange={(v) => setFilter('category', v)} />
        <ChoiceGroup legend="낼 수 있는 시간" name="max" options={TIME_OPTIONS} value={max} onChange={(v) => setFilter('max', v)} />
      </div>
      <AsyncView
        status={status}
        data={data}
        reload={reload}
        empty={
          <EmptyState title="아직 등록된 루틴이 없습니다" message="첫 번째 회복 루틴을 남겨 보세요.">
            <Button to="/routines/new">루틴 등록</Button>
          </EmptyState>
        }
      >
        {(routines) => {
          const shown = filterRoutines(routines, { category, maxMinutes: Number(max) })
          if (shown.length === 0)
            return (
              <EmptyState title="조건에 맞는 루틴이 없습니다" message="분류나 시간을 바꿔 보세요.">
                <Button variant="outline" onClick={() => setParams({}, { replace: true })}>전체 보기</Button>
              </EmptyState>
            )
          return (
            <>
              <p className="count" role="status">{shown.length}개</p>
              <RoutineList routines={shown} />
            </>
          )
        }}
      </AsyncView>
    </div>
  )
}
