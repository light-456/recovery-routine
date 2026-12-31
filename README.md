# 나만의 회복 루틴

호흡, 충전체조, 걷기처럼 짧은 회복 루틴을 등록하고, 지금 낼 수 있는 시간에 맞춰 찾아보는 React 서비스입니다.
사이트: https://recovery-routine-nu.vercel.app  
만든 사람 소개: https://light-456.github.io/portfolio/

## 실행 방법

Node.js 22 이상이 필요합니다.

```bash
npm install
cp .env.example .env   # 만든 .env 에 Firebase 설정값을 채운다
npm run dev      # http://localhost:5173
npm run build    # 배포용 파일 만들기
npm run lint     # 코드 검사
```

## 기술 스택

React 19, React Router 7, Vite, Firebase(Firestore, Authentication), 순수 CSS

## 진행 상황

- [x] 1단계: 화면, 라우팅, 상태 관리
- [x] 2단계: Firebase에 데이터 저장
- [x] 3단계: 로그인, 보호 라우트
- [x] 4단계: Vercel 배포

## 라우트

| 주소 | 화면 |
| --- | --- |
| `/` | 홈: 낼 수 있는 시간 고르기 |
| `/routines` | 목록과 필터 (`?category=호흡&max=5`) |
| `/routines/new` | 등록 (로그인 필요) |
| `/routines/:id` | 상세, 삭제 (삭제는 등록한 사람만) |
| `/routines/:id/edit` | 수정 (등록한 사람만) |
| `/login` | 로그인, 가입 |
| 그 밖의 주소 | 없는 페이지 안내 |

## 폴더 구조

```
src/
├── pages/        # 주소 하나에 화면 하나. 데이터를 불러와 컴포넌트에 넘긴다
├── components/   # 다시 쓰는 화면 조각. props만 받아 그린다
├── hooks/        # 불러오기(useAsync, useRoutines), 보내기(useSubmit)
├── context/      # 앱 전체가 쓰는 상태: 로그인한 사람, 알림
├── lib/          # 데이터 규칙(routine.js), Firebase와의 통신(routinesApi.js, authApi.js)
└── styles/
```

쉽게 풀어 쓴 설명: [1단계 화면과 상태](docs/1단계-해설.md), [2·3단계 저장과 로그인](docs/2-3단계-해설.md)

## Firebase 설정

1. Firestore Database와 Authentication(이메일/비밀번호)을 켭니다.
2. [firestore.rules](firestore.rules) 내용을 Firestore의 **규칙** 탭에 붙여 넣고 게시합니다. 보기는 누구나, 등록은 로그인한 사람만, 수정과 삭제는 등록한 사람만 할 수 있습니다.
3. 프로젝트 설정의 웹 앱 설정값을 `.env`에 적습니다. `.env`는 GitHub에 올라가지 않습니다.
4. 배포할 때는 같은 값을 Vercel의 Environment Variables에 등록합니다.
