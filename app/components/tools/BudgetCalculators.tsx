'use client'

import { useEffect, useMemo, useState } from 'react'
import { formatMoney, parseAmount, subscriptionMonthly } from '@/lib/formulas'
import { Field, ResultPanel } from './Fields'

export function FiftyThirtyTwenty() {
  const [income, setIncome] = useState('2800')
  const [needs, setNeeds] = useState('1500')
  const [wants, setWants] = useState('700')
  const [savings, setSavings] = useState('400')
  const takeHome = parseAmount(income)
  const actual = { needs: parseAmount(needs), wants: parseAmount(wants), savings: parseAmount(savings) }
  const target = { needs: takeHome * 0.5, wants: takeHome * 0.3, savings: takeHome * 0.2 }
  const spent = actual.needs + actual.wants + actual.savings
  return (
    <section className="calculator" aria-label="50/30/20 budget planner">
      <div className="calculator-fields">
        <Field id="income" label="Monthly take-home pay ($)" value={income} onChange={setIncome} />
        <Field id="needs" label="What you spend on needs ($)" value={needs} onChange={setNeeds} />
        <Field id="wants" label="What you spend on wants ($)" value={wants} onChange={setWants} />
        <Field id="savings" label="Savings and extra debt payments ($)" value={savings} onChange={setSavings} />
      </div>
      <ResultPanel
        label="Take-home pay"
        value={formatMoney(takeHome)}
        rows={[
          { label: 'Needs, about 50%', value: formatMoney(target.needs) },
          { label: 'Wants, about 30%', value: formatMoney(target.wants) },
          { label: 'Savings and debt, about 20%', value: formatMoney(target.savings) },
          { label: 'Your needs vs the guideline', value: formatMoney(actual.needs - target.needs) },
          { label: 'Your wants vs the guideline', value: formatMoney(actual.wants - target.wants) },
          { label: 'Left unassigned', value: formatMoney(takeHome - spent) },
        ]}
        note="A positive gap means you are above that slice. High rent can make the needs line honest and still over 50%."
      />
    </section>
  )
}

export function RentAffordability() {
  const [income, setIncome] = useState('2400')
  const [percent, setPercent] = useState('30')
  const [utilities, setUtilities] = useState('80')
  const monthly = parseAmount(income)
  const share = Math.min(100, parseAmount(percent))
  const rent = monthly * share / 100
  const housing = rent + parseAmount(utilities)
  return (
    <section className="calculator" aria-label="Rent affordability calculator">
      <div className="calculator-fields">
        <Field id="rent-income" label="Monthly income ($)" value={income} onChange={setIncome} />
        <Field id="rent-percent" label="Percent to spend on rent" value={percent} onChange={setPercent} step="1" suffix="%" />
        <Field id="rent-utilities" label="Utilities you would pay ($)" value={utilities} onChange={setUtilities} />
      </div>
      <ResultPanel
        label="Rent at your percentage"
        value={formatMoney(rent)}
        rows={[
          { label: 'At 25% of income', value: formatMoney(monthly * 0.25) },
          { label: 'At 30% of income', value: formatMoney(monthly * 0.3) },
          { label: 'Rent plus utilities', value: formatMoney(housing) },
          { label: 'Left after housing', value: formatMoney(monthly - housing) },
        ]}
        note="Thirty percent is a guideline for the rent line, not a lease rule. Enter the share you personally pay."
      />
    </section>
  )
}

type Sub = { id: string; name: string; cost: string; every: 'week' | 'month' | 'year' }
const sampleSubs: Sub[] = [
  { id: 'music', name: 'Music streaming', cost: '5.99', every: 'month' },
  { id: 'cloud', name: 'Cloud storage', cost: '0.99', every: 'month' },
  { id: 'video', name: 'Video streaming', cost: '7.99', every: 'month' },
]
const SUB_KEY = 'budgetloom-subscriptions-v1'

export function SubscriptionTracker() {
  const [items, setItems] = useState<Sub[]>(sampleSubs)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SUB_KEY)
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length <= 40) {
          const valid = parsed.filter((item): item is Sub =>
            Boolean(item) && typeof item.id === 'string' && typeof item.name === 'string'
            && typeof item.cost === 'string' && (item.every === 'week' || item.every === 'month' || item.every === 'year'))
          if (valid.length) setItems(valid)
        }
      }
    } catch { /* storage unavailable */ }
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    try { window.localStorage.setItem(SUB_KEY, JSON.stringify(items)) } catch { /* ignore */ }
  }, [items, ready])

  const rows = useMemo(() => items.map(item => ({
    ...item,
    monthly: subscriptionMonthly(parseAmount(item.cost), item.every),
  })), [items])
  const monthly = rows.reduce((sum, row) => sum + row.monthly, 0)

  const update = (id: string, patch: Partial<Sub>) => {
    setItems(current => current.map(item => item.id === id ? { ...item, ...patch } : item))
  }

  return (
    <section className="calculator-shell" aria-label="Subscription cost tracker">
      <div className="stack-list">
        {rows.map(item => (
          <div className="stack-row" key={item.id}>
            <label className="grow">
              <span className="sr-only">Name</span>
              <input value={item.name} maxLength={40} onChange={event => update(item.id, { name: event.target.value })} />
            </label>
            <label>
              <span className="sr-only">Cost</span>
              <input inputMode="decimal" value={item.cost} onChange={event => update(item.id, { cost: event.target.value })} />
            </label>
            <label>
              <span className="sr-only">Billing cadence</span>
              <select value={item.every} onChange={event => update(item.id, { every: event.target.value as Sub['every'] })}>
                <option value="week">per week</option>
                <option value="month">per month</option>
                <option value="year">per year</option>
              </select>
            </label>
            <button type="button" className="text-button" onClick={() => setItems(current => current.filter(row => row.id !== item.id))} aria-label={`Remove ${item.name || 'subscription'}`}>Remove</button>
          </div>
        ))}
        <div className="row-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setItems(current => [...current, { id: crypto.randomUUID(), name: '', cost: '', every: 'month' }])}>Add a subscription</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setItems(sampleSubs); try { window.localStorage.removeItem(SUB_KEY) } catch { /* ignore */ } }}>Reset examples</button>
        </div>
      </div>
      <ResultPanel
        label="Yearly cost"
        value={formatMoney(monthly * 12)}
        rows={[
          { label: 'Monthly equivalent', value: formatMoney(monthly) },
          { label: 'Subscriptions', value: String(items.length) },
          ...rows.filter(row => row.name).slice(0, 6).map(row => ({ label: row.name, value: `${formatMoney(row.monthly)} / month` })),
        ]}
        note="Saved in this browser only. Weekly prices are converted with 52 weeks, then divided into 12 months."
      />
    </section>
  )
}
