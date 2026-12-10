'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  LETTER_POINTS, compoundGrowth, countText, courseGpa, examScoreNeeded, formatApa, formatMla,
  formatMoney, parseAmount, projectedGrade, type CitationInput,
} from '@/lib/formulas'
import { Field, ResultPanel, SelectField, TextField } from './Fields'

export function CompoundInterest() {
  const [principal, setPrincipal] = useState('500')
  const [monthly, setMonthly] = useState('100')
  const [rate, setRate] = useState('4')
  const [years, setYears] = useState('5')
  const rows = compoundGrowth(parseAmount(principal), parseAmount(monthly), parseAmount(rate), parseAmount(years))
  const last = rows[rows.length - 1]
  return (
    <section className="calculator-shell" aria-label="Compound interest calculator">
      <div className="calculator">
        <div className="calculator-fields">
          <Field id="grow-start" label="Starting balance ($)" value={principal} onChange={setPrincipal} />
          <Field id="grow-monthly" label="Added at the end of each month ($)" value={monthly} onChange={setMonthly} />
          <Field id="grow-rate" label="Annual rate (%)" value={rate} onChange={setRate} />
          <Field id="grow-years" label="Years (up to 50)" value={years} onChange={setYears} step="1" />
        </div>
        <ResultPanel
          label="Ending balance"
          value={last ? formatMoney(last.balance) : '—'}
          rows={last ? [
            { label: 'You contributed', value: formatMoney(last.contributed) },
            { label: 'Growth on top', value: formatMoney(last.growth) },
          ] : []}
          note="Compounded monthly. Taxes, fees, and inflation are not removed. A rate is an assumption, not a promise."
        />
      </div>
      {rows.length > 0 && (
        <div className="budget-table-wrap">
          <table className="budget-table">
            <thead><tr><th>Year</th><th>Balance</th><th>Contributed</th><th>Growth</th></tr></thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td>{formatMoney(row.balance)}</td>
                  <td>{formatMoney(row.contributed)}</td>
                  <td>{formatMoney(row.growth)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export function EmergencyFund() {
  const [essentials, setEssentials] = useState('1600')
  const [months, setMonths] = useState('3')
  const [saved, setSaved] = useState('400')
  const [monthly, setMonthly] = useState('150')
  const target = parseAmount(essentials) * Math.min(24, parseAmount(months))
  const gap = Math.max(0, target - parseAmount(saved))
  const rate = parseAmount(monthly)
  const monthsLeft = rate > 0 ? Math.ceil(gap / rate) : gap === 0 ? 0 : Infinity
  return (
    <section className="calculator" aria-label="Emergency fund calculator">
      <div className="calculator-fields">
        <Field id="ef-essentials" label="Essential costs for one month ($)" value={essentials} onChange={setEssentials} />
        <Field id="ef-months" label="Months to cover" value={months} onChange={setMonths} step="1" />
        <Field id="ef-saved" label="Already saved ($)" value={saved} onChange={setSaved} />
        <Field id="ef-monthly" label="Amount you can add each month ($)" value={monthly} onChange={setMonthly} />
        <div className="row-actions">
          {['3', '6', '12'].map(choice => (
            <button key={choice} type="button" className={`btn btn-ghost btn-sm ${months === choice ? 'is-selected' : ''}`} onClick={() => setMonths(choice)}>{choice} months</button>
          ))}
        </div>
      </div>
      <ResultPanel
        label="Target"
        value={formatMoney(target)}
        rows={[
          { label: 'Still to save', value: formatMoney(gap) },
          { label: 'Months at your pace', value: Number.isFinite(monthsLeft) ? String(monthsLeft) : 'Add a monthly amount' },
        ]}
        note="Essentials are the bills you would still pay if income stopped: housing, food, transit, insurance, and minimum debt payments. This target earns no interest in the estimate."
      />
    </section>
  )
}

type Course = { id: string; name: string; credits: string; grade: string }
const starterCourses: Course[] = [
  { id: '1', name: 'Intro biology', credits: '4', grade: 'B+' },
  { id: '2', name: 'Writing', credits: '3', grade: 'A-' },
  { id: '3', name: 'Statistics', credits: '3', grade: 'B' },
]

export function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>(starterCourses)
  const [priorGpa, setPriorGpa] = useState('3.2')
  const [priorCredits, setPriorCredits] = useState('24')
  const result = courseGpa(
    courses.map(course => ({ credits: parseAmount(course.credits), points: LETTER_POINTS[course.grade] ?? 0 })),
    Math.min(4, parseAmount(priorGpa)),
    parseAmount(priorCredits),
  )
  const update = (id: string, patch: Partial<Course>) => setCourses(current => current.map(course => course.id === id ? { ...course, ...patch } : course))
  return (
    <section className="calculator-shell" aria-label="GPA calculator">
      <div className="stack-list">
        {courses.map(course => (
          <div className="stack-row" key={course.id}>
            <label className="grow"><span className="sr-only">Course</span><input value={course.name} maxLength={40} onChange={event => update(course.id, { name: event.target.value })} /></label>
            <label><span className="sr-only">Credits</span><input inputMode="decimal" value={course.credits} onChange={event => update(course.id, { credits: event.target.value })} /></label>
            <label>
              <span className="sr-only">Grade</span>
              <select value={course.grade} onChange={event => update(course.id, { grade: event.target.value })}>
                {Object.keys(LETTER_POINTS).map(grade => <option key={grade} value={grade}>{grade}</option>)}
              </select>
            </label>
            <button type="button" className="text-button" onClick={() => setCourses(current => current.filter(item => item.id !== course.id))} aria-label={`Remove ${course.name || 'course'}`}>Remove</button>
          </div>
        ))}
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCourses(current => [...current, { id: crypto.randomUUID(), name: '', credits: '3', grade: 'A' }])}>Add a course</button>
      </div>
      <div className="calculator">
        <div className="calculator-fields">
          <Field id="prior-gpa" label="GPA before this term (0 if none)" value={priorGpa} onChange={setPriorGpa} step="0.01" />
          <Field id="prior-credits" label="Credits already earned" value={priorCredits} onChange={setPriorCredits} step="1" />
          <p className="field-help">A and A+ are both 4.0. A- is 3.7, B+ is 3.3, B is 3.0, and the scale continues down to F at 0. Your school may publish a different table.</p>
        </div>
        <ResultPanel
          label="This term"
          value={result.credits > 0 ? result.termGpa.toFixed(2) : '—'}
          rows={[
            { label: 'Term credits', value: String(result.credits) },
            { label: 'Cumulative GPA', value: result.totalCredits > 0 ? result.cumulativeGpa.toFixed(2) : '—' },
            { label: 'Cumulative credits', value: String(result.totalCredits) },
          ]}
          note="Pass/fail courses that do not carry grade points should be left off. This is not a weighted or honors scale."
        />
      </div>
    </section>
  )
}

export function FinalGradeCalculator() {
  const [current, setCurrent] = useState('86')
  const [weight, setWeight] = useState('25')
  const [desired, setDesired] = useState('90')
  const [guess, setGuess] = useState('80')
  const needed = examScoreNeeded(parseAmount(current), parseAmount(weight), parseAmount(desired))
  const projected = projectedGrade(parseAmount(current), parseAmount(weight), parseAmount(guess))
  let headline = '—'
  let warn: string | undefined
  if (needed === null) warn = 'Enter a final weight between 1 and 100.'
  else if (needed > 100) {
    headline = `${needed.toFixed(1)}%`
    warn = 'That target needs more than 100% on the final. Lower the goal or raise the current grade you enter.'
  } else if (needed < 0) headline = 'Already secured'
  else headline = `${needed.toFixed(1)}%`
  return (
    <section className="calculator" aria-label="Final exam grade calculator">
      <div className="calculator-fields">
        <Field id="final-current" label="Current grade (%)" value={current} onChange={setCurrent} />
        <Field id="final-weight" label="Final exam weight (%)" value={weight} onChange={setWeight} step="1" />
        <Field id="final-desired" label="Grade you want in the course (%)" value={desired} onChange={setDesired} />
        <Field id="final-guess" label="If you score this on the final (%)" value={guess} onChange={setGuess} />
      </div>
      <ResultPanel
        label="Score the final needs"
        value={headline}
        rows={[
          { label: 'Course grade at your guess', value: projected === null ? '—' : `${projected.toFixed(1)}%` },
        ]}
        warn={warn}
        note="Current grade should already be the weighted average of everything except the final. Drop-lowest rules need to be applied before you type that number."
      />
    </section>
  )
}

const emptyCitation: CitationInput = {
  kind: 'website', last: 'Lee', first: 'Jordan', title: 'How to budget on a student income',
  container: 'BudgetLoom', year: '2026', date: '12 Oct. 2026', url: 'https://budgetloom.xyz/blog/how-to-build-a-budget-when-broke',
  volume: '', issue: '', pages: '',
}

export function CitationHelper() {
  const [input, setInput] = useState<CitationInput>(emptyCitation)
  const [copied, setCopied] = useState('')
  const apa = formatApa(input)
  const mla = formatMla(input)
  const set = (patch: Partial<CitationInput>) => setInput(current => ({ ...current, ...patch }))
  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      window.setTimeout(() => setCopied(''), 2000)
    } catch { setCopied('') }
  }
  return (
    <section className="calculator-shell" aria-label="Citation helper">
      <div className="calculator">
        <div className="calculator-fields">
          <SelectField id="cite-kind" label="Source type" value={input.kind} onChange={value => set({ kind: value as CitationInput['kind'] })} options={[
            { value: 'website', label: 'Website' },
            { value: 'book', label: 'Book' },
            { value: 'article', label: 'Journal article' },
          ]} />
          <TextField id="cite-last" label="Author last name" value={input.last} onChange={value => set({ last: value })} />
          <TextField id="cite-first" label="Author first name" value={input.first} onChange={value => set({ first: value })} />
          <TextField id="cite-title" label="Title" value={input.title} onChange={value => set({ title: value })} />
          <TextField id="cite-container" label={input.kind === 'book' ? 'Publisher' : input.kind === 'article' ? 'Journal name' : 'Site name'} value={input.container} onChange={value => set({ container: value })} />
          <TextField id="cite-year" label="Year" value={input.year} onChange={value => set({ year: value })} />
          <TextField id="cite-date" label="Full date for MLA, if you have it" value={input.date} onChange={value => set({ date: value })} placeholder="12 Oct. 2026" />
          {input.kind === 'article' && (
            <>
              <TextField id="cite-volume" label="Volume" value={input.volume} onChange={value => set({ volume: value })} />
              <TextField id="cite-issue" label="Issue" value={input.issue} onChange={value => set({ issue: value })} />
              <TextField id="cite-pages" label="Pages" value={input.pages} onChange={value => set({ pages: value })} placeholder="12-18" />
            </>
          )}
          <TextField id="cite-url" label="URL or DOI" value={input.url} onChange={value => set({ url: value })} />
        </div>
        <div className="citation-output">
          <h2>APA 7</h2>
          <p>{apa}</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => copy('apa', apa)}>{copied === 'apa' ? 'Copied' : 'Copy APA'}</button>
          <h2>MLA 9</h2>
          <p>{mla}</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => copy('mla', mla)}>{copied === 'mla' ? 'Copied' : 'Copy MLA'}</button>
          <p className="field-help">A draft for the simple cases. Group authors, translators, and missing-date rules still need the style guide your class assigned.</p>
        </div>
      </div>
    </section>
  )
}

