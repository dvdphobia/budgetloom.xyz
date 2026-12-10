'use client'

import { useMemo, useState } from 'react'
import { formatMoney, formatMonths, parseAmount, simulateCardMinimum, simulateDebts, type DebtInput } from '@/lib/formulas'
import { Field, ResultPanel } from './Fields'

function payoffRows(label: string, balance: number, apr: number, payment: number) {
  const result = simulateDebts([{ name: label, balance, apr, minimum: payment }], 0, 'avalanche')
  return result
}

export function StudentLoanPayoff() {
  const [balance, setBalance] = useState('18000')
  const [apr, setApr] = useState('5.5')
  const [payment, setPayment] = useState('200')
  const [extra, setExtra] = useState('50')
  const principal = parseAmount(balance)
  const rate = parseAmount(apr)
  const base = parseAmount(payment)
  const added = parseAmount(extra)
  const current = payoffRows('loan', principal, rate, base)
  const faster = payoffRows('loan', principal, rate, base + added)
  const saved = current.paidOff && faster.paidOff ? Math.max(0, current.interest - faster.interest) : 0
  return (
    <section className="calculator" aria-label="Student loan payoff calculator">
      <div className="calculator-fields">
        <Field id="loan-balance" label="Current balance ($)" value={balance} onChange={setBalance} />
        <Field id="loan-apr" label="Interest rate (APR %)" value={apr} onChange={setApr} step="0.01" />
        <Field id="loan-payment" label="Monthly payment you already make ($)" value={payment} onChange={setPayment} />
        <Field id="loan-extra" label="Extra you could add ($)" value={extra} onChange={setExtra} />
      </div>
      <ResultPanel
        label="With the extra payment"
        value={formatMonths(faster.months, faster.paidOff)}
        rows={[
          { label: 'Payment used', value: formatMoney(base + added) },
          { label: 'Interest with extra', value: faster.paidOff ? formatMoney(faster.interest) : '—' },
          { label: 'Time at the current payment', value: formatMonths(current.months, current.paidOff) },
          { label: 'Interest at the current payment', value: current.paidOff ? formatMoney(current.interest) : '—' },
          { label: 'Interest avoided by paying extra', value: formatMoney(saved) },
        ]}
        warn={!faster.paidOff ? 'That payment does not cover monthly interest, so the balance does not fall.' : undefined}
        note="Interest is compounded monthly for this estimate. Servicers that accrue daily will differ by a small amount. Forgiveness and income-driven plans are not included."
      />
    </section>
  )
}

export function CreditCardPayoff() {
  const [balance, setBalance] = useState('1200')
  const [apr, setApr] = useState('19.99')
  const [payment, setPayment] = useState('60')
  const principal = parseAmount(balance)
  const rate = parseAmount(apr)
  const fixed = payoffRows('card', principal, rate, parseAmount(payment))
  const minimum = simulateCardMinimum(principal, rate)
  return (
    <section className="calculator" aria-label="Credit card payoff calculator">
      <div className="calculator-fields">
        <Field id="card-balance" label="Statement balance ($)" value={balance} onChange={setBalance} />
        <Field id="card-apr" label="Purchase APR (%)" value={apr} onChange={setApr} />
        <Field id="card-payment" label="Fixed amount you will pay each month ($)" value={payment} onChange={setPayment} />
      </div>
      <ResultPanel
        label="Fixed payment payoff"
        value={formatMonths(fixed.months, fixed.paidOff)}
        rows={[
          { label: 'Interest at your payment', value: fixed.paidOff ? formatMoney(fixed.interest) : '—' },
          { label: 'Total paid', value: fixed.paidOff ? formatMoney(fixed.totalPaid) : '—' },
          { label: 'Typical minimum (2% or $25)', value: formatMonths(minimum.months, minimum.paidOff) },
          { label: 'Interest on that minimum', value: minimum.paidOff ? formatMoney(minimum.interest) : 'Does not pay the balance down' },
        ]}
        warn={!fixed.paidOff ? 'The fixed payment does not cover monthly interest.' : undefined}
        note="The minimum model is the greater of $25 or 2% of the balance, recalculated each month. Your issuer may use a different formula. New purchases are not included."
      />
    </section>
  )
}

