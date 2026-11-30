import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Layout, PageHero, Kicker } from './Layout'
import { OrbitMark, OrbitWordmark } from './OrbitLogo'
import { AgentsSim, AreasOrbit, CountUp, Journey, OrbitDivider, PositionDemo, SatelliteMark, StressDemo, TeamOrbit, useReveal, useInView } from './widgets'
import { areas, funded, join, lab, next, outputs, problem, reading, statement, team } from './content'
import { href, type PageKey } from './routes'

/* ---------- shared bits ---------- */

/** Words light up one by one as the statement scrolls through the screen (CSS scroll-driven; static elsewhere). */
function Statement({ compact = false }: { compact?: boolean }) {
  const words = statement.lead.split(' ')
  return (
    <section className={`orb-statement${compact ? ' is-compact' : ''}`} aria-label="Why ORBIT">
      <OrbitMark className="orb-statement-mark" spin="slow" />
      <div className="orb-container">
        <Kicker>WHY ORBIT</Kicker>
        <p className="orb-statement-lead">{words.map((word, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{word} </span>)}</p>
        <p className="orb-statement-punch">{statement.punch}</p>
      </div>
    </section>
  )
}

function SalfordBand() {
  return (
    <section className="orb-salford" aria-label="University of Salford">
      <div className="orb-container orb-salford-grid">
        <img src="/orbit/uos-colour.png" alt="University of Salford, Manchester" width="800" height="381" className="orb-salford-logo" />
        <div className="orb-salford-copy orb-reveal">
          <Kicker>OUR HOME</Kicker>
          <h2>A research lab at the <em>University of Salford.</em></h2>
          <p>ORBIT brings the University’s work on fair, explainable and trustworthy AI into one programme that others can see and test, with partners in industry, the public sector and research.</p>
          <a className="orb-link is-dark" href="https://www.salford.ac.uk/" target="_blank" rel="noopener noreferrer">salford.ac.uk <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}

function JoinCta() {
  return (
    <section className="orb-cta">
      <div className="orb-cta-rings" aria-hidden="true"><i /><i /><i /></div>
      <div className="orb-container orb-cta-inner orb-reveal">
        <OrbitMark className="orb-cta-mark" spin="fast" />
        <h2>Join the <em>orbit.</em></h2>
        <p>Study with us, bring a system to test, or work with us on the next question.</p>
        <div className="orb-actions"><a className="orb-btn is-gold" href={href('contact')}>Get in touch</a><a className="orb-btn" href={href('research')}>See the research</a></div>
      </div>
    </section>
  )
}

function Page({ current, children }: { current: PageKey; children: ReactNode }) {
  useReveal()
  return <Layout current={current}>{children}</Layout>
}

/* ---------- HOME ---------- */

function ProblemCard() {
  return (
    <div className="orb-problem-card">
      <Kicker number="01">THE PROBLEM</Kicker>
      <h2 className="orb-problem-term">{problem.term}</h2>
      <p className="orb-problem-def">{problem.definition}</p>
      <p className="orb-problem-note">{problem.note}</p>
    </div>
  )
}

function useHeroPinned() {
  const [pinned, setPinned] = useState(false)
  useEffect(() => {
    const room = matchMedia('(min-width: 901px) and (min-height: 600px)'), reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPinned(room.matches && !reduced.matches)
    update(); room.addEventListener('change', update); reduced.addEventListener('change', update)
    return () => { room.removeEventListener('change', update); reduced.removeEventListener('change', update) }
  }, [])
  return pinned
}

function Acronym() {
  // O-bservation of / R-easoning B-ias / in I-ntelligent / T-echnologies: the capitals spell ORBIT
  const W = ({ cap, rest, i }: { cap: string; rest: string; i: number }) => <span className="orb-acr-word" style={{ '--i': i } as CSSProperties}><b>{cap}</b><span className="orb-acr-rest"><span>{rest}</span></span></span>
  const S = ({ t, i }: { t: string; i: number }) => <span className="orb-acr-small" style={{ '--i': i } as CSSProperties}><span><span>{t}</span></span></span>
  return (
    <h1 className="orb-hero-title" aria-label={lab.longName}>
      <span className="orb-acr-line"><W cap="O" rest="bservation" i={0} /> <S t="of" i={0} /></span>
      <span className="orb-acr-line"><W cap="R" rest="easoning" i={1} /> <W cap="B" rest="ias" i={2} /></span>
      <span className="orb-acr-line"><S t="in" i={3} /> <W cap="I" rest="ntelligent" i={3} /></span>
      <span className="orb-acr-line"><W cap="T" rest="echnologies" i={4} /></span>
    </h1>
  )
}

export function HomePage() {
  const pinned = useHeroPinned()
  const wrap = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null)
  const portal = useRef<HTMLDivElement>(null), copy = useRef<HTMLDivElement>(null)
  const labels = useRef<HTMLAnchorElement[]>([])
  useEffect(() => {
    let cleanup: (() => void) | undefined, gone = false
    void import('./heroScene').then(({ createHeroScene }) => {
      if (gone || !canvas.current || !stage.current) return
      cleanup = createHeroScene({ canvas: canvas.current, stage: stage.current, wrapper: pinned ? wrap.current : null, labels: labels.current.filter(Boolean), portal: pinned ? portal.current : null, copy: pinned ? copy.current : null })
    })
    return () => { gone = true; cleanup?.() }
  }, [pinned])

  return (
    <Page current="home">
      <div className={`orb-hero-wrap${pinned ? ' is-pinned' : ''}`} ref={wrap}>
        <div className="orb-hero-stage" ref={stage}>
          <canvas className="orb-hero-canvas" ref={canvas} aria-hidden="true" />
          <div className="orb-hero-labels">
            {areas.map((a, i) => <a key={a.id} ref={el => { if (el) labels.current[i] = el }} className="orb-hero-label" href={href('research', `#${a.id}`)}><span>{a.number}</span>{a.short}</a>)}
          </div>
          <div className="orb-container orb-hero-copy" ref={copy}>
            <p className="orb-eyebrow"><span className="orb-pulse" />THE ORBIT RESEARCH LAB · {lab.university.toUpperCase()}</p>
            <Acronym />
            <p className="orb-hero-q">{lab.question}</p>
            <div className="orb-actions"><a className="orb-btn is-gold" href={href('research')}>Explore our research</a><a className="orb-btn" href={href('team')}>Meet the team</a></div>
            <a className="orb-scroll" href="#problem">{pinned ? 'Scroll into the orbit' : 'Scroll'} <span aria-hidden="true">↓</span></a>
          </div>
          {pinned && <div className="orb-portal" ref={portal}><div className="orb-portal-grid" aria-hidden="true" /><div className="orb-container"><ProblemCard /></div></div>}
        </div>
      </div>
      {!pinned && <section className="orb-section orb-problem-flow"><div className="orb-container"><ProblemCard /></div></section>}

      <section className="orb-section orb-lim" id="problem">
        <div className="orb-container">
          <div className="orb-split orb-reveal">
            <h2 className="orb-h2">Where the evidence sits <em>can change the answer.</em></h2>
            <p className="orb-body">{problem.expectation}</p>
          </div>
          <PositionDemo />
        </div>
      </section>

      <Statement />

      <section className="orb-section">
        <div className="orb-container">
          <div className="orb-split orb-reveal">
            <div><Kicker number="02">FOUR LINKED AREAS</Kicker><h2 className="orb-h2">One programme. <em>Four orbits.</em></h2></div>
            <p className="orb-body">Each area feeds the others: what we learn about reasoning shapes the audits, the audits test the agents, and real use keeps all of it honest.</p>
          </div>
          <AreasOrbit />
        </div>
      </section>

      <OrbitDivider />

      <section className="orb-section">
        <div className="orb-container">
          <div className="orb-split orb-reveal">
            <div><Kicker number="03">MOMENTUM</Kicker><h2 className="orb-h2">The work has <em>already started.</em></h2></div>
            <p className="orb-body">The lab brings together funded projects, students, papers and partners that already exist. We are not starting from zero.</p>
          </div>
          <div className="orb-stats">
            {[[funded.length, 'Funded projects'], [outputs.length, 'Research outputs'], [team.length, 'Researchers'], [1, 'New grant in progress']].map(([n, l], i) => (
              <a key={l} className="orb-stat orb-reveal" style={{ '--d': i } as CSSProperties} href={href(i === 2 ? 'team' : 'projects')}><b><CountUp to={n as number} /></b><span>{l}</span></a>
            ))}
          </div>
          <ol className="orb-mini-timeline orb-reveal">
            {funded.map(f => <li key={f.title} className={f.current ? 'is-current' : ''}><span className="orb-mono">{f.years} · {f.funder}</span>{f.title}</li>)}
          </ol>
          <a className="orb-link" href={href('projects')}>All projects and outputs <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="orb-section orb-next">
        <div className="orb-container orb-next-grid">
          <div className="orb-reveal">
            <Kicker number="04">WHAT’S NEXT</Kicker>
            <p className="orb-tag">{next.label}</p>
            <h2 className="orb-h3">{next.title}</h2>
            <p className="orb-body">{next.question}</p>
            <p className="orb-caveat">{next.caveat}</p>
          </div>
          <AgentsSim />
        </div>
      </section>

      <section className="orb-section orb-team-teaser">
        <div className="orb-container">
          <div className="orb-split orb-reveal">
            <div><Kicker number="05">THE PEOPLE</Kicker><h2 className="orb-h2">The people <em>in the orbit.</em></h2></div>
            <a className="orb-link" href={href('team')}>Meet the team <span aria-hidden="true">→</span></a>
          </div>
          <ul className="orb-avatar-arc">
            {team.map((m, i) => <li key={m.name} className="orb-reveal" style={{ '--i': i, '--n': team.length } as CSSProperties}><a href={href('team', `#member-${m.initials.toLowerCase()}`)}><span className="orb-avatar">{m.initials}</span><span>{m.name}</span></a></li>)}
          </ul>
        </div>
      </section>

      <SalfordBand />
      <JoinCta />
    </Page>
  )
}

/* ---------- ABOUT ---------- */

export function AboutPage() {
  return (
    <Page current="about">
      <PageHero number="01" kicker="ABOUT" title={<>We watch how AI <em>makes up its mind.</em></>} lead={lab.question}>
        <ol className="orb-acr-column">
          {lab.acronym.map(([cap, rest, text], i) => <li key={cap} style={{ '--i': i } as CSSProperties}><b>{cap}</b><span><strong>{cap}{rest}</strong><em>{text}</em></span></li>)}
        </ol>
      </PageHero>

      <section className="orb-section">
        <div className="orb-container orb-idea">
          <div className="orb-reveal">
            <Kicker number="01">THE IDEA</Kicker>
            <h2 className="orb-h2">{problem.term}, <em>defined.</em></h2>
          </div>
          <div className="orb-idea-body orb-reveal">
            <p className="orb-big">{problem.definition}</p>
            <p className="orb-body">{problem.expectation}</p>
            <p className="orb-note"><span className="orb-mono">A note on the term</span>{problem.note}</p>
          </div>
        </div>
      </section>

      <Journey />
      <Statement compact />

      <section className="orb-section">
        <div className="orb-container">
          <div className="orb-split orb-reveal">
            <div><Kicker number="03">HOW WE WORK</Kicker><h2 className="orb-h2">Observe. Measure. <em>Stress-test. Reduce.</em></h2></div>
            <p className="orb-body">Every project follows the same loop, so results from one area can be checked and reused in the others.</p>
          </div>
          <ol className="orb-loop">
            {[
              ['Observe', 'Watch what models do with evidence in realistic tasks, not only on clean benchmarks.'],
              ['Measure', 'Turn what we see into tests that give the same result when someone else runs them.'],
              ['Stress-test', 'Change one detail at a time: order, recency, wording, culture. Look for judgements that move when they should not.'],
              ['Reduce', 'Design and test methods that lower the bias, and report honestly where they do not.'],
            ].map(([t, d], i) => <li key={t} className="orb-reveal" style={{ '--d': i } as CSSProperties}><span className="orb-loop-n">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <SalfordBand />
      <JoinCta />
    </Page>
  )
}

/* ---------- RESEARCH ---------- */

export function ResearchPage() {
  const [active, setActive] = useState(areas[0]!.id)
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    areas.forEach(a => { const el = document.getElementById(a.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  const demos: Record<string, ReactNode> = { reasoning: <PositionDemo compact />, auditing: <StressDemo />, agents: <AgentsSim />, applications: <SatelliteMark labels={[...areas[3]!.examples]} className="is-domains" /> }
  const index = areas.findIndex(a => a.id === active)
  return (
    <Page current="research">
      <PageHero number="02" kicker="RESEARCH" title={<>Four linked <em>research areas.</em></>} lead="From how a single model weighs evidence, to how teams of AI agents reach a decision, to what happens when those decisions meet real people.">
        <SatelliteMark labels={areas.map(a => a.short)} />
      </PageHero>

      <div className="orb-container orb-research">
        <nav className="orb-rail" aria-label="Research areas" style={{ '--k': Math.max(0, index) } as CSSProperties}>
          <span className="orb-rail-dot" aria-hidden="true" />
          {areas.map(a => <a key={a.id} href={`#${a.id}`} aria-current={a.id === active ? 'true' : undefined}><span>{a.number}</span>{a.short}</a>)}
        </nav>
        <div className="orb-research-list">
          {areas.map(a => (
            <article key={a.id} id={a.id} className="orb-area">
              <div className="orb-area-head orb-reveal">
                <span className="orb-area-num" aria-hidden="true">{a.number}</span>
                <div>
                  <h2 className="orb-h3">{a.title}</h2>
                  <p className="orb-areas-q">{a.question}</p>
                  <p className="orb-body">{a.body}</p>
                  <ul className="orb-chips">{a.examples.map(x => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
              <div className="orb-area-demo orb-reveal">{demos[a.id]}</div>
            </article>
          ))}
          <section className="orb-reading orb-reveal" aria-labelledby="reading-title">
            <h2 id="reading-title" className="orb-kicker"><span>→</span>FURTHER READING</h2>
            <ul>{reading.map(r => <li key={r.doi}><p>{r.cite}</p><a href={`https://doi.org/${r.doi}`} target="_blank" rel="noopener noreferrer">doi:{r.doi} ↗</a></li>)}</ul>
          </section>
        </div>
      </div>
      <JoinCta />
    </Page>
  )
}

/* ---------- PROJECTS ---------- */

function FundedTimeline() {
  const ref = useRef<HTMLOListElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => { frame = 0; const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); setP(Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.1)))) }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update(); addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', schedule); removeEventListener('resize', schedule) }
  }, [])
  return (
    <ol className="orb-timeline" ref={ref} style={{ '--p': p } as CSSProperties}>
      <span className="orb-timeline-track" aria-hidden="true"><i /></span>
      {funded.map((f, i) => {
        const on = p >= (i + 0.5) / funded.length - 0.12
        return (
          <li key={f.title} className={`${on ? 'is-on' : ''}${f.current ? ' is-current' : ''}`}>
            <span className="orb-timeline-node" aria-hidden="true" />
            <b className="orb-timeline-year">{f.years}</b>
            <span className="orb-mono">{f.funder}{f.current ? ' · current' : ''}</span>
            <h3>{f.title}</h3>
          </li>
        )
      })}
    </ol>
  )
}

export function ProjectsPage() {
  return (
    <Page current="projects">
      <PageHero number="03" kicker="PROJECTS & OUTPUTS" title={<>The work has <em>already started.</em></>} lead="Three funded projects, four research outputs and a new grant application on the way.">
        <SatelliteMark labels={outputs.map(o => o.hero)} className="is-outputs" />
      </PageHero>

      <section className="orb-section">
        <div className="orb-container">
          <div className="orb-split orb-reveal"><div><Kicker number="01">FUNDED PROJECTS</Kicker><h2 className="orb-h2">Funded <em>projects.</em></h2></div><p className="orb-body">From fairness in emotion recognition across cultures to reasoning bias in a legal AI tool.</p></div>
          <FundedTimeline />
        </div>
      </section>

      <section className="orb-section">
        <div className="orb-container">
          <div className="orb-split orb-reveal"><div><Kicker number="02">RESEARCH OUTPUTS</Kicker><h2 className="orb-h2">Papers and <em>research outputs.</em></h2></div><p className="orb-body">Publication status is being confirmed, so we list these as research outputs for now.</p></div>
          <div className="orb-outputs">
            {outputs.map((o, i) => (
              <article key={o.id} className="orb-output orb-reveal" style={{ '--d': i } as CSSProperties}
                onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5).toFixed(3)}`); e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5).toFixed(3)}`) }}
                onPointerLeave={e => { e.currentTarget.style.setProperty('--mx', '0'); e.currentTarget.style.setProperty('--my', '0') }}>
                <span className="orb-output-n">0{i + 1}</span>
                <h3>{o.hero}</h3>
                <p>{o.title}</p>
                {o.expand && <p className="orb-output-expand">{o.expand}</p>}
                <div className="orb-output-foot"><span className="orb-mono">{o.tag}</span><a href={href('research', `#${o.area}`)} className="orb-mono">{areas.find(a => a.id === o.area)!.short} →</a></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="orb-section orb-next">
        <div className="orb-container orb-next-grid">
          <div className="orb-reveal">
            <Kicker number="03">WHAT’S NEXT</Kicker>
            <p className="orb-tag">{next.label}</p>
            <h2 className="orb-h3">{next.title}</h2>
            <p className="orb-body">{next.question}</p>
            <p className="orb-caveat">{next.caveat}</p>
          </div>
          <AgentsSim />
        </div>
      </section>
      <JoinCta />
    </Page>
  )
}

