import { useId } from 'react'

// 여럿 중 하나 고르기. 목록의 필터와 등록 폼의 분류가 함께 쓴다.
export default function ChoiceGroup({ legend, name, options, value, onChange, error }) {
  const id = useId()
  return (
    <fieldset className="choices" aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="field__label">{legend}</legend>
      <div className="choices__list">
        {options.map((option) => (
          <label className="choice" key={option.value}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              aria-invalid={Boolean(error)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="field__error" id={`${id}-error`}>{error}</p>}
    </fieldset>
  )
}
