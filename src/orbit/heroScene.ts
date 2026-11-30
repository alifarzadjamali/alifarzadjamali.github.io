/**
 * Home hero: the ORBIT ring with evidence particles circling it on tilted orbits.
 * When pinned, scrolling zooms the camera into the ring until its hole fills the screen, and the next section
 * (seen through the hole) takes over: a portal between sections.
 */
const TEAL = '#17A58C', TEAL2 = '#2EC4B0', GOLD = '#F0B429', WHITE = '#F4F7FA'
const ARC_FROM = Math.atan2(11.9 - 60, 50.7 - 60), ARC_TO = Math.atan2(28.5 - 60, 97.5 - 60)

type Orbit = { a: number; b: number; tilt: number }
type Particle = { orbit: number; t: number; speed: number; size: number; gold: boolean }

const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export function createHeroScene(opts: { canvas: HTMLCanvasElement; stage: HTMLElement; wrapper: HTMLElement | null; labels: HTMLElement[]; portal: HTMLElement | null; copy: HTMLElement | null }) {
  const { canvas, stage, wrapper, labels, portal, copy } = opts
  const ctx = canvas.getContext('2d')!
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0, h = 0, dpr = 1, raf = 0, visible = true, last = performance.now(), spin = 0
  let mx = 0, my = 0, tmx = 0, tmy = 0

  const orbits: Orbit[] = [{ a: 1.85, b: 0.4, tilt: -0.32 }, { a: 1.75, b: 0.75, tilt: 0.18 }, { a: 1.32, b: 0.95, tilt: 0.9 }, { a: 3.2, b: 1.05, tilt: -0.12 }]
  const particles: Particle[] = Array.from({ length: 110 }, (_, i) => ({ orbit: i % 4, t: Math.random() * Math.PI * 2, speed: (0.08 + Math.random() * 0.12) * (i % 2 ? 1 : 0.7), size: 0.8 + Math.random() * 1.8, gold: Math.random() < 0.07 }))
  const stars = Array.from({ length: 160 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), tw: Math.random() * 6 }))

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2)
    w = stage.clientWidth; h = stage.clientHeight
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
    canvas.style.width = `${w}px`; canvas.style.height = `${h}px`
  }

  const progress = () => {
    if (!wrapper) return 0
    const rect = wrapper.getBoundingClientRect()
    const span = rect.height - innerHeight
    return span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0
  }

  const frame = (now: number) => {
    raf = 0
    const dt = Math.min(0.05, (now - last) / 1000); last = now
    const p = progress()
    const z = smooth(0.1, 0.92, p)
    mx = lerp(mx, tmx, 0.05); my = lerp(my, tmy, 0.05)

    // where the ring sits before the zoom
    const wide = w > 900
    const R0 = wide ? Math.min(w * 0.13, h * 0.22) : Math.min(w * 0.3, h * 0.2)
    const c0x = wide ? w * 0.75 : w * 0.66, c0y = wide ? h * 0.52 : h * 0.25
    // zoom: the hole (offset up-right in the logo) grows until it covers the screen, ending centred
    const holeR0 = (28 / 42) * R0, offX = (6 / 42) * R0, offY = (-5 / 42) * R0
    const sEnd = (Math.hypot(w, h) / 2 / holeR0) * 1.08
    const s = Math.pow(sEnd, z * z)
    const e = smooth(0, 0.7, z)
    const cx = lerp(c0x, w / 2 - offX * s, e) + mx * 14 * (1 - z), cy = lerp(c0y, h / 2 - offY * s, e) + my * 10 * (1 - z)
    const R = R0 * s
    const hx = cx + offX * s, hy = cy + offY * s, hr = holeR0 * s

    spin += dt * (0.62 + z * 7)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)

    // stars; during the zoom they streak away from the hole (warp)
    for (const st of stars) {
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(now / 1400 + st.tw))
      let x = st.x * w - mx * 18 * st.z, y = st.y * h - my * 12 * st.z
      const dx = x - hx, dy = y - hy
      const push = 1 + z * z * 2.2 * st.z
      x = hx + dx * push; y = hy + dy * push
      ctx.globalAlpha = (0.15 + st.z * 0.45) * tw * (1 - z * 0.6)
      ctx.strokeStyle = ctx.fillStyle = st.z > 0.85 ? TEAL2 : WHITE
      if (z > 0.02) { ctx.lineWidth = 0.6 + st.z; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dx * z * 0.25 * st.z, y - dy * z * 0.25 * st.z); ctx.stroke() }
      else { ctx.beginPath(); ctx.arc(x, y, 0.5 + st.z, 0, 7); ctx.fill() }
    }

    const pt = (o: Orbit, t: number) => {
      const tilt = o.tilt + mx * 0.08
      const x = Math.cos(t) * o.a * R, y = Math.sin(t) * o.b * R
      return { x: cx + x * Math.cos(tilt) - y * Math.sin(tilt), y: cy + x * Math.sin(tilt) + y * Math.cos(tilt), depth: Math.sin(t) }
    }
    const drawOrbit = (o: Orbit, front: boolean) => {
      ctx.beginPath()
      for (let k = 0; k <= 64; k++) {
        const t = front ? (k / 64) * Math.PI : Math.PI + (k / 64) * Math.PI
        const q = pt(o, t); if (k) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y)
      }
      ctx.globalAlpha = (front ? 0.32 : 0.16) * (1 - z)
      ctx.strokeStyle = TEAL; ctx.lineWidth = 1; ctx.stroke()
    }
    const drawParticles = (front: boolean) => {
      for (const pa of particles) {
        const q = pt(orbits[pa.orbit]!, pa.t)
        if ((q.depth > 0) !== front) continue
        const size = pa.size * (0.7 + 0.5 * (q.depth + 1)) * Math.min(3, Math.sqrt(s))
        ctx.globalAlpha = (0.35 + 0.5 * (q.depth + 1) / 2) * (1 - z * 0.8)
        ctx.fillStyle = pa.gold ? GOLD : pa.orbit === 1 ? TEAL2 : WHITE
        ctx.beginPath(); ctx.arc(q.x, q.y, size, 0, 7); ctx.fill()
      }
    }
    if (!reduced) for (const pa of particles) pa.t += pa.speed * dt * (1 + z * 4)

    for (const o of orbits) drawOrbit(o, false)
    drawParticles(false)

    // the ring (logo O): outer circle minus the offset hole
    ctx.globalAlpha = 1
    ctx.fillStyle = WHITE
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.moveTo(hx + hr, hy); ctx.arc(hx, hy, hr, 0, Math.PI * 2, true); ctx.fill('evenodd')
    // soft teal glow inside the hole
    const g = ctx.createRadialGradient(hx, hy, hr * 0.2, hx, hy, hr)
    g.addColorStop(0, 'rgba(23,165,140,0.0)'); g.addColorStop(1, `rgba(23,165,140,${0.22 * (1 - z)})`)
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.fill()

    // teal arc + gold satellite, turning like the animated logo
    const ar = (49 / 42) * R
    ctx.strokeStyle = TEAL; ctx.lineWidth = Math.max(2, (3 / 42) * R); ctx.lineCap = 'round'
    ctx.globalAlpha = 1 - z * 0.5
    ctx.beginPath(); ctx.arc(cx, cy, ar, ARC_FROM + spin, ARC_TO + spin); ctx.stroke()
    const dx = cx + Math.cos(ARC_TO + spin) * ar, dy = cy + Math.sin(ARC_TO + spin) * ar
    ctx.fillStyle = GOLD; ctx.shadowColor = GOLD; ctx.shadowBlur = 18
    ctx.beginPath(); ctx.arc(dx, dy, (5 / 42) * R, 0, 7); ctx.fill(); ctx.shadowBlur = 0

    for (const o of orbits) drawOrbit(o, true)
    drawParticles(true)
    ctx.globalAlpha = 1

    // research-area labels ride the outer orbit
    labels.forEach((el, i) => {
      const t = spin * 0.12 + (i * Math.PI) / 2 + 0.6
      const q = pt(orbits[1]!, t)
      const depth = (q.depth + 1) / 2
      el.style.transform = `translate(${q.x}px, ${q.y}px) translate(-50%, -50%) scale(${0.8 + depth * 0.25})`
      el.style.opacity = String((0.35 + depth * 0.65) * (1 - smooth(0, 0.25, z)))
      el.style.zIndex = q.depth > 0 ? '3' : '1'
      el.style.pointerEvents = z > 0.1 ? 'none' : ''
    })

    if (portal) {
      portal.style.clipPath = `circle(${Math.max(0, hr - 2)}px at ${hx}px ${hy}px)`
      portal.style.opacity = String(smooth(0.18, 0.5, z))
      portal.style.visibility = z > 0.01 ? 'visible' : 'hidden'
    }
    if (copy) {
      copy.style.opacity = String(1 - smooth(0.02, 0.3, z))
      copy.style.transform = `translateY(${-z * 60}px) scale(${1 - z * 0.06})`
      copy.style.pointerEvents = z > 0.15 ? 'none' : ''
    }
    stage.style.setProperty('--z', z.toFixed(3))

    if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(frame)
  }
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }

  const onPointer = (event: PointerEvent) => { if (event.pointerType === 'touch') return; tmx = event.clientX / innerWidth - 0.5; tmy = event.clientY / innerHeight - 0.5 }
  const io = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; if (visible) kick() })
  io.observe(stage)
  const ro = new ResizeObserver(() => { resize(); kick() })
  ro.observe(stage)
  resize()
  addEventListener('pointermove', onPointer, { passive: true })
  addEventListener('scroll', kick, { passive: true })
  document.addEventListener('visibilitychange', kick)
  kick()

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
    removeEventListener('pointermove', onPointer); removeEventListener('scroll', kick); document.removeEventListener('visibilitychange', kick)
  }
}
