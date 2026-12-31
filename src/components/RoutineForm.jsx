import { useRef, useState } from 'react'
import { useSubmit } from '../hooks/useSubmit.js'
import { CATEGORIES, EMPTY_FORM, toRoutine, validateRoutine } from '../lib/routine.js'
import Button from './Button.jsx'
import ChoiceGroup from './ChoiceGroup.jsx'
import Field from './Field.jsx'
import RoutineCard from './RoutineCard.jsx'

const CATEGORY_OPTIONS = CATEGORIES.map((name) => ({ value: name, label: name }))

// 등록과 수정이 함께 쓰는 폼. 처음 값(initial)과 저장할 일(onSave)만 부모가 정해 준다.
export default function RoutineForm({ initial = EMPTY_FORM, submitLabel, cancelTo, onSave }) {
  const [form, setForm] = useState(initial)
  const [touched, setTouched] = useState({}) // 한 번 다녀간 칸만 에러를 보여 준다
  const formRef = useRef(null)
  const { pending, failed, submit } = useSubmit(onSave)

  const errors = validateRoutine(form) // 입력값에서 계산되므로 따로 state로 두지 않는다
  const change = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))
  const touch = (name) => setTouched((prev) => ({ ...prev, [name]: true }))

  const field = (name) => ({
    name,
    value: form[name],
    error: touched[name] && errors[name],
    onChange: (event) => change(name, event.target.value),
    onBlur: () => touch(name),
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    const wrong = Object.keys(EMPTY_FORM).filter((name) => errors[name])
    if (wrong.length) {
      setTouched(Object.fromEntries(wrong.map((name) => [name, true])))
      formRef.current.querySelector(`[name="${wrong[0]}"]`)?.focus()
      return
    }
    submit(toRoutine(form))
  }

  return (
    <div className="form-layout">
      <form className="form" ref={formRef} onSubmit={handleSubmit} noValidate>
        <Field label="루틴 이름" required placeholder="예: 천천히 내쉬는 숨" {...field('title')} />
        <ChoiceGroup
          legend="분류"
          name="category"
          options={CATEGORY_OPTIONS}
          value={form.category}
          onChange={(value) => change('category', value)}
          error={touched.category && errors.category}
        />
        <Field label="걸리는 시간(분)" required inputMode="numeric" placeholder="예: 5" {...field('minutes')} />
        <Field label="한 줄 소개" {...field('summary')} />
        <Field label="따라 하는 순서" required as="textarea" rows={6} hint="한 줄에 한 가지씩 적어 주세요." {...field('steps')} />

        {failed && <p className="form__failed" role="alert">저장하지 못했습니다. 적은 내용은 그대로 있으니 다시 눌러 주세요.</p>}
        <div className="actions">
          <Button type="submit" pending={pending} pendingText="저장하는 중">{submitLabel}</Button>
          <Button variant="text" to={cancelTo}>취소</Button>
        </div>
      </form>

      <aside className="preview" aria-label="미리보기">
        <p className="field__label">목록에서는 이렇게 보여요</p>
        <RoutineCard routine={{ ...toRoutine(form), title: form.title || '루틴 이름', category: form.category || '분류' }} />
      </aside>
    </div>
  )
}
