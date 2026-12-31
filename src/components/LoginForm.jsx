import { useState } from 'react'
import { useSubmit } from '../hooks/useSubmit.js'
import { authErrorMessage } from '../lib/authApi.js'
import Button from './Button.jsx'
import Field from './Field.jsx'

const MIN_PASSWORD = 8

// 로그인과 가입이 함께 쓰는 폼. isNew면 가입.
export default function LoginForm({ isNew, onSubmit }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [tried, setTried] = useState(false)
  const { pending, error, submit } = useSubmit(onSubmit)

  const errors = {}
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = '이메일 주소를 적어 주세요.'
  if (!form.password) errors.password = '비밀번호를 적어 주세요.'
  else if (isNew && form.password.length < MIN_PASSWORD) errors.password = `비밀번호는 ${MIN_PASSWORD}자 이상으로 정해 주세요.`

  const field = (name) => ({
    name,
    value: form[name],
    error: tried && errors[name],
    onChange: (event) => setForm((prev) => ({ ...prev, [name]: event.target.value })),
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    setTried(true)
    const [wrong] = Object.keys(errors)
    if (wrong) event.currentTarget.querySelector(`[name="${wrong}"]`).focus()
    else submit(form.email.trim(), form.password)
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="이메일" required type="email" autoComplete="email" {...field('email')} />
      <Field
        label="비밀번호"
        required
        type="password"
        autoComplete={isNew ? 'new-password' : 'current-password'}
        hint={isNew ? `${MIN_PASSWORD}자 이상. 다른 사이트에서 쓰지 않는 것으로 정해 주세요.` : undefined}
        {...field('password')}
      />
      {error && <p className="form__failed" role="alert">{authErrorMessage(error)}</p>}
      <div className="actions">
        <Button type="submit" pending={pending} pendingText="확인하는 중">{isNew ? '가입하기' : '로그인'}</Button>
      </div>
    </form>
  )
}