type DebtRow = { id: string; name: string; balance: string; apr: string; minimum: string }
const starterDebts: DebtRow[] = [
  { id: 'store', name: 'Bookstore card', balance: '400', apr: '6', minimum: '25' },
  { id: 'card', name: 'Credit card', balance: '2200', apr: '22', minimum: '55' },
  { id: 'loan', name: 'Student loan', balance: '6000', apr: '5.5', minimum: '70' },
]

export function DebtSnowballAvalanche() {
  const [rows, setRows] = useState<DebtRow[]>(starterDebts)
  const [extra, setExtra] = useState('80')
  const snowball = useMemo(() => {
    const list: DebtInput[] = rows.map(row => ({
      name: row.name || 'Debt',
      balance: parseAmount(row.balance),
      apr: parseAmount(row.apr),
      minimum: parseAmount(row.minimum),
    }))
    return simulateDebts(list, parseAmount(extra), 'snowball')
  }, [rows, extra])
  const avalanche = useMemo(() => {
    const list: DebtInput[] = rows.map(row => ({
      name: row.name || 'Debt',
      balance: parseAmount(row.balance),
      apr: parseAmount(row.apr),
      minimum: parseAmount(row.minimum),
    }))
    return simulateDebts(list, parseAmount(extra), 'avalanche')
  }, [rows, extra])
  const interestGap = snowball.paidOff && avalanche.paidOff ? snowball.interest - avalanche.interest : 0
  const update = (id: string, patch: Partial<DebtRow>) => setRows(current => current.map(row => row.id === id ? { ...row, ...patch } : row))

  return (
    <section className="calculator-shell" aria-label="Debt snowball versus avalanche">
      <div className="stack-list">
        {rows.map(row => (
          <div className="stack-row debt-row" key={row.id}>
            <label className="grow"><span className="sr-only">Name</span><input value={row.name} maxLength={32} onChange={event => update(row.id, { name: event.target.value })} /></label>
            <label><span>Balance</span><input inputMode="decimal" value={row.balance} onChange={event => update(row.id, { balance: event.target.value })} /></label>
            <label><span>APR %</span><input inputMode="decimal" value={row.apr} onChange={event => update(row.id, { apr: event.target.value })} /></label>
            <label><span>Minimum</span><input inputMode="decimal" value={row.minimum} onChange={event => update(row.id, { minimum: event.target.value })} /></label>
            <button type="button" className="text-button" onClick={() => setRows(current => current.filter(item => item.id !== row.id))} aria-label={`Remove ${row.name || 'debt'}`}>Remove</button>
          </div>
        ))}
        <div className="row-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRows(current => [...current, { id: crypto.randomUUID(), name: 'New debt', balance: '', apr: '', minimum: '' }])}>Add a debt</button>
        </div>
      </div>
      <div className="calculator">
        <div className="calculator-fields">
          <Field id="debt-extra" label="Extra payment after all minimums ($)" value={extra} onChange={setExtra} />
          <p className="field-help">Both methods pay every minimum. Snowball puts the extra on the smallest balance. Avalanche puts it on the highest rate. When a debt ends, its minimum joins the extra.</p>
        </div>
        <ResultPanel
          label={interestGap > 0 ? 'Avalanche costs less interest' : 'Interest comparison'}
          value={snowball.paidOff && avalanche.paidOff ? formatMoney(Math.abs(interestGap)) : '—'}
          rows={[
            { label: 'Snowball time', value: formatMonths(snowball.months, snowball.paidOff) },
            { label: 'Snowball interest', value: snowball.paidOff ? formatMoney(snowball.interest) : '—' },
            { label: 'Avalanche time', value: formatMonths(avalanche.months, avalanche.paidOff) },
            { label: 'Avalanche interest', value: avalanche.paidOff ? formatMoney(avalanche.interest) : '—' },
          ]}
          warn={!snowball.paidOff || !avalanche.paidOff ? 'At these payments, at least one plan does not clear the balances within 50 years.' : undefined}
          note="Monthly compounding, rounded to the cent. A servicer’s daily interest will not match to the dollar."
        />
      </div>
    </section>
  )
}
