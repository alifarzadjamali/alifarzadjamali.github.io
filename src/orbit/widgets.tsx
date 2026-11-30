import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MarkParts, OrbitMark } from './OrbitLogo'
import { areas, journey, team, type Area } from './content'
import { href } from './routes'

const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** True while the element is on screen. */
export function useInView<T extends Element>(ref: RefObject<T | null>, margin = '0px') {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return inView
}

/** 0 → 1 as the element scrolls through its pinned span (tall wrapper with a sticky child). */
export function usePinnedProgress<T extends HTMLElement>(ref: RefObject<T | null>) {
  const [p, setP] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const span = rect.height - innerHeight
      setP(span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : rect.top < innerHeight / 2 ? 1 : 0)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', schedule); removeEventListener('resize', schedule) }
  }, [ref])
  return p
}

/** Adds .is-in to every .orb-reveal element as it enters the screen. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.orb-reveal:not(.is-in)'))
    const io = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target) } }), { rootMargin: '0px 0px -8% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function CountUp({ to, pad = 2 }: { to: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref)
  const [n, setN] = useState(to)
  const done = useRef(false)
  useEffect(() => {
    if (!inView || done.current || reducedMotion()) return
    done.current = true
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => { const t = Math.min(1, (now - start) / 1200); setN(Math.round(to * (1 - Math.pow(1 - t, 3)))); if (t < 1) raf = requestAnimationFrame(tick) }
    setN(0); raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref}>{String(n).padStart(pad, '0')}</span>
}

/* ---------- Lost in the middle: one answer document, seven positions ---------- */
const SLOTS = 7
// schematic U-curve after Liu et al. (2024): best at the start, worst in the middle, partly recovers at the end
const accuracy = (i: number) => { const u = (i - 3) / 3; return 0.42 + u * u * (u < 0 ? 0.5 : 0.38) }
const verdict = (i: number) => (i <= 1 ? 'High' : i >= 5 ? 'Recovers' : 'Drops')

