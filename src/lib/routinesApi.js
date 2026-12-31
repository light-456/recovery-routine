// [1단계 임시] 브라우저 메모리에 담아 두는 연습용 저장소. 새로고침하면 처음으로 돌아간다.
// 2단계에서 이 파일의 속만 Firebase로 바꾼다. 함수 이름과 주고받는 값이 같으므로 화면 코드는 그대로 둔다.
let nextId = 5
let routines = [
  {
    id: '1',
    title: '천천히 내쉬는 숨',
    category: '호흡',
    minutes: 3,
    summary: '들이쉬는 숨보다 내쉬는 숨을 길게 해 봅니다.',
    steps: ['편하게 앉아 어깨 힘을 뺍니다.', '코로 넷까지 세며 들이쉽니다.', '입으로 여섯까지 세며 내쉽니다.', '편안한 속도로 3분 동안 이어 갑니다.'],
  },
  {
    id: '2',
    title: '앉아서 푸는 목과 어깨',
    category: '스트레칭',
    minutes: 5,
    summary: '의자에서 일어나지 않고 할 수 있습니다.',
    steps: ['어깨를 귀까지 올렸다가 툭 내려놓습니다. 다섯 번 합니다.', '고개를 오른쪽으로 기울여 세 번 숨 쉽니다.', '왼쪽도 똑같이 합니다.', '양손을 깍지 끼고 앞으로 길게 뻗습니다.'],
  },
  {
    id: '3',
    title: '발바닥을 느끼며 걷기',
    category: '걷기',
    minutes: 10,
    summary: '속도보다 발이 땅에 닿는 느낌에 집중합니다.',
    steps: ['평소보다 조금 느리게 걷기 시작합니다.', '발뒤꿈치, 발바닥, 발가락이 닿는 순서를 느껴 봅니다.', '다른 생각이 들면 다시 발로 돌아옵니다.'],
  },
  {
    id: '4',
    title: '고마운 일 세 줄 쓰기',
    category: '마음 돌봄',
    minutes: 5,
    summary: '잠들기 전 하루를 돌아보는 짧은 기록입니다.',
    steps: ['종이와 펜을 준비합니다.', '오늘 고마웠던 일을 세 가지 적습니다.', '하나를 골라 왜 고마웠는지 한 줄 더 씁니다.'],
  },
]

const wait = () => new Promise((resolve) => setTimeout(resolve, 500))

// 목록: 루틴 배열
export async function fetchRoutines() {
  await wait()
  return [...routines]
}

// 상세: 루틴 하나, 없으면 null
export async function fetchRoutine(id) {
  await wait()
  return routines.find((routine) => routine.id === id) ?? null
}

// 등록: 새 루틴의 id
export async function createRoutine(data) {
  await wait()
  const id = String(nextId++)
  routines = [{ id, ...data }, ...routines]
  return id
}

export async function updateRoutine(id, data) {
  await wait()
  routines = routines.map((routine) => (routine.id === id ? { id, ...data } : routine))
}

export async function deleteRoutine(id) {
  await wait()
  routines = routines.filter((routine) => routine.id !== id)
}
