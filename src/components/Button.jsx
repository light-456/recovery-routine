import { Link } from 'react-router-dom'

// to 가 있으면 링크, 없으면 버튼. pending 이면 눌리지 않고 진행 중 문구를 보여 준다.
export default function Button({ variant = 'primary', to, pending = false, pendingText = '처리 중', children, ...rest }) {
  const className = `btn btn--${variant}`
  if (to) return <Link className={className} to={to} {...rest}>{children}</Link>
  return (
    <button type="button" className={className} disabled={pending} {...rest}>
      {pending ? <><span className="spinner spinner--small" aria-hidden="true" />{pendingText}</> : children}
    </button>
  )
}