function pad(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}

type TimerMode = 'focus' | 'short' | 'long'

export function PomodoroTimer() {
  const [focusMin, setFocusMin] = useState('25')
  const [shortMin, setShortMin] = useState('5')
  const [longMin, setLongMin] = useState('15')
  const [mode, setMode] = useState<TimerMode>('focus')
  const [remaining, setRemaining] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const [rounds, setRounds] = useState(0)
  const [sound, setSound] = useState(true)
  const endsAt = useRef<number | null>(null)
  const modeRef = useRef<TimerMode>('focus')
  const roundsRef = useRef(0)
  const lengths = useRef({ focus: 25, short: 5, long: 15 })
  lengths.current = {
    focus: Math.min(180, Math.max(1, Math.round(parseAmount(focusMin)) || 25)),
    short: Math.min(60, Math.max(1, Math.round(parseAmount(shortMin)) || 5)),
    long: Math.min(60, Math.max(1, Math.round(parseAmount(longMin)) || 15)),
  }

  const secondsFor = (next: TimerMode) => lengths.current[next] * 60

  const start = () => {
    endsAt.current = Date.now() + remaining * 1000
    setRunning(true)
  }
  const pause = () => {
    if (endsAt.current) setRemaining(Math.max(0, Math.round((endsAt.current - Date.now()) / 1000)))
    endsAt.current = null
    setRunning(false)
  }
  const reset = () => {
    endsAt.current = null
    setRunning(false)
    modeRef.current = 'focus'
    roundsRef.current = 0
    setMode('focus')
    setRounds(0)
    setRemaining(secondsFor('focus'))
  }

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      if (!endsAt.current) return
      const left = Math.max(0, Math.round((endsAt.current - Date.now()) / 1000))
      if (left > 0) {
        setRemaining(left)
        return
      }
      if (sound) {
        try {
          const context = new AudioContext()
          const oscillator = context.createOscillator()
          const gain = context.createGain()
          oscillator.frequency.value = 740
          oscillator.connect(gain)
          gain.connect(context.destination)
          gain.gain.setValueAtTime(0.04, context.currentTime)
          gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.35)
          oscillator.start()
          oscillator.stop(context.currentTime + 0.35)
        } catch { /* autoplay or audio unavailable */ }
      }
      const finished = modeRef.current
      let next: TimerMode = 'focus'
      if (finished === 'focus') {
        const done = roundsRef.current + 1
        roundsRef.current = done
        setRounds(done)
        next = done % 4 === 0 ? 'long' : 'short'
      }
      modeRef.current = next
      setMode(next)
      const nextSeconds = secondsFor(next)
      endsAt.current = Date.now() + nextSeconds * 1000
      setRemaining(nextSeconds)
    }, 250)
    return () => window.clearInterval(id)
  }, [running, sound])

  const applyLengths = () => {
    if (running) return
    setRemaining(secondsFor(modeRef.current))
  }

  const label = mode === 'focus' ? 'Focus' : mode === 'short' ? 'Short break' : 'Long break'
  return (
    <section className="calculator" aria-label="Pomodoro study timer">
      <div className="calculator-fields">
        <Field id="pomo-focus" label="Focus minutes" value={focusMin} onChange={setFocusMin} step="1" />
        <Field id="pomo-short" label="Short break minutes" value={shortMin} onChange={setShortMin} step="1" />
        <Field id="pomo-long" label="Long break minutes" value={longMin} onChange={setLongMin} step="1" />
        <label className="check-row">
          <input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} />
          <span>Play a short tone when a block ends</span>
        </label>
        <button type="button" className="btn btn-ghost btn-sm" onClick={applyLengths} disabled={running}>Use these lengths</button>
      </div>
      <div className="calculator-results">
        <p className="eyebrow">{label}</p>
        <p className="timer-display" aria-live="polite">{pad(remaining)}</p>
        <p className="calculator-note">Focus blocks finished: {rounds}. A longer break follows every fourth one.</p>
        <div className="row-actions">
          {running
            ? <button type="button" className="btn btn-primary" onClick={pause}>Pause</button>
            : <button type="button" className="btn btn-primary" onClick={start}>Start</button>}
          <button type="button" className="btn btn-ghost" onClick={reset}>Reset</button>
        </div>
      </div>
    </section>
  )
}

export function WordCounter() {
  const [text, setText] = useState('')
  const counts = useMemo(() => countText(text), [text])
  return (
    <section className="calculator" aria-label="Word and character counter">
      <label htmlFor="draft" className="calculator-fields">
        <span>Draft</span>
        <textarea id="draft" rows={12} value={text} onChange={event => setText(event.target.value)} placeholder="Paste an essay, a caption, or a scholarship answer." />
      </label>
      <ResultPanel
        label="Words"
        value={String(counts.words)}
        rows={[
          { label: 'Characters', value: String(counts.characters) },
          { label: 'Characters without spaces', value: String(counts.charactersNoSpaces) },
          { label: 'Sentences', value: String(counts.sentences) },
          { label: 'Paragraphs', value: String(counts.paragraphs) },
          { label: 'Reading time', value: counts.words ? `${counts.readingMinutes} min` : '0' },
          { label: 'Speaking time', value: counts.words ? `${counts.speakingMinutes} min` : '0' },
        ]}
        note="Reading time uses 200 words a minute. Speaking time uses 130. The text is not sent anywhere."
      />
    </section>
  )
}