export function PositionDemo({ compact = false }: { compact?: boolean }) {
  const [pos, setPos] = useState(0)
  const [touched, setTouched] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const dragging = useRef(false)

  useEffect(() => {
    if (!inView || touched || reducedMotion()) return
    const order = [0, 3, 6, 3]
    let k = 0
    const timer = setInterval(() => { k = (k + 1) % order.length; setPos(order[k]!) }, 2400)
    return () => clearInterval(timer)
  }, [inView, touched])

  const slotAt = (clientX: number) => {
    const rect = trackRef.current!.getBoundingClientRect()
    return Math.min(SLOTS - 1, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * SLOTS)))
  }
  const X = (i: number) => 50 + i * 100 // centre of each document tile below
  const Y = (a: number) => 200 - a * 140
  const curve = Array.from({ length: 61 }, (_, k) => { const i = (k / 60) * (SLOTS - 1); return `${k ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(accuracy(i)).toFixed(1)}` }).join(' ')
  const state = verdict(pos)
  const step = state === 'High' ? 0 : state === 'Drops' ? 1 : 2

  return (
    <div className={`orb-demo orb-position${compact ? ' is-compact' : ''}`} ref={ref}>
      <div className="orb-demo-copy">
        <p className={`orb-demo-line${step >= 0 ? ' is-on' : ''}`}>Same evidence.</p>
        <p className={`orb-demo-line is-teal${step >= 1 ? ' is-on' : ''}`}>Different position.</p>
        <p className={`orb-demo-line is-gold${step >= 2 ? ' is-on' : ''}`}>Different performance.</p>
        <p className="orb-demo-help">Drag the gold document, or pick a position. Only where the answer sits changes.</p>
      </div>
      <div className="orb-demo-stage">
        <svg className="orb-curve" viewBox="0 0 700 220" aria-hidden="true">
          <line x1="0" y1="200" x2="700" y2="200" className="orb-axis" />
          <line x1="0" y1="14" x2="0" y2="200" className="orb-axis" />
          <text x="8" y="16" className="orb-axis-label">ACCURACY</text>
          <path d={curve} className="orb-curve-path" />
          <g className="orb-curve-mark" style={{ transform: `translate(${X(pos)}px, ${Y(accuracy(pos)).toFixed(1)}px)` }}>
            <line x1="0" x2="0" y1="0" y2={200 - Y(accuracy(pos))} className="orb-curve-drop" />
            <circle r="9" className="orb-curve-marker" />
            <text y="-18" textAnchor="middle" className="orb-curve-tag">{state.toUpperCase()}</text>
          </g>
        </svg>
        <div
          className="orb-docs" ref={trackRef}
          onPointerDown={event => { dragging.current = true; setTouched(true); event.currentTarget.setPointerCapture(event.pointerId); setPos(slotAt(event.clientX)) }}
          onPointerMove={event => { if (dragging.current) setPos(slotAt(event.clientX)) }}
          onPointerUp={() => { dragging.current = false }} onPointerCancel={() => { dragging.current = false }}
        >
          {Array.from({ length: SLOTS }, (_, i) => <div key={i} className="orb-doc-slot" style={{ '--i': i } as CSSProperties}><i /><i /><i /></div>)}
          <div className="orb-doc-answer" style={{ '--i': pos } as CSSProperties} aria-hidden="true"><i /><i /><i /><span>ANSWER</span></div>
        </div>
        <div className="orb-doc-buttons" role="group" aria-label="Position of the answer document">
          {Array.from({ length: SLOTS }, (_, i) => <button key={i} type="button" aria-pressed={pos === i} onClick={() => { setTouched(true); setPos(i) }} aria-label={`Answer in position ${i + 1} of ${SLOTS}`}>{i + 1}</button>)}
        </div>
        <p className="orb-demo-note" role="status">Position {pos + 1} of {SLOTS}: accuracy {state.toLowerCase()}. Schematic, not measured values. After Liu et al. (2024), TACL.</p>
      </div>
    </div>
  )
}

