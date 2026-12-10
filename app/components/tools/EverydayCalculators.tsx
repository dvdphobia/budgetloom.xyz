'use client'

import { useMemo, useState } from 'react'
import {
  CURRENCY_RATE_NOTE, CURRENCY_RATES, convertCurrency, formatMoney, hourlyFromSalary, parseAmount,
  payFromHourly, percentChange, percentOf, settleRoommates, splitEven, whatPercent,
} from '@/lib/formulas'
import { Field, ModeSwitch, ResultPanel, SelectField } from './Fields'

export function TipCalculator() {
  const [bill, setBill] = useState('42')
  const [tip, setTip] = useState('18')
  const [tax, setTax] = useState('8')
  const [people, setPeople] = useState('2')
  const result = splitEven(parseAmount(bill), parseAmount(tax), parseAmount(tip), Math.max(1, Math.round(parseAmount(people)) || 1))
  return (
    <section className="calculator" aria-label="Tip calculator">
      <div className="calculator-fields">
        <Field id="tip-bill" label="Bill before tax ($)" value={bill} onChange={setBill} />
        <Field id="tip-rate" label="Tip (%)" value={tip} onChange={setTip} step="1" />
        <Field id="tip-tax" label="Tax (%)" value={tax} onChange={setTax} step="0.01" />
        <Field id="tip-people" label="People splitting the total" value={people} onChange={setPeople} step="1" />
        <div className="row-actions">
          {['15', '18', '20', '25'].map(choice => (
            <button key={choice} type="button" className={`btn btn-ghost btn-sm ${tip === choice ? 'is-selected' : ''}`} onClick={() => setTip(choice)}>{choice}%</button>
          ))}
        </div>
      </div>
      <ResultPanel
        label="Each person pays"
        value={formatMoney(result.each)}
        rows={[
          { label: 'Tip', value: formatMoney(result.tip) },
          { label: 'Tax', value: formatMoney(result.tax) },
          { label: 'Total', value: formatMoney(result.total) },
        ]}
        note="The tip is a percent of the pre-tax bill. Tax is added on top and the combined total is split evenly."
      />
    </section>
  )
}

type Person = { id: string; name: string }
type Expense = { id: string; label: string; amount: string; payerId: string; splitIds: string[] }
const starterPeople: Person[] = [
  { id: 'alex', name: 'Alex' },
  { id: 'jordan', name: 'Jordan' },
]
const starterExpenses: Expense[] = [
  { id: 'groceries', label: 'Groceries', amount: '86', payerId: 'alex', splitIds: ['alex', 'jordan'] },
  { id: 'internet', label: 'Internet', amount: '40', payerId: 'jordan', splitIds: ['alex', 'jordan'] },
]