/* ---------- TEAM ---------- */

export function TeamPage() {
  return (
    <Page current="team">
      <PageHero number="04" kicker="TEAM" title={<>The people <em>in the orbit.</em></>} lead="Researchers at the University of Salford working on explainable, fair and trustworthy AI." />
      <section className="orb-section orb-team-stage"><div className="orb-container"><TeamOrbit /></div></section>
      <section className="orb-section">
        <div className="orb-container">
          <ul className="orb-members">
            {team.map((m, i) => (
              <li key={m.name} id={`member-${m.initials.toLowerCase()}`} className="orb-member orb-reveal" style={{ '--d': i } as CSSProperties}>
                <span className="orb-avatar is-lg">{m.photo ? <img src={m.photo} alt="" /> : m.initials}</span>
                <h2>{m.name}</h2>
                <p className="orb-mono">{m.role ?? 'ORBIT · University of Salford'}</p>
              </li>
            ))}
            <li className="orb-member is-you orb-reveal">
              <span className="orb-avatar is-lg">+</span>
              <h2>PhD students &amp; collaborators</h2>
              <p className="orb-body">We are growing. If this work is close to yours, talk to us.</p>
              <a className="orb-link" href={href('contact')}>Get in touch →</a>
            </li>
          </ul>
        </div>
      </section>
      <SalfordBand />
    </Page>
  )
}

