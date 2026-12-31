import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const PORTFOLIO_URL = 'https://light-456.github.io/portfolio/'

// 모든 페이지의 공통 틀. <Outlet /> 자리에 주소에 맞는 페이지가 들어온다.
export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0) // 페이지가 바뀌면 맨 위부터 보여 준다
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">본문 바로가기</a>
      <header className="header">
        <div className="container header__inner">
          <Link className="header__logo" to="/">나만의 회복 루틴</Link>
          <nav className="nav" aria-label="주요 메뉴">
            <NavLink to="/routines" end>루틴 목록</NavLink>
            <NavLink to="/routines/new">루틴 등록</NavLink>
          </nav>
        </div>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="footer">
        <div className="container">
          <p>통증이나 어지러움이 있으면 멈추고 쉬세요. 이 루틴은 진단이나 치료를 대신하지 않습니다.</p>
          <a href={PORTFOLIO_URL}>만든 사람, 함명자 소개</a>
        </div>
      </footer>
    </>
  )
}
