# 나만의 회복 루틴

호흡, 스트레칭, 걷기처럼 짧은 회복 루틴을 등록하고, 지금 낼 수 있는 시간에 맞춰 찾아보는 React 서비스입니다.
만든 사람 소개: https://light-456.github.io/portfolio/

## 실행 방법

Node.js 22 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 배포용 파일 만들기
npm run lint     # 코드 검사
```

## 기술 스택

React 19, React Router 7, Vite, 순수 CSS

## 진행 상황

- [x] 1단계: 화면, 라우팅, 상태 관리 (데이터는 브라우저 메모리에만 있어 새로고침하면 처음으로 돌아갑니다)
- [ ] 2단계: Firebase에 데이터 저장
- [ ] 3단계: 로그인, 보호 라우트
- [ ] 4단계: Vercel 배포

## 라우트

| 주소 | 화면 |
| --- | --- |
| `/` | 홈: 낼 수 있는 시간 고르기 |
| `/routines` | 목록과 필터 (`?category=호흡&max=5`) |
| `/routines/new` | 등록 |
| `/routines/:id` | 상세, 삭제 |
| `/routines/:id/edit` | 수정 |
| 그 밖의 주소 | 없는 페이지 안내 |

## 폴더 구조

```
src/
├── pages/        # 주소 하나에 화면 하나. 데이터를 불러와 컴포넌트에 넘긴다
├── components/   # 다시 쓰는 화면 조각. props만 받아 그린다
├── hooks/        # 불러오기(useAsync, useRoutines), 보내기(useSubmit)
├── context/      # 앱 전체가 쓰는 알림
├── lib/          # 데이터 규칙(routine.js), 저장소와의 통신(routinesApi.js)
└── styles/
```

구조를 쉽게 풀어 쓴 설명은 [docs/1단계-해설.md](docs/1단계-해설.md)에 있습니다.
