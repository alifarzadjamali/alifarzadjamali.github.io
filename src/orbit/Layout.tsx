import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { OrbitMark, OrbitWordmark } from './OrbitLogo'
import { pages, href, installClickOrigin, type PageKey } from './routes'
import { lab } from './content'

function Header({ current }: { current: PageKey }) {
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => { frame = 0; const max = document.documentElement.scrollHeight - innerHeight; setProgress(max > 0 ? scrollY / max : 0) }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', schedule); removeEventListener('resize', schedule) }
  }, [])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="orb-header">
      <div className="orb-container orb-header-inner">
        <a className="orb-brand" href={href('home')} aria-label="ORBIT, home">
          <OrbitWordmark className="orb-brand-logo" />
        </a>
        <button className="orb-menu" type="button" aria-expanded={open} aria-controls="orb-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span /><span /></button>
        <nav id="orb-nav" className={`orb-nav${open ? ' is-open' : ''}`} aria-label="ORBIT">
          {pages.filter(p => p.key !== 'home').map(p => (
            <a key={p.key} href={href(p.key)} aria-current={p.key === current ? 'page' : undefined}>
              <span className="orb-nav-num">{p.number}</span>{p.label}
              {/* the active page's satellite: shares a view-transition name, so it glides to the next page's link */}
              {p.key === current && <span className="orb-nav-sat" aria-hidden="true" />}
            </a>
          ))}
        </nav>
        <a className="orb-uos" href="https://www.salford.ac.uk/" target="_blank" rel="noopener noreferrer" aria-label="University of Salford (opens in a new tab)">
          <img src="/orbit/uos-white.png" alt="" width="622" height="295" />
        </a>
      </div>
      <div className="orb-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  )
}

function Footer() {
  return (
    <footer className="orb-footer">
      <div className="orb-container">
        <div className="orb-footer-top">
          <div className="orb-footer-brand">
            <OrbitWordmark className="orb-footer-logo" />
            <p className="orb-mono">{lab.longName}</p>
          </div>
          <nav className="orb-footer-nav" aria-label="Footer">
            {pages.map(p => <a key={p.key} href={href(p.key)}><span>{p.number}</span>{p.label}</a>)}
          </nav>
          <a className="orb-footer-uos" href="https://www.salford.ac.uk/" target="_blank" rel="noopener noreferrer" aria-label="University of Salford (opens in a new tab)">
            <img src="/orbit/uos-white.png" alt="" width="622" height="295" />
          </a>
        </div>
        <div className="orb-footer-bottom orb-mono">
          <span>© {new Date().getFullYear()} ORBIT · {lab.university}, {lab.city}</span>
          <span className="orb-draft">Draft preview</span>
          <a className="orb-home-link" href="/">Site by Farzad Jamali</a>
          <a href="#orb-main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

/**
 * First visit only: the mark assembles (ring, arc, satellite), RBIT slides out of the ring, the tagline types,
 * then the logo flies into the header. Timing is CSS, so it clears without JavaScript; JS only measures the header
 * logo so the flight lands exactly, and lets a click or key skip it.
 */
function Intro() {
  const ref = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (document.documentElement.classList.contains('orb-seen') || matchMedia('(prefers-reduced-motion: reduce)').matches) { setGone(true); return }
    const target = document.querySelector('.orb-brand-logo')?.getBoundingClientRect()
    const logo = el.querySelector('.orb-intro-logo')?.getBoundingClientRect()
    if (target && logo) {
      el.style.setProperty('--fly-x', `${target.left + target.width / 2 - (logo.left + logo.width / 2)}px`)
      el.style.setProperty('--fly-y', `${target.top + target.height / 2 - (logo.top + logo.height / 2)}px`)
      el.style.setProperty('--fly-s', `${target.width / logo.width}`)
    }
    const skip = () => el.classList.add('is-skipped')
    addEventListener('keydown', skip, { once: true }); addEventListener('pointerdown', skip, { once: true })
    return () => { removeEventListener('keydown', skip); removeEventListener('pointerdown', skip) }
  }, [])
  if (gone) return null
  return (
    <div className="orb-intro" ref={ref} aria-hidden="true" onAnimationEnd={event => { if (event.target === event.currentTarget) setGone(true) }}>
      <div className="orb-intro-logo"><OrbitWordmark spin="fast" /></div>
      <p className="orb-intro-tag">{lab.longName.split('').map((ch, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{ch}</span>)}</p>
    </div>
  )
}

export function Layout({ current, children }: { current: PageKey; children: ReactNode }) {
  useEffect(() => {
    installClickOrigin()
    // SMIL logo spins ignore CSS, so stop them by hand for reduced motion
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('svg').forEach(svg => svg.pauseAnimations())
  }, [])
  return (
    <div className={`orb orb-page-${current}`}>
      {current === 'home' && <Intro />}
      <a className="orb-skip" href="#orb-main">Skip to content</a>
      <Header current={current} />
      <div className="orb-ripple" aria-hidden="true"><i /></div>
      <main id="orb-main" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  )
}

/** Kicker + big title used at the top of every inner page. */
export function PageHero({ number, kicker, title, lead, children, className = '' }: { number: string; kicker: string; title: ReactNode; lead?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={`orb-page-hero ${className}`}>
      <div className="orb-container orb-page-hero-grid">
        <div className="orb-page-hero-copy">
          <p className="orb-kicker"><span>{number}</span>{kicker}</p>
          <h1 className="orb-page-title">{title}</h1>
          {lead && <p className="orb-lead">{lead}</p>}
        </div>
        {children && <div className="orb-page-hero-art">{children}</div>}
      </div>
    </section>
  )
}

export function Kicker({ number, children }: { number?: string; children: ReactNode }) {
  return <p className="orb-kicker">{number && <span>{number}</span>}{children}</p>
}

export { OrbitMark }