export function SplitTheBill() {
  const [mode, setMode] = useState('even')
  const [bill, setBill] = useState('64')
  const [tax, setTax] = useState('8')
  const [tip, setTip] = useState('18')
  const [peopleCount, setPeopleCount] = useState('3')
  const [people, setPeople] = useState<Person[]>(starterPeople)
  const [expenses, setExpenses] = useState<Expense[]>(starterExpenses)
  const even = splitEven(parseAmount(bill), parseAmount(tax), parseAmount(tip), Math.max(1, Math.round(parseAmount(peopleCount)) || 1))
  const settlement = useMemo(() => settleRoommates(
    people,
    expenses.map(expense => ({ amount: parseAmount(expense.amount), payerId: expense.payerId, splitIds: expense.splitIds })),
  ), [people, expenses])

  const rename = (id: string, name: string) => setPeople(current => current.map(person => person.id === id ? { ...person, name } : person))
  const removePerson = (id: string) => {
    setPeople(current => current.filter(person => person.id !== id))
    setExpenses(current => current.map(expense => ({
      ...expense,
      payerId: expense.payerId === id ? '' : expense.payerId,
      splitIds: expense.splitIds.filter(splitId => splitId !== id),
    })))
  }

  return (
    <section className="calculator-shell" aria-label="Bill splitter">
      <ModeSwitch name="Split mode" value={mode} onChange={setMode} options={[
        { id: 'even', label: 'Even split' },
        { id: 'roommates', label: 'Roommates' },
      ]} />
      {mode === 'even' ? (
        <div className="calculator">
          <div className="calculator-fields">
            <Field id="split-bill" label="Subtotal before tax ($)" value={bill} onChange={setBill} />
            <Field id="split-tax" label="Tax (%)" value={tax} onChange={setTax} />
            <Field id="split-tip" label="Tip (%)" value={tip} onChange={setTip} step="1" />
            <Field id="split-people" label="People" value={peopleCount} onChange={setPeopleCount} step="1" />
          </div>
          <ResultPanel
            label="Each person"
            value={formatMoney(even.each)}
            rows={[
              { label: 'Tip', value: formatMoney(even.tip) },
              { label: 'Tax', value: formatMoney(even.tax) },
              { label: 'Table total', value: formatMoney(even.total) },
            ]}
            note="Tip is calculated on the subtotal, then tax is added, then the total is divided evenly."
          />
        </div>
      ) : (
        <>
          <div className="stack-list">
            <div className="stack-row">
              {people.map(person => (
                <label key={person.id} className="grow">
                  <span className="sr-only">Name</span>
                  <input value={person.name} maxLength={24} onChange={event => rename(person.id, event.target.value)} />
                  {people.length > 2 && <button type="button" className="text-button" onClick={() => removePerson(person.id)}>Remove</button>}
                </label>
              ))}
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPeople(current => current.length >= 8 ? current : [...current, { id: crypto.randomUUID(), name: `Roommate ${current.length + 1}` }])}>Add person</button>
            </div>
            {expenses.map(expense => (
              <div className="expense-card" key={expense.id}>
                <div className="stack-row">
                  <label className="grow"><span>Expense</span><input value={expense.label} maxLength={40} onChange={event => setExpenses(current => current.map(item => item.id === expense.id ? { ...item, label: event.target.value } : item))} /></label>
                  <label><span>Amount</span><input inputMode="decimal" value={expense.amount} onChange={event => setExpenses(current => current.map(item => item.id === expense.id ? { ...item, amount: event.target.value } : item))} /></label>
                  <label>
                    <span>Paid by</span>
                    <select value={expense.payerId} onChange={event => setExpenses(current => current.map(item => item.id === expense.id ? { ...item, payerId: event.target.value } : item))}>
                      {people.map(person => <option key={person.id} value={person.id}>{person.name || 'Unnamed'}</option>)}
                    </select>
                  </label>
                  <button type="button" className="text-button" onClick={() => setExpenses(current => current.filter(item => item.id !== expense.id))}>Remove</button>
                </div>
                <fieldset className="check-grid">
                  <legend>Split with</legend>
                  {people.map(person => (
                    <label key={person.id}>
                      <input
                        type="checkbox"
                        checked={expense.splitIds.includes(person.id)}
                        onChange={event => setExpenses(current => current.map(item => {
                          if (item.id !== expense.id) return item
                          const splitIds = event.target.checked
                            ? [...item.splitIds, person.id]
                            : item.splitIds.filter(id => id !== person.id)
                          return { ...item, splitIds }
                        }))}
                      />
                      <span>{person.name || 'Unnamed'}</span>
                    </label>
                  ))}
                </fieldset>
              </div>
            ))}
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setExpenses(current => [...current, { id: crypto.randomUUID(), label: '', amount: '', payerId: people[0]?.id || '', splitIds: people.map(person => person.id) }])}>Add an expense</button>
          </div>
          <ResultPanel
            label="Suggested paybacks"
            value={settlement.transfers.length ? `${settlement.transfers.length} payment${settlement.transfers.length === 1 ? '' : 's'}` : 'Settled'}
            rows={[
              ...settlement.nets.map(person => ({
                label: person.name || 'Unnamed',
                value: person.net > 0.009 ? `is owed ${formatMoney(person.net)}` : person.net < -0.009 ? `owes ${formatMoney(Math.abs(person.net))}` : 'even',
              })),
              ...settlement.transfers.map(transfer => ({
                label: `${transfer.from} pays ${transfer.to}`,
                value: formatMoney(transfer.amount),
              })),
            ]}
            note="Each expense is shared equally by the people checked. The payer is credited for the full amount. This does not send a payment."
          />
        </>
      )}
    </section>
  )
}

export function HourlyToSalary() {
  const [direction, setDirection] = useState('hourly')
  const [hourly, setHourly] = useState('16')
  const [salary, setSalary] = useState('32000')
  const [hours, setHours] = useState('20')
  const [weeks, setWeeks] = useState('32')
  const fromHourly = payFromHourly(parseAmount(hourly), parseAmount(hours), parseAmount(weeks))
  const fromSalary = hourlyFromSalary(parseAmount(salary), parseAmount(hours), parseAmount(weeks))
  return (
    <section className="calculator" aria-label="Hourly to salary calculator">
      <div className="calculator-fields">
        <ModeSwitch name="Direction" value={direction} onChange={setDirection} options={[
          { id: 'hourly', label: 'Hourly to salary' },
          { id: 'salary', label: 'Salary to hourly' },
        ]} />
        {direction === 'hourly'
          ? <Field id="wage" label="Hourly wage ($)" value={hourly} onChange={setHourly} />
          : <Field id="salary" label="Yearly pay ($)" value={salary} onChange={setSalary} />}
        <Field id="hours" label="Hours per week" value={hours} onChange={setHours} step="1" />
        <Field id="weeks" label="Weeks per year" value={weeks} onChange={setWeeks} step="1" />
        <div className="row-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setHours('20'); setWeeks('32') }}>Campus year</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setHours('40'); setWeeks('52') }}>Full year</button>
        </div>
      </div>
      {direction === 'hourly' ? (
        <ResultPanel
          label="Yearly gross pay"
          value={formatMoney(fromHourly.annual)}
          rows={[
            { label: 'Monthly average', value: formatMoney(fromHourly.monthly) },
            { label: 'Weekly', value: formatMoney(fromHourly.weekly) },
          ]}
          note="Gross pay before taxes and deductions. A campus job that pauses in summer should not use 52 weeks."
        />
      ) : (
        <ResultPanel
          label="Hourly equivalent"
          value={formatMoney(fromSalary)}
          rows={[
            { label: 'Monthly average', value: formatMoney(parseAmount(salary) / 12) },
            { label: 'Hours in the period', value: String(parseAmount(hours) * parseAmount(weeks)) },
          ]}
          note="The hourly figure divides yearly pay by the hours and weeks you entered. Overtime premiums are not added."
        />
      )}
    </section>
  )
}

