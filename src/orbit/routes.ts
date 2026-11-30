/** ORBIT preview pages. Lives under /orbit/ for now; if the lab gets its own domain, change BASE and nothing else. */
export const BASE = '/orbit/'

export const pages = [
  { key: 'home', slug: '', label: 'Home', number: '00', title: 'ORBIT — Observation of Reasoning Bias in Intelligent Technologies', description: 'ORBIT is a research lab at the University of Salford studying how AI systems reason with evidence, and how to measure and reduce reasoning bias.' },
  { key: 'about', slug: 'about', label: 'About', number: '01', title: 'About — ORBIT Lab', description: 'Why ORBIT exists: responsible AI should check how a decision is made, not only whether the answer looks good.' },
  { key: 'research', slug: 'research', label: 'Research', number: '02', title: 'Research — ORBIT Lab', description: 'Four linked research areas: AI reasoning and bias, auditing and stress testing, discussion between AI agents, and real-world use.' },
  { key: 'projects', slug: 'projects', label: 'Projects', number: '03', title: 'Projects & outputs — ORBIT Lab', description: 'Funded projects, research outputs and the next grant application from the ORBIT lab.' },
  { key: 'team', slug: 'team', label: 'Team', number: '04', title: 'Team — ORBIT Lab', description: 'The people behind ORBIT at the University of Salford.' },
  { key: 'contact', slug: 'contact', label: 'Contact', number: '05', title: 'Contact — ORBIT Lab', description: 'Study with ORBIT, test your AI with us, or collaborate.' },
] as const

export type PageKey = (typeof pages)[number]['key']
export const href = (key: PageKey, hash = '') => BASE + (pages.find(p => p.key === key)!.slug ? `${pages.find(p => p.key === key)!.slug}/` : '') + hash

export function orbitPageFor(path: string): PageKey | undefined {
  const clean = path.replace(/\/?$/, '/')
  if (!clean.startsWith(BASE)) return undefined
  const slug = clean.slice(BASE.length).replace(/\/$/, '')
  return pages.find(p => p.slug === slug)?.key
}

/**
 * Runs in <head> before first paint (inlined by the prerender, called from main.tsx in dev).
 * - marks the document as ORBIT so the page-transition CSS applies
 * - skips the logo intro if it already played this session
 * - on a cross-page view transition, centres the circular reveal on the point that was clicked
 */
export const headScript = `(function(){var d=document.documentElement;d.classList.add('orb-doc');try{if(sessionStorage.getItem('orb-seen'))d.classList.add('orb-seen');sessionStorage.setItem('orb-seen','1')}catch(e){}
addEventListener('pagereveal',function(e){if(!e.viewTransition)return;try{var v=JSON.parse(sessionStorage.getItem('orb-vt')||'null');sessionStorage.removeItem('orb-vt');if(v){d.style.setProperty('--vt-x',(v.x*100).toFixed(2)+'%');d.style.setProperty('--vt-y',(v.y*100).toFixed(2)+'%');if(v.outside)d.classList.add('orb-from-outside')}}catch(e){}d.classList.add('orb-arriving');e.viewTransition.finished.finally(function(){d.classList.remove('orb-arriving','orb-from-outside')})})})()`

let installed = false
/** Remembers where an ORBIT link was clicked, so the next page can open from that point. */
export function installClickOrigin() {
  if (installed || typeof document === 'undefined') return
  installed = true
  document.addEventListener('click', event => {
    const link = event.target instanceof Element ? event.target.closest('a') : null
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
    const url = new URL(link.href, location.href)
    if (url.origin !== location.origin || !url.pathname.startsWith(BASE) || url.pathname === location.pathname) return
    const x = event.clientX || window.innerWidth / 2
    const y = event.clientY || window.innerHeight / 2
    try { sessionStorage.setItem('orb-vt', JSON.stringify({ x: x / window.innerWidth, y: y / window.innerHeight })) } catch { /* no storage: reveal from centre */ }
  }, true)
}