/* ---------- Four research areas on one orbit; the gold satellite flies to the chosen one ---------- */
const AREA_ANGLES = [200, 290, 340, 110]
export function AreasOrbit({ linkToResearch = true }: { linkToResearch?: boolean }) {
  const [sel, setSel] = useState(0)
  const [touched, setTouched] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const dotRef = useRef<SVGCircleElement>(null)
  const angle = useRef(AREA_ANGLES[0]!)
  const inView = useInView(ref)
  const CX = 300, CY = 210, A = 250, B = 105
  const at = (deg: number) => ({ x: CX + A * Math.cos((deg * Math.PI) / 180), y: CY + B * Math.sin((deg * Math.PI) / 180) })

  useEffect(() => {
    if (!inView || touched || reducedMotion()) return
    const timer = setInterval(() => setSel(s => (s + 1) % areas.length), 5200)
    return () => clearInterval(timer)
  }, [inView, touched])

  useEffect(() => {
    const target = AREA_ANGLES[sel]!
    const from = angle.current
    let delta = (target - from) % 360; if (delta < 0) delta += 360 // always travel forwards
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = reducedMotion() ? 1 : Math.min(1, (now - start) / 1100)
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      angle.current = from + delta * e
      const q = at(angle.current)
      dotRef.current?.setAttribute('cx', q.x.toFixed(1)); dotRef.current?.setAttribute('cy', q.y.toFixed(1))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [sel])

  const area = areas[sel]!
  const first = at(AREA_ANGLES[0]!)
  return (
    <div className="orb-areas" ref={ref}>
      <div className="orb-areas-art">
        <svg viewBox="0 0 600 420" role="group" aria-label="Research areas">
          <path className="orb-areas-orbit is-back" d={`M${CX - A} ${CY} A${A} ${B} 0 0 1 ${CX + A} ${CY}`} />
          <g transform={`translate(${CX - 96} ${CY - 96}) scale(1.6)`} className="orb-areas-mark"><MarkParts spin="slow" /></g>
          <path className="orb-areas-orbit" d={`M${CX + A} ${CY} A${A} ${B} 0 0 1 ${CX - A} ${CY}`} />
          <circle ref={dotRef} className="orb-areas-dot" cx={first.x} cy={first.y} r="9" />
          {areas.map((item, i) => {
            const q = at(AREA_ANGLES[i]!)
            return (
              <g key={item.id} className={`orb-areas-node${i === sel ? ' is-on' : ''}`} transform={`translate(${q.x} ${q.y})`} tabIndex={0} role="button" aria-pressed={i === sel} aria-label={item.title}
                onClick={() => { setTouched(true); setSel(i) }} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setTouched(true); setSel(i) } }}>
                <circle r="26" /><text textAnchor="middle" dy="5">{item.number}</text>
                <text className="orb-areas-label" textAnchor="middle" y={q.y < CY ? -40 : 50}>{item.short}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="orb-areas-detail" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={area.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <p className="orb-kicker"><span>{area.number}</span>RESEARCH AREA</p>
            <h3>{area.title}</h3>
            <p className="orb-areas-q">{area.question}</p>
            <p className="orb-body">{area.body}</p>
            <ul className="orb-chips">{area.examples.map(x => <li key={x}>{x}</li>)}</ul>
            {linkToResearch && <a className="orb-link" href={href('research', `#${area.id}`)}>More on this area <span aria-hidden="true">→</span></a>}
          </motion.div>
        </AnimatePresence>
        <div className="orb-areas-steps" aria-hidden="true">{areas.map((_, i) => <i key={i} className={i === sel ? 'is-on' : ''} />)}</div>
      </div>
    </div>
  )
}

/* ---------- Agents discussing evidence: disagreement can expose bias, agreement can amplify it ---------- */
export function AgentsSim() {
  const [mode, setMode] = useState<'expose' | 'amplify'>('expose')
  return (
    <div className={`orb-agents is-${mode}`}>
      <svg viewBox="0 0 520 400" aria-hidden="true">
        <g className="orb-agents-evidence">
          {[0, 1, 2, 3, 4, 5].map(i => <g key={i} className="orb-evi" style={{ '--i': i } as CSSProperties}><rect x="-14" y="-18" width="28" height="36" rx="4" /><line x1="-8" x2="8" y1="-8" y2="-8" /><line x1="-8" x2="5" y1="0" y2="0" /><text y="30" textAnchor="middle">t{i + 1}</text></g>)}
        </g>
        <ellipse className="orb-agents-orbit" cx="260" cy="200" rx="200" ry="78" />
        <g transform="translate(206 146) scale(0.9)"><MarkParts spin="slow" /></g>
        <g className="orb-agents-ring">
          {[0, 1, 2].map(i => {
            const a = (i * 120 * Math.PI) / 180
            const x = 260 + 200 * Math.cos(a), y = 200 + 78 * Math.sin(a)
            return <g key={i} className="orb-agent" style={{ '--i': i } as CSSProperties} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}><circle r="24" /><text textAnchor="middle" dy="5">A{i + 1}</text></g>
          })}
          <path className="orb-agents-talk" d="M460 200 L160 267.5 L160 132.5 Z" />
        </g>
      </svg>
      <div className="orb-agents-controls" role="group" aria-label="What happens when agents discuss">
        <button type="button" aria-pressed={mode === 'expose'} onClick={() => setMode('expose')}>Disagreement exposes bias</button>
        <button type="button" aria-pressed={mode === 'amplify'} onClick={() => setMode('amplify')}>Agreement amplifies it</button>
      </div>
      <p className="orb-demo-note">{mode === 'expose' ? 'One agent flags the stale evidence (t1) and the group revises. Illustration only.' : 'All three agents echo the same early evidence and grow more confident together. Illustration only.'}</p>
    </div>
  )
}

/* ---------- Stress test: change one detail that should not matter, and watch the judgement ---------- */
const PERTURBATIONS = ['Name', 'Accent', 'Date format', 'Evidence order'] as const
export function StressDemo() {
  const [which, setWhich] = useState<(typeof PERTURBATIONS)[number]>('Name')
  const [flip, setFlip] = useState(false)
  useEffect(() => { const t = setInterval(() => setFlip(f => !f), 1600); return () => clearInterval(t) }, [])
  const drift = { Name: 18, Accent: 26, 'Date format': 9, 'Evidence order': 22 }[which]
  return (
    <div className="orb-stress">
      <div className="orb-stress-pick" role="group" aria-label="Detail to change">
        {PERTURBATIONS.map(p => <button key={p} type="button" aria-pressed={p === which} onClick={() => setWhich(p)}>{p}</button>)}
      </div>
      <div className="orb-stress-gauges">
        {[['Consistent model', 0], ['Inconsistent model', drift]].map(([label, d]) => (
          <figure key={label as string} className="orb-gauge">
            <svg viewBox="0 0 200 120" aria-hidden="true">
              <path d="M20 100 A80 80 0 0 1 180 100" className="orb-gauge-track" />
              <g className="orb-gauge-needle" style={{ transform: `rotate(${(flip ? 1 : -0.2) * (d as number)}deg)` }}><line x1="100" y1="100" x2="100" y2="34" /><circle cx="100" cy="100" r="6" /></g>
            </svg>
            <figcaption><b>{label}</b><span>{(d as number) === 0 ? 'Judgement holds when the ' + which.toLowerCase() + ' changes' : 'Judgement moves with the ' + which.toLowerCase()}</span></figcaption>
          </figure>
        ))}
      </div>
      <p className="orb-demo-note">Illustration of a counterfactual stress test, not real model output.</p>
    </div>
  )
}

/* ---------- Mark with labelled satellites circling it (page-hero art) ---------- */
export function SatelliteMark({ labels, className = '' }: { labels: string[]; className?: string }) {
  return (
    <div className={`orb-satmark ${className}`} aria-hidden="true">
      <div className="orb-satmark-orbit">
        {labels.map((label, i) => <span key={label} className="orb-satmark-sat" style={{ '--i': i, '--n': labels.length } as CSSProperties}><b>{label}</b></span>)}
      </div>
      <OrbitMark className="orb-satmark-mark" spin="slow" />
    </div>
  )
}

/* ---------- Team on an orbit; it slowly turns, hovering stops it ---------- */
export function TeamOrbit() {
  const ref = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLElement | null)[]>([])
  const paused = useRef(false)
  const inView = useInView(ref)
  const members = [...team, null]
  useEffect(() => {
    if (!inView) return
    let raf = 0, last = performance.now(), t = 0
    const still = reducedMotion()
    const tick = (now: number) => {
      if (!paused.current && !still) t += (now - last) / 1000 * 0.09
      last = now
      const el = ref.current!
      const w = el.clientWidth, h = el.clientHeight
      const a = w * 0.44, b = h * 0.3
      items.current.forEach((item, i) => {
        if (!item) return
        const ang = t + (i / members.length) * Math.PI * 2 + Math.PI / 2
        const depth = (Math.sin(ang) + 1) / 2
        item.style.transform = `translate(${w / 2 + a * Math.cos(ang)}px, ${h * 0.52 + b * Math.sin(ang)}px) translate(-50%, -50%) scale(${0.72 + depth * 0.38})`
        item.style.zIndex = String(Math.round(depth * 10) + 2)
        item.style.opacity = String(0.55 + depth * 0.45)
      })
      if (!still) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, members.length])
  return (
    <div className="orb-team-orbit" ref={ref} onPointerEnter={() => { paused.current = true }} onPointerLeave={() => { paused.current = false }}>
      <svg className="orb-team-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="50" cy="52" rx="44" ry="30" /></svg>
      <OrbitMark className="orb-team-mark" spin="slow" />
      {members.map((m, i) => m
        ? <a key={m.name} ref={el => { items.current[i] = el }} className="orb-team-node" href={`#member-${m.initials.toLowerCase()}`} onFocus={() => { paused.current = true }} onBlur={() => { paused.current = false }}>
            <span className="orb-avatar">{m.initials}</span><span className="orb-team-name">{m.name}</span>
          </a>
        : <a key="you" ref={el => { items.current[i] = el }} className="orb-team-node is-you" href={href('contact')}>
            <span className="orb-avatar">+</span><span className="orb-team-name">Could be you</span>
          </a>)}
    </div>
  )
}

/* ---------- The journey: a rising path; the satellite follows your scroll and lights each milestone ---------- */
const JOURNEY_PATH = 'M40 470 C 360 500, 470 240, 620 200 S 860 110, 960 90'
const JOURNEY_T = [0.12, 0.38, 0.62, 0.86]
export function Journey() {
  const wrap = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const p = usePinnedProgress(wrap)
  const [pts, setPts] = useState<{ x: number; y: number }[]>([])
  const [dot, setDot] = useState({ x: 40, y: 470 })
  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    const len = path.getTotalLength()
    setPts(JOURNEY_T.map(t => { const q = path.getPointAtLength(len * t); return { x: q.x, y: q.y } }))
  }, [])
  const travel = Math.min(1, Math.max(0, (p - 0.05) / 0.85))
  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    const q = path.getPointAtLength(path.getTotalLength() * travel)
    setDot({ x: q.x, y: q.y })
  }, [travel])
  return (
    <div className="orb-journey" ref={wrap}>
      <div className="orb-journey-stage">
        <div className="orb-container">
          <p className="orb-kicker"><span>02</span>THE JOURNEY</p>
          <h2 className="orb-h2">From explaining AI to <em>trusting its reasoning.</em></h2>
        </div>
        <div className="orb-journey-art">
          <svg viewBox="0 0 1000 540" preserveAspectRatio="xMidYMid meet">
            <path ref={pathRef} d={JOURNEY_PATH} className="orb-journey-path" />
            <path d={JOURNEY_PATH} className="orb-journey-path is-lit" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: 1 - travel }} />
            {pts.map((q, i) => <g key={i} className={`orb-journey-node${travel >= JOURNEY_T[i]! ? ' is-on' : ''}`} transform={`translate(${q.x} ${q.y})`}><circle r="15" /><text textAnchor="middle" dy="4">0{i + 1}</text></g>)}
            <circle cx={dot.x} cy={dot.y} r="10" className="orb-journey-dot" />
          </svg>
          {pts.map((q, i) => (
            <div key={i} className={`orb-journey-card${travel >= JOURNEY_T[i]! ? ' is-on' : ''}`} style={{ left: `${(q.x / 1000) * 100}%`, top: `${(q.y / 540) * 100}%`, '--side': i % 2 ? 1 : -1 } as CSSProperties}>
              <p className="orb-mono">{journey[i]!.step}</p><h3>{journey[i]!.title}</h3><p>{journey[i]!.text}</p>
            </div>
          ))}
          <p className={`orb-journey-q${travel > 0.97 ? ' is-on' : ''}`}><span className="orb-mono">The next question</span>Can we trust how AI reasons with evidence?</p>
        </div>
      </div>
      {/* small screens: plain list */}
      <ol className="orb-journey-list">{journey.map((j, i) => <li key={j.step}><span className="orb-mono">0{i + 1} · {j.step}</span><b>{j.title}</b><p>{j.text}</p></li>)}<li className="is-q"><b>Can we trust how AI reasons with evidence?</b></li></ol>
    </div>
  )
}

/** A thin orbit line between sections; the satellite crosses it as you scroll past. */
export function OrbitDivider() {
  return <div className="orb-divider" aria-hidden="true"><i /></div>
}

export function Section({ id, className = '', children, label }: { id?: string; className?: string; children: ReactNode; label?: string }) {
  return <section id={id} className={`orb-section ${className}`} aria-label={label}>{children}</section>
}

export type { Area }
