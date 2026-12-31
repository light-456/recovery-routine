import { Link } from 'react-router-dom'

// to 가 없으면 링크 없는 카드(등록 화면의 미리보기)로 쓴다
export default function RoutineCard({ routine, to }) {
  const { title, category, minutes, summary } = routine
  return (
    <article className="card" data-category={category}>
      <p className="card__minutes"><strong>{minutes || 0}</strong>분</p>
      <div className="card__body">
        <h3 className="card__title">{to ? <Link to={to}>{title}</Link> : title}</h3>
        {summary && <p className="card__summary">{summary}</p>}
        <p className="card__category">{category}</p>
      </div>
    </article>
  )
}
