'use client'

export function Field({
  id, label, value, onChange, min = '0', step = '0.01', suffix,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  min?: string
  step?: string
  suffix?: string
}) {
  return (
    <label htmlFor={id}>
      <span>{label}</span>
      <div className="money-input">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          onChange={event => onChange(event.target.value)}
        />
        {suffix ? <span className="field-suffix">{suffix}</span> : null}
      </div>
    </label>
  )
}

export function TextField({
  id, label, value, onChange, placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  return (
    <label htmlFor={id}>
      <span>{label}</span>
      <div className="money-input">
        <input id={id} type="text" value={value} placeholder={placeholder} onChange={event => onChange(event.target.value)} />
      </div>
    </label>
  )
}

export function SelectField({
  id, label, value, onChange, options,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <label htmlFor={id}>
      <span>{label}</span>
      <div className="money-input">
        <select id={id} value={value} onChange={event => onChange(event.target.value)}>
          {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>
    </label>
  )
}

export function ResultPanel({
  label, value, rows, note, warn,
}: {
  label: string
  value: string
  rows: { label: string; value: string }[]
  note?: string
  warn?: string
}) {
  return (
    <div className="calculator-results" aria-live="polite">
      <p className="eyebrow">{label}</p>
      <div className="result-total"><strong>{value}</strong></div>
      {rows.length > 0 && (
        <dl>
          {rows.map(row => (
            <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>
          ))}
        </dl>
      )}
      {warn ? <p className="calculator-note calculator-warn" role="status">{warn}</p> : null}
      {note ? <p className="calculator-note">{note}</p> : null}
    </div>
  )
}

export function ModeSwitch({
  name, value, options, onChange,
}: {
  name: string
  value: string
  options: { id: string; label: string }[]
  onChange: (id: string) => void
}) {
  return (
    <div className="mode-switch" role="radiogroup" aria-label={name}>
      {options.map(option => (
        <button
          key={option.id}
          type="button"
          role="radio"
          aria-checked={value === option.id}
          className={value === option.id ? 'is-on' : ''}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
