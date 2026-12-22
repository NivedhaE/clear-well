import { useEffect, useMemo, useRef } from 'react'
import { Container, btn } from './ui'

function seeded(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Builds a macro skin texture as SVG markup. `clear` is the treated version. */
function buildSkin(clear: boolean): string {
  const id = clear ? 'c' : 'b'
  const r = seeded(7)
  const p = seeded(99)
  let o = `<defs><filter id="blur-${id}"><feGaussianBlur stdDeviation="14"/></filter>
  <radialGradient id="grad-${id}" cx="40%" cy="35%" r="80%">
  <stop offset="0" stop-color="${clear ? '#F8DCCB' : '#EBBFA6'}"/>
  <stop offset="1" stop-color="${clear ? '#EDBFA8' : '#D9A48B'}"/></radialGradient></defs>
  <rect width="1600" height="900" fill="url(#grad-${id})"/>`

  if (!clear) {
    o += `<g filter="url(#blur-${id})">`
    for (let i = 0; i < 26; i++) o += `<circle cx="${r() * 1600}" cy="${r() * 900}" r="${18 + r() * 46}" fill="#8A4A32" opacity="${0.18 + r() * 0.22}"/>`
    for (let i = 0; i < 16; i++) o += `<circle cx="${r() * 1600}" cy="${r() * 900}" r="${24 + r() * 40}" fill="#C4443D" opacity="${0.15 + r() * 0.15}"/>`
    o += '</g>'
  }
  for (let i = 0; i < 1100; i++) {
    o += `<circle cx="${p() * 1600}" cy="${p() * 900}" r="${1 + p() * (clear ? 1.6 : 3.2)}" fill="#6B3A2A" opacity="${clear ? 0.07 : 0.12 + p() * 0.1}"/>`
  }
  if (!clear) {
    for (let i = 0; i < 22; i++) {
      const x = r() * 1600, y = r() * 900
      o += `<circle cx="${x}" cy="${y}" r="${5 + r() * 7}" fill="#C4443D" opacity=".55"/><circle cx="${x}" cy="${y}" r="2.5" fill="#F7D9C9" opacity=".8"/>`
    }
  }
  return o
}

const links = [
  ['Treatments', '#treatments'],
  ['Your plan', '#plan'],
  ['Doctors', '#doctors'],
  ['Branches', '#book'],
]

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const base = useMemo(() => buildSkin(false), [])
  const clear = useMemo(() => buildSkin(true), [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let active = false
    let raf = 0

    const set = (x: number, y: number) => {
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
    }
    const move = (e: PointerEvent) => {
      active = true
      const b = el.getBoundingClientRect()
      set(e.clientX - b.left, e.clientY - b.top)
    }
    const leave = () => { active = false }
    const tick = (t: number) => {
      if (!active && !still) {
        const b = el.getBoundingClientRect()
        const k = (t - start) / 1800
        set(b.width * (0.58 + 0.2 * Math.sin(k)), b.height * (0.45 + 0.18 * Math.sin(k * 1.7 + 1)))
      }
      raf = requestAnimationFrame(tick)
    }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div
      id="hero"
      ref={ref}
      className="hero-lens relative h-svh min-h-[640px] touch-pan-y overflow-hidden bg-[#E3B49A] text-[#2A1A22] md:cursor-none"
    >
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1600 900" aria-hidden="true" dangerouslySetInnerHTML={{ __html: base }} />
      <svg className="lens-clip absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1600 900" aria-hidden="true" dangerouslySetInnerHTML={{ __html: clear }} />
      <div className="lens-ring">
        <em className="absolute -bottom-[38px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-coral px-3 py-1 text-[.8rem] font-semibold not-italic text-white">
          After treatment
        </em>
      </div>

      <nav className="absolute inset-x-0 top-0 z-10 pt-[env(safe-area-inset-top,0px)] md:cursor-auto">
        <Container className="flex h-[76px] items-center justify-between">
          <a href="#hero" className="font-display text-[1.8rem] no-underline">Clearwell</a>
          <ul className="m-0 hidden list-none gap-[30px] p-0 md:flex">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} className="font-medium no-underline hover:underline">{label}</a></li>
            ))}
          </ul>
          <a href="#book" className="rounded-full bg-plum px-5 py-3 text-[.95rem] font-semibold text-cream no-underline">Book consultation</a>
        </Container>
      </nav>

      <div className="absolute right-6 top-24 z-10 hidden rounded-full bg-white/55 px-3.5 py-1.5 text-[.9rem] font-semibold sm:block">
        Move the lens over your skin
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[11%] z-10">
        <Container>
          <h1 className="max-w-[11ch] font-display text-[clamp(3rem,9.2vw,8.4rem)] leading-[.92] tracking-[-0.02em]">
            See skin the way a dermatologist does.
          </h1>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
            <p className="m-0 max-w-[40ch] text-[1.08rem] font-medium">
              Skin, hair, laser and body care, planned by doctors who start with a close look at what's really going on.
            </p>
            <a href="#book" className={`${btn} pointer-events-auto`}>Book a consultation</a>
          </div>
        </Container>
      </div>
    </div>
  )
}