export function CurrencyConverter() {
  const [amount, setAmount] = useState('100')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')
  const converted = convertCurrency(parseAmount(amount), from, to)
  const options = CURRENCY_RATES.map(rate => ({ value: rate.code, label: `${rate.code} · ${rate.name}` }))
  return (
    <section className="calculator" aria-label="Currency converter">
      <div className="calculator-fields">
        <Field id="fx-amount" label="Amount" value={amount} onChange={setAmount} />
        <SelectField id="fx-from" label="From" value={from} onChange={setFrom} options={options} />
        <SelectField id="fx-to" label="To" value={to} onChange={setTo} options={options} />
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setFrom(to); setTo(from) }}>Swap currencies</button>
      </div>
      <ResultPanel
        label={to}
        value={converted === null ? '—' : formatMoney(converted, to)}
        rows={[{ label: 'Planning rate', value: converted === null || parseAmount(amount) === 0 ? '—' : `1 ${from} ≈ ${formatMoney(convertCurrency(1, from, to) || 0, to)}` }]}
        note={CURRENCY_RATE_NOTE}
      />
    </section>
  )
}

export function PercentageCalculator() {
  const [mode, setMode] = useState('of')
  const [a, setA] = useState('15')
  const [b, setB] = useState('80')
  const left = parseAmount(a)
  const right = parseAmount(b)
  let value = '—'
  let detail = ''
  if (mode === 'of') {
    value = percentOf(left, right).toLocaleString('en-US', { maximumFractionDigits: 2 })
    detail = `${a || 0}% of ${b || 0}`
  } else if (mode === 'is') {
    const share = whatPercent(left, right)
    value = share === null ? '—' : `${share.toFixed(2)}%`
    detail = right === 0 ? 'The second number cannot be zero.' : `${a || 0} is this percent of ${b || 0}`
  } else {
    const change = percentChange(left, right)
    value = change === null ? '—' : `${change.toFixed(2)}%`
    detail = left === 0 ? 'Percent change needs a starting number other than zero.' : `From ${a || 0} to ${b || 0}`
  }
  const labels = mode === 'of'
    ? ['Percent', 'Of this number']
    : mode === 'is'
      ? ['Part', 'Whole']
      : ['Starting number', 'New number']
  return (
    <section className="calculator" aria-label="Percentage calculator">
      <div className="calculator-fields">
        <ModeSwitch name="Percentage question" value={mode} onChange={setMode} options={[
          { id: 'of', label: 'X% of Y' },
          { id: 'is', label: 'X is what % of Y' },
          { id: 'change', label: 'Percent change' },
        ]} />
        <Field id="pct-a" label={labels[0]} value={a} onChange={setA} />
        <Field id="pct-b" label={labels[1]} value={b} onChange={setB} />
      </div>
      <ResultPanel label="Result" value={value} rows={[{ label: 'Question', value: detail }]} note="Percent change is measured from the starting number. An increase is positive and a decrease is negative." />
    </section>
  )
}

export function DiscountCalculator() {
  const [price, setPrice] = useState('48')
  const [off, setOff] = useState('25')
  const [tax, setTax] = useState('0')
  const original = parseAmount(price)
  const discount = Math.min(100, parseAmount(off))
  const saved = original * discount / 100
  const sale = original - saved
  const taxDue = sale * parseAmount(tax) / 100
  return (
    <section className="calculator" aria-label="Discount calculator">
      <div className="calculator-fields">
        <Field id="disc-price" label="Original price ($)" value={price} onChange={setPrice} />
        <Field id="disc-off" label="Percent off" value={off} onChange={setOff} step="1" />
        <Field id="disc-tax" label="Sales tax on the sale price (%)" value={tax} onChange={setTax} />
      </div>
      <ResultPanel
        label="You pay"
        value={formatMoney(sale + taxDue)}
        rows={[
          { label: 'Sale price before tax', value: formatMoney(sale) },
          { label: 'You save', value: formatMoney(saved) },
          { label: 'Tax', value: formatMoney(taxDue) },
        ]}
        note="One discount, applied before tax. A second coupon on the reduced price is a separate calculation, not the two percents added together."
      />
    </section>
  )
}
