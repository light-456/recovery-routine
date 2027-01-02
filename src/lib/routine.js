// 루틴 데이터의 모양과 규칙. 화면(React)과 상관없는 순수한 함수만 둔다.
export const CATEGORIES = ['호흡', '충전체조', '걷기', '마음 돌봄', '쉼']

// 홈의 시간 버튼과 목록의 시간 필터가 함께 쓴다
export const TIMES = [3, 5, 10, 15, 30, 60]
// 바꾸면 firestore.rules 도 함께 고치고 npm run test:rules 로 확인한다
export const LIMITS = { title: 40, summary: 80, minutesMax: 60, stepsMax: 12, stepLength: 300, stepsLength: 2400 }

export const EMPTY_FORM = { title: '', category: '', minutes: '', summary: '', steps: '' }

// 폼에서는 순서를 '한 줄에 하나씩' 글로 다루고, 저장할 때 배열로 바꾼다.
export const toSteps = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean)

export const toForm = ({ title, category, minutes, summary, steps }) => ({
  title,
  category,
  minutes: String(minutes),
  summary,
  steps: steps.join('\n'),
})

export const toRoutine = (form) => ({
  title: form.title.trim(),
  category: form.category,
  minutes: Number(form.minutes),
  summary: form.summary.trim(),
  steps: toSteps(form.steps),
})

// 잘못된 칸만 { 칸이름: 안내문 } 으로 돌려준다. 빈 객체면 통과.
export function validateRoutine(form) {
  const errors = {}
  const minutes = Number(form.minutes)
  const steps = toSteps(form.steps)

  if (!form.title.trim()) errors.title = '루틴 이름을 적어 주세요.'
  else if (form.title.trim().length > LIMITS.title) errors.title = `이름은 ${LIMITS.title}자까지 쓸 수 있어요.`

  if (!CATEGORIES.includes(form.category)) errors.category = '분류를 하나 골라 주세요.'

  if (!form.minutes.trim()) errors.minutes = '걸리는 시간을 적어 주세요.'
  else if (!Number.isInteger(minutes) || minutes < 1 || minutes > LIMITS.minutesMax)
    errors.minutes = `1부터 ${LIMITS.minutesMax}까지 숫자로 적어 주세요.`

  if (form.summary.trim().length > LIMITS.summary) errors.summary = `소개는 ${LIMITS.summary}자까지 쓸 수 있어요.`

  if (steps.length === 0) errors.steps = '따라 할 순서를 한 가지 이상 적어 주세요.'
  else if (steps.length > LIMITS.stepsMax) errors.steps = `순서는 ${LIMITS.stepsMax}개까지 쓸 수 있어요.`
  else {
    const long = steps.findIndex((step) => step.length > LIMITS.stepLength)
    const total = steps.join('').length
    if (long >= 0) errors.steps = `${long + 1}번째 줄이 ${steps[long].length}자예요. 한 줄에 ${LIMITS.stepLength}자까지 쓸 수 있어요.`
    else if (total > LIMITS.stepsLength) errors.steps = `순서가 모두 ${total}자예요. 합해서 ${LIMITS.stepsLength}자까지 쓸 수 있어요.`
  }

  return errors
}

export function filterRoutines(routines, { category, maxMinutes }) {
  return routines.filter(
    (routine) =>
      (!category || routine.category === category) && (!maxMinutes || routine.minutes <= maxMinutes),
  )
}

// 순서에 번호를 직접 적었으면 그 번호를 쓰고(번호 없는 줄은 비움), 하나도 없으면 차례대로 붙인다
export function numberSteps(steps) {
  const typed = steps.map((step) => step.match(/^\s*(\d{1,2})[.)](?!\d)\s*(\S.*)$/s))
  if (!typed.some(Boolean)) return steps.map((text, index) => ({ number: String(index + 1), text }))
  return steps.map((step, index) =>
    typed[index] ? { number: typed[index][1], text: typed[index][2] } : { number: '', text: step.trim() },
  )
}
