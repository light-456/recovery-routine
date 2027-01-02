import { CATEGORIES, LIMITS } from '../src/lib/routine.js'

// 폼에 적는 모양 그대로의 예시. 폼 시험과 규칙 시험이 함께 쓴다.
const form = (changes) => ({ title: '천천히 내쉬는 숨', category: '호흡', minutes: '3', summary: '', steps: '앉습니다.\n쉽니다.', ...changes })
const text = (length) => '가'.repeat(length)
const lines = (count, length = 1) => Array(count).fill(text(length)).join('\n')
const { title, summary, minutesMax, stepsMax, stepLength, stepsLength } = LIMITS

export const CASES = [
  { name: '기본 예시', form: form(), ok: true },
  ...CATEGORIES.map((category) => ({ name: `분류 ${category}`, form: form({ category }), ok: true })),
  { name: '없는 분류', form: form({ category: '스트레칭' }), ok: false },
  { name: '분류를 고르지 않음', form: form({ category: '' }), ok: false },

  { name: '이름이 빈칸', form: form({ title: '' }), ok: false },
  { name: '이름이 띄어쓰기뿐', form: form({ title: '   ' }), ok: false },
  { name: '이름이 최대 길이', form: form({ title: text(title) }), ok: true },
  { name: '이름이 한 글자 넘침', form: form({ title: text(title + 1) }), ok: false },
  { name: '이름의 이모지는 두 글자로 셈', form: form({ title: '😀'.repeat(title / 2 + 1) }), ok: false },

  { name: '시간이 0분', form: form({ minutes: '0' }), ok: false },
  { name: '시간이 1분', form: form({ minutes: '1' }), ok: true },
  { name: '시간이 최댓값', form: form({ minutes: String(minutesMax) }), ok: true },
  { name: '시간이 최댓값을 넘음', form: form({ minutes: String(minutesMax + 1) }), ok: false },
  { name: '시간이 소수', form: form({ minutes: '2.5' }), ok: false },
  { name: '시간이 글자', form: form({ minutes: '세 시간' }), ok: false },

  { name: '소개가 최대 길이', form: form({ summary: text(summary) }), ok: true },
  { name: '소개가 한 글자 넘침', form: form({ summary: text(summary + 1) }), ok: false },

  { name: '순서가 빈칸', form: form({ steps: '' }), ok: false },
  { name: '순서가 띄어쓰기뿐', form: form({ steps: '  \n  ' }), ok: false },
  { name: '순서가 최대 개수', form: form({ steps: lines(stepsMax) }), ok: true },
  { name: '순서가 한 개 넘침', form: form({ steps: lines(stepsMax + 1) }), ok: false },
  { name: '한 항목이 최대 길이', form: form({ steps: text(stepLength) }), ok: true },
  { name: '첫 항목이 한 글자 넘침', form: form({ steps: text(stepLength + 1) }), ok: false },
  { name: '마지막 항목이 한 글자 넘침', form: form({ steps: `${lines(stepsMax - 1)}\n${text(stepLength + 1)}` }), ok: false },
  { name: '순서의 합이 최대 길이', form: form({ steps: lines(stepsLength / stepLength, stepLength) }), ok: true },
  { name: '순서의 합이 한 글자 넘침', form: form({ steps: `${lines(stepsLength / stepLength, stepLength)}\n가` }), ok: false },
]
