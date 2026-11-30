import type { MouseEvent } from 'react'
import { OrbitMark } from './orbit/OrbitLogo'
import { BASE } from './orbit/routes'

/**
 * Header link to the ORBIT lab pages. Keeps the lab's own colours (navy/teal/gold), the one exception to the
 * portfolio palette. Remembers where it was clicked so the lab site opens as a circle growing from the icon.
 */
export function OrbitLaunch() {
  const remember = (event: MouseEvent<HTMLAnchorElement>) => {
    const box = event.currentTarget.querySelector('.orbit-launch-mark')?.getBoundingClientRect()
    if (!box) return
    const x = (box.left + box.width / 2) / innerWidth, y = (box.top + box.height / 2) / innerHeight
    try { sessionStorage.setItem('orb-vt', JSON.stringify({ x, y, outside: true })) } catch { /* reveal from centre */ }
  }
  return (
    <a className="orbit-launch" href={BASE} onClick={remember} aria-label="ORBIT Lab, our research lab at the University of Salford" title="ORBIT Lab">
      <span className="orbit-launch-mark"><OrbitMark spin="slow" /></span>
      <span className="orbit-launch-label" aria-hidden="true">ORBIT Lab</span>
    </a>
  )
}