/* ---------- CONTACT ---------- */

function LiveLogo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const video = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => { const v = video.current; if (!v) return; if (inView && !matchMedia('(prefers-reduced-motion: reduce)').matches) void v.play().catch(() => {}); else v.pause() }, [inView])
  return (
    <div className="orb-live" ref={ref} aria-hidden="true">
      {failed ? <OrbitWordmark className="orb-live-fallback" spin="fast" /> : <video ref={video} src="/orbit/orbit-loop.webm" muted loop playsInline preload="metadata" onError={() => setFailed(true)} />}
    </div>
  )
}

export function ContactPage() {
  const [copied, setCopied] = useState('')
  return (
    <Page current="contact">
      <PageHero number="05" kicker="CONTACT" title={<>Join the <em>orbit.</em></>} lead="Three ways in. Pick the one that fits, and tell us what you are working on.">
        <LiveLogo />
      </PageHero>
      <section className="orb-section">
        <div className="orb-container">
          <ul className="orb-paths">
            {join.map((j, i) => (
              <li key={j.id} className="orb-path orb-reveal" style={{ '--d': i } as CSSProperties}>
                <span className="orb-path-orbit" aria-hidden="true"><i /></span>
                <p className="orb-kicker"><span>0{i + 1}</span>{j.kicker.toUpperCase()}</p>
                <h2>{j.title}</h2>
                <p className="orb-body">{j.text}</p>
                {lab.email
                  ? <a className="orb-link" href={`mailto:${lab.email}?subject=${encodeURIComponent(`ORBIT: ${j.title}`)}`}>Email us →</a>
                  : <span className="orb-soon orb-mono">Lab email coming soon</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="orb-section orb-where">
        <div className="orb-container orb-where-grid">
          <div className="orb-radar" aria-hidden="true"><i /><i /><i /><span className="orb-radar-sweep" /><b /></div>
          <div className="orb-reveal">
            <Kicker>WHERE WE ARE</Kicker>
            <h2 className="orb-h2">Salford, <em>Manchester.</em></h2>
            <address className="orb-address">ORBIT Research Lab<br />{lab.university}<br />The Crescent, Salford M5 4WT<br />United Kingdom</address>
            <p className="orb-mono orb-coords">53.49° N · 2.27° W</p>
            <div className="orb-actions">
              <a className="orb-btn" href="https://www.salford.ac.uk/" target="_blank" rel="noopener noreferrer">University website ↗</a>
              {lab.email && <button className="orb-btn" type="button" onClick={async () => { try { await navigator.clipboard.writeText(lab.email); setCopied('Copied') } catch { setCopied('Copy unavailable') } }}>Copy email</button>}
              <span role="status" className="orb-mono">{copied}</span>
            </div>
          </div>
        </div>
      </section>
      <SalfordBand />
    </Page>
  )
}

export function OrbitApp({ page }: { page: PageKey }) {
  switch (page) {
    case 'about': return <AboutPage />
    case 'research': return <ResearchPage />
    case 'projects': return <ProjectsPage />
    case 'team': return <TeamPage />
    case 'contact': return <ContactPage />
    default: return <HomePage />
  }
}
