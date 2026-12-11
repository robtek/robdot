import { useEffect, useRef, useState } from 'react'
import { parts } from './content.jsx'

/* ── P.01 SHELL: HTML + CSS shields, wireframe assembling into code ── */
function ShellVisual() {
  return (
    <div className="viz viz--shell">
      <svg viewBox="0 0 120 140" className="logo logo--html" aria-label="HTML5">
        <path d="M14 8h92l-9 108-37 12-37-12z" fill="#e34f26" />
        <path d="M60 18v100l27-9 7-91z" fill="#ff6533" />
        <path d="M60 28h-26l2 16h24zm0 24H32l3 16h25zM60 75H36l3 25 21 6z" fill="#fff" />
      </svg>
      <svg viewBox="0 0 120 140" className="logo logo--css" aria-label="CSS3">
        <path d="M14 8h92l-9 108-37 12-37-12z" fill="#1572b6" />
        <path d="M60 18v100l27-9 7-91z" fill="#33a9dc" />
        <path d="M60 28H34l2 16h24zm0 24H32l3 16h25zM60 75H36l3 25 21 6z" fill="#fff" />
      </svg>
      <div className="codebox" aria-hidden="true">
        <div className="codebox__bar"><i /><i /><i /> index.html</div>
        <pre>{`<header class="hero">
  <h1>rob</h1>
  <nav>work · record · hire</nav>
</header>`}</pre>
        <pre className="codebox--css">{`.hero {
  display: grid;
  place-items: center;
  animation: rise .8s; }`}</pre>
        <span className="caret" />
      </div>
      <div className="wire" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    </div>
  )
}

/* ── P.02 MOTION: pointer-reactive canvas + React atom ── */
function MotionVisual({ active }) {
  const ref = useRef()
  useEffect(() => {
    if (!active) return
    const canvas = ref.current
    if (!canvas) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    let raf, w = 0, h = 0, t = 0
    const mouse = { x: -999, y: -999 }
    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect()
      w = canvas.width = Math.max(280, r.width)
      h = canvas.height = Math.max(220, r.height)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement)
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
    }
    canvas.parentElement.addEventListener('pointermove', onMove)
    const dots = Array.from({ length: 64 }, (_, i) => ({
      a: (i / 64) * Math.PI * 2, r: 40 + (i % 8) * 16, s: 0.4 + (i % 5) * 0.12,
    }))
    const draw = () => {
      t += reduced ? 0 : 0.016
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(20,22,28,0.12)'
      ctx.beginPath(); ctx.arc(w / 2, h / 2, 70, 0, 7); ctx.stroke()
      dots.forEach((d) => {
        let x = w / 2 + Math.cos(d.a + t * d.s) * d.r * 1.9
        let y = h / 2 + Math.sin(d.a + t * d.s) * d.r * 1.1
        const dx = x - mouse.x, dy = y - mouse.y, dist = Math.hypot(dx, dy)
        if (dist < 120 && dist > 0.01) { x += (dx / dist) * (120 - dist) * 0.35; y += (dy / dist) * (120 - dist) * 0.35 }
        ctx.fillStyle = d.r % 32 < 8 ? '#ff5a1e' : '#14161c'
        ctx.beginPath(); ctx.arc(x, y, d.r % 32 < 8 ? 3.2 : 2, 0, 7); ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.parentElement.removeEventListener('pointermove', onMove) }
  }, [active])

  return (
    <div className="viz viz--motion">
      <canvas ref={ref} className="motion__canvas" />
      <svg viewBox="0 0 100 100" className="atom" aria-label="React">
        <circle cx="50" cy="50" r="5" fill="#61dafb" />
        <g fill="none" stroke="#087ea4" strokeWidth="2.4">
          <ellipse cx="50" cy="50" rx="44" ry="17" />
          <ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(120 50 50)" />
        </g>
      </svg>
      <span className="viz__tag">move your cursor over it</span>
      <div className="chips">
        {['JS', 'REACT', 'AJAX', 'ASTRO ISLANDS'].map((c, i) => <span key={c} className="chip" style={{ animationDelay: `${i * 0.14}s` }}>{c}</span>)}
      </div>
    </div>
  )
}

/* ── P.03 CORE: live server terminal ── */
function CoreVisual() {
  const lines = [
    ['$', 'npm run build', ''],
    ['✓', 'astro build · 0 errors', 'ok'],
    ['→', 'GET /store  →  php-fpm', ''],
    ['→', 'POST /api/checkout  200 · 84ms', 'ok'],
    ['→', 'cache hit · cloudflare edge', 'ok'],
    ['♥', 'uptime 99.98% · 30d', 'ok'],
  ]
  return (
    <div className="viz viz--core">
      <div className="term">
        <div className="term__bar"><i /><i /><i /> rob@prod : ~/server</div>
        {lines.map(([sig, txt, cls], i) => (
          <p key={i} className={`term__line term__line--${cls}`} style={{ animationDelay: `${0.25 + i * 0.45}s` }}>
            <b>{sig}</b> {txt}
          </p>
        ))}
        <p className="term__line" style={{ animationDelay: '3.1s' }}><b>$</b> <span className="caret" /></p>
      </div>
      <div className="pulse-ring" aria-hidden="true"><i /><i /><i /></div>
      <div className="chips">
        {['PHP', 'EXPRESS', 'ASTRO', 'HEADLESS CMS'].map((c, i) => <span key={c} className="chip" style={{ animationDelay: `${i * 0.14}s` }}>{c}</span>)}
      </div>
    </div>
  )
}

