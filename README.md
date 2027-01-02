# 나만의 회복 루틴

호흡, 충전체조, 걷기처럼 짧은 회복 루틴을 등록하고, 지금 낼 수 있는 시간에 맞춰 찾아보는 React 서비스입니다.

사이트: https://recovery-routine-nu.vercel.app  
만든 사람 소개: https://light-456.github.io/portfolio/

## 화면

![홈: 지금 몇 분 쉴 수 있나요? 3분부터 60분까지 시간 버튼](docs/images/home.png)

| 목록: 분류와 시간으로 고르기 | 등록: 목록에 보일 모습을 미리 보기 |
| --- | --- |
| ![루틴 카드가 나열된 목록 화면](docs/images/list.png) | ![입력 폼과 미리보기 카드가 나란히 있는 등록 화면](docs/images/form.png) |

## 실행 방법

Node.js 22 이상이 필요합니다.

```bash
npm install
cp .env.example .env   # 만든 .env 에 Firebase 설정값을 채운다
npm run dev      # http://localhost:5173
npm run build    # 배포용 파일 만들기
npm run lint     # 코드 검사
npm test         # 폼 검증 시험
npm run test:rules   # 폼 검증과 Firestore 규칙의 기준이 같은지 시험 (Java 21 이상 필요)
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
├── components/   # 다시 쓰는 화면 조각. 데이터는 직접 불러오지 않고 props로 받는다
├── hooks/        # 불러오기(useAsync, useRoutines), 보내기(useSubmit)
├── context/      # 앱 전체가 쓰는 상태: 로그인한 사람, 알림
├── lib/          # 데이터 규칙(routine.js), Firebase와의 통신(routinesApi.js, authApi.js)
└── styles/
```

**나누는 기준:** 두 곳 이상에서 쓰거나(`Button`, `EmptyState`), 스스로 상태를 가지거나(`RoutineForm`), 하는 일이 뚜렷하면(`ConfirmDialog`) 컴포넌트로 뺍니다. 한 페이지에서만 쓰는 짧은 화면은 그 페이지에 둡니다.

## 상태와 렌더링

화면은 **이벤트 → 상태 변경 → 렌더링** 순서로만 바뀝니다. 대표 3곳은 다음과 같습니다.

| 곳 | 이벤트 | 상태 | 화면 |
| --- | --- | --- | --- |
| 목록 (`useAsync`) | 페이지 열기, 다시 시도 | `status`: `loading` → `success` 또는 `error` | `Loading` → 카드 목록, `EmptyState`, `ErrorState` |
| 폼 (`RoutineForm`, `useSubmit`) | 입력, 등록 | `form`, `touched`, `pending`, `error` | 미리보기, 입력 오류, '저장하는 중', 서버 오류 |
| 삭제 (`RoutineDetailPage`) | 삭제, 취소 | `asking` | 확인 창이 열리고 닫힘 |

페이지 이동까지 이어지는 흐름, 화면별 데이터 흐름, 훅의 관계: [렌더링 흐름](docs/렌더링-흐름.md)

- `useRoutines`는 목록 전체를, `useRoutine(id)`는 루틴 하나를 불러옵니다. 둘 다 `useAsync`를 씁니다.
- `useSubmit`은 등록, 수정, 삭제, 로그인의 진행 중과 실패를 관리합니다.

## Firebase를 고른 이유

핵심 데이터가 '루틴' 하나뿐이라 관계형 표가 필요 없고, 한동안 방문자가 없어도 프로젝트가 멈추지 않아서 Supabase 대신 Firebase를 골랐습니다. 비교표와 연동하며 겪은 어려움: [백엔드 선택](docs/백엔드-선택.md)

## 배포 주소에서 확인한 결과

2026-12-31에 https://recovery-routine-nu.vercel.app 에서 목록, 상세, 등록, 수정, 삭제를 시험했고 모두 성공했습니다. 저장 결과는 Firestore에서 다시 읽어 확인했습니다. 시각별 기록: [배포 확인](docs/배포-확인.md)

## 보너스 과제

- **전역 상태:** 로그인한 사람과 알림을 Context로 관리합니다.
- **메모이제이션:** `RoutineCard`에 `React.memo`를 적용해, 필터를 네 번 바꾸는 동안 카드를 그린 횟수가 19번에서 4번으로 줄었습니다.
- **인증:** Firebase Authentication으로 로그인하고, 등록과 수정 화면은 보호 라우트로 막습니다.

자세한 설명과 측정 결과: [보너스 과제](docs/보너스-과제.md)

## 쉽게 풀어 쓴 설명

[1단계 화면과 상태](docs/1단계-해설.md), [2·3단계 저장과 로그인](docs/2-3단계-해설.md)

## 입력 검증과 테스트

같은 기준을 두 곳에서 검사합니다. 폼(`src/lib/routine.js`)은 저장하기 전에 무엇을 고쳐야 하는지 알려 주고, 규칙(`firestore.rules`)은 폼을 거치지 않은 요청까지 막습니다.

두 기준이 어긋나면 폼은 통과했는데 저장만 실패합니다. 그래서 [tests/cases.js](tests/cases.js)의 같은 예시를 폼과 규칙에 모두 넣고, 결과가 다르면 시험이 실패하게 했습니다. 규칙 시험은 진짜 데이터가 아니라 내 컴퓨터의 가짜 Firestore(에뮬레이터)로 합니다.

## Firebase 설정

1. Firestore Database와 Authentication(이메일/비밀번호)을 켭니다.
2. [firestore.rules](firestore.rules) 내용을 Firestore의 **규칙** 탭에 붙여 넣고 게시합니다. 보기는 누구나, 등록은 로그인한 사람만, 수정과 삭제는 등록한 사람만 할 수 있습니다.
3. 프로젝트 설정의 웹 앱 설정값을 `.env`에 적습니다. `.env`는 GitHub에 올라가지 않습니다.
4. 배포할 때는 같은 값을 Vercel의 Environment Variables에 등록합니다.
