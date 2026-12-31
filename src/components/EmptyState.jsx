// children 에는 다음 행동(버튼)을 넣는다
export default function EmptyState({ title, message, children }) {
  return (
    <div className="state">
      <p className="state__title">{title}</p>
      {message && <p>{message}</p>}
      {children}
    </div>
  )
}