/* ── P.04 DATA: query scanning tables + JSON payload ── */
function DataVisual() {
  const rows = [
    ['orders', 'id · total · status', '1,204,118'],
    ['users', 'id · email · role', '86,402'],
    ['products', 'sku · price · stock', '12,907'],
  ]
  return (
    <div className="viz viz--data">
      <div className="db">
        <div className="db__bar">SQL · production</div>
        <p className="db__query">SELECT * FROM orders WHERE status = <em>'paid'</em>;</p>
        {rows.map(([t, cols, n], i) => (
          <div key={t} className="db__row" style={{ animationDelay: `${0.3 + i * 0.4}s` }}>
            <span className="db__table">{t}</span><span>{cols}</span><b>{n}</b>
          </div>
        ))}
        <p className="db__ok">✓ 4,812 rows · 12ms · indexed</p>
      </div>
      <pre className="json">{`{
  "api": "/v1/products",
  "status": 200,
  "cached": true
}`}</pre>
      <div className="chips">
        {['SQL', 'NOSQL', 'REST APIS', 'MIGRATIONS'].map((c, i) => <span key={c} className="chip" style={{ animationDelay: `${i * 0.14}s` }}>{c}</span>)}
      </div>
    </div>
  )
}

/* ── P.05 NETWORK: nodes wiring up, 2009 → today ── */
function WebVisual() {
  const nodes = [
    [60, 60], [300, 42], [520, 80], [180, 180], [420, 200], [90, 290], [330, 310], [560, 270],
  ]
  const links = [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4], [3, 5], [4, 6], [4, 7], [5, 6], [6, 7], [3, 6]]
  return (
    <div className="viz viz--web">
      <svg viewBox="0 0 640 360" className="net" aria-hidden="true">
        {links.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
        {nodes.map(([x, y], i) => (
          <g key={i} className="net__node" style={{ animationDelay: `${0.15 + i * 0.18}s` }}>
            <circle cx={x} cy={y} r="13" />
            <circle cx={x} cy={y} r="4" />
          </g>
        ))}
      </svg>
      <div className="years">
        <span>2009</span>
        <span className="years__bar"><i /></span>
        <strong>still running</strong>
      </div>
      <div className="chips">
        {['SHIPPED', 'MAINTAINED', 'NOT LET BROKEN', 'SINCE 2009'].map((c, i) => <span key={c} className="chip" style={{ animationDelay: `${i * 0.14}s` }}>{c}</span>)}
      </div>
    </div>
  )
}

const VISUALS = [ShellVisual, MotionVisual, CoreVisual, DataVisual, WebVisual]

export default function PartsShowcase() {
  const sectionRef = useRef()
  const barRef = useRef()
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)

  useEffect(() => {
    let raf = 0
    const measure = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - innerHeight
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, total)))
      if (barRef.current) barRef.current.style.width = `${p * 100}%`
      const idx = Math.min(parts.length - 1, Math.floor(p * parts.length))
      if (idx !== activeRef.current) { activeRef.current = idx; setActive(idx) }
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure) }
    measure()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])

  const jumpTo = (i) => {
    const el = sectionRef.current
    if (!el) return
    const total = el.offsetHeight - innerHeight
    const top = el.getBoundingClientRect().top + scrollY
    scrollTo({ top: top + (total * (i + 0.05)) / parts.length, behavior: 'smooth' })
  }

  const part = parts[active]
  const Visual = VISUALS[active]

  return (
    <section ref={sectionRef} className="showcase" aria-label="the stack, layer by layer">
      <div className="showcase__sticky">
        <div className="showcase__head">
          <span className="eyebrow">THE STACK · LAYER BY LAYER</span>
          <span className="showcase__count">{part.no} / P.05</span>
        </div>

        <div className="showcase__grid">
          <div className="showcase__visual" key={active}>
            <Visual active={active === 1} />
          </div>

          <div className="showcase__copy" key={'copy' + active}>
            <span className="showcase__no">{part.no}</span>
            <h2 className="showcase__name">{part.name}</h2>
            <p className="showcase__spec">{part.spec}</p>
            <p className="showcase__detail">{part.detail}</p>
            <ol className="showcase__nav">
              {parts.map((p, i) => (
                <li key={p.no}>
                  <button type="button" className={i === active ? 'is-active' : ''} onClick={() => jumpTo(i)}>
                    <span>{p.no}</span><span>{p.name}</span><span>{p.spec}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="showcase__progress"><i ref={barRef} /></div>
      </div>
    </section>
  )
}
