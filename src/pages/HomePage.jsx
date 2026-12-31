import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { TIMES } from '../lib/routine.js'


export default function HomePage() {
  usePageTitle('')
  return (
    <section className="hero">
      <div className="container">
        <h1 className="hero__title">지금 몇 분<br />쉴 수 있나요?</h1>
        <ul className="hero__times">
          {TIMES.map((minutes) => (
            <li key={minutes}>
              <Link to={`/routines?max=${minutes}`}><strong>{minutes}</strong>분</Link>
            </li>
          ))}
        </ul>
        <p className="hero__desc">시간을 고르면 그 안에 끝나는 회복 루틴을 보여 드립니다. 나에게 맞는 루틴을 직접 등록해도 좋습니다.</p>
        <div className="actions">
          <Button variant="invert" to="/routines">전체 루틴 보기</Button>
          <Button variant="invert-outline" to="/routines/new">루틴 등록하기</Button>
        </div>
      </div>
    </section>
  )
}
