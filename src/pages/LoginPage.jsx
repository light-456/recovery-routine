import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import Button from '../components/Button.jsx'
import LoginForm from '../components/LoginForm.jsx'
import { useAuth } from '../context/auth.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { logIn, signUp } from '../lib/authApi.js'

export default function LoginPage() {
  const [isNew, setIsNew] = useState(false)
  const { user } = useAuth()
  const { state } = useLocation()
  const title = isNew ? '가입하기' : '로그인'
  usePageTitle(title)

  // 로그인에 성공하면 user가 바뀌어 다시 그려지고, 여기서 원래 가려던 곳으로 간다
  if (user) return <Navigate to={state?.from ?? '/routines'} replace />

  return (
    <div className="container page page--narrow">
      <h1>{title}</h1>
      <p className="page__desc">루틴 보기는 누구나 할 수 있고, 등록하려면 로그인이 필요합니다.</p>
      <LoginForm key={title} isNew={isNew} onSubmit={isNew ? signUp : logIn} />
      <p className="page__switch">
        {isNew ? '이미 가입했나요?' : '처음 오셨나요?'}
        <Button variant="text" onClick={() => setIsNew(!isNew)}>{isNew ? '로그인' : '가입하기'}</Button>
      </p>
    </div>
  )
}
