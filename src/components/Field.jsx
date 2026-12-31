import { useId } from 'react'

// 이름표 + 입력칸 + 도움말 + 에러 문구 한 묶음. as="textarea" 로 여러 줄 입력도 쓴다.
export default function Field({ label, as: Control = 'input', hint, error, required = false, ...rest }) {
  const id = useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label} {!required && <span className="field__optional">선택</span>}
      </label>
      {hint && <p className="field__hint" id={`${id}-hint`}>{hint}</p>}
      <Control
        id={id}
        className="field__control"
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        {...rest}
      />
      {error && <p className="field__error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}
