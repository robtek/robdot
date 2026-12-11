import { useEffect } from 'react'
import { profile, ledger, capabilities, gauges, subsystems, focus } from './content.jsx'
import PartsShowcase from './PartsShowcase.jsx'

function Badge({ tone = 'ok', children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>
}

// Inline SVG marks, drawn as monochrome so they sit in the HUD palette.
const STACK = [
  { name: 'PHP', icon: 'php.svg' },
  { name: 'WordPress', icon: 'wordpress.svg' },
  { name: 'React', icon: 'react.svg' },
  { name: 'JavaScript', icon: 'javascript.svg' },
  { name: 'Astro', icon: 'astro.svg' },
  { name: 'Tailwind CSS', icon: 'tailwindcss.svg' },
  { name: 'Node.js', icon: 'nodedotjs.svg' },
  { name: 'DigitalOcean', icon: 'digitalocean.svg' },
  { name: 'Kinsta', icon: 'kinsta.svg' },
  { name: 'Cloudflare', icon: 'cloudflare.svg' },
  { name: 'MySQL', icon: 'mysql.svg' },
  { name: 'AI Automation', icon: 'ai.svg' },
]
function StackLogos() {
  return (
    <ul className="logos">
      {STACK.map((s) => (
        <li key={s.name} className="logos__item">
          <img src={s.icon} alt="" loading="lazy" />
          <span>{s.name}</span>
        </li>
      ))}
    </ul>
  )
}

export default function App() {

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('has-js') // content only hides when JS is actually running
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // section reveals — IntersectionObserver (reliable even with a pinned section),
    // content is visible by default and this only adds the entrance
    const reveals = [...document.querySelectorAll('.reveal')]
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-in'))
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('is-in')
              io.unobserve(en.target)
            }
          })
        },
        { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
      )
      reveals.forEach((el) => io.observe(el))

      // last-resort failsafe: anything not yet revealed that is on screen shows
      const failsafe = setTimeout(() => {
        reveals.forEach((el) => {
          if (el.classList.contains('is-in')) return
          const r = el.getBoundingClientRect()
          if (r.top < window.innerHeight) el.classList.add('is-in')
        })
      }, 1800)

      const raf = 0
      return () => {
        io.disconnect()
        clearTimeout(failsafe)
        root.classList.remove('has-js')
      }
    }

  }, [])

  return (
    <>
      {/* ── top instrument bar ─────────────────────────────── */}
      <header className="topbar">
        <div className="topbar__brand">
          <div className="topbar__logo">
            <span>R</span>
          </div>
          <div className="topbar__title">
            <strong>{profile.model}</strong>
            <span>{profile.sub}</span>
          </div>
        </div>
        <div className="topbar__meta">
          <div className="meta"><span>STATUS</span><Badge tone="ok">{profile.status}</Badge></div>
          <div className="meta"><span>UPTIME</span><em>{profile.uptime}</em></div>
          <a className="topbar__hire" href="#hire">{profile.hire} ↗</a>
        </div>
      </header>

      <main>
        {/* ── hero: identity + parts index ─────────────────────── */}
        <section className="hero" aria-label="rob">
          <div className="hero__grid" aria-hidden="true" />

          <div className="hero__inner">
            <div className="hero__id">
              <span className="eyebrow">WEB DEVELOPER · SINCE 2009</span>
              <h1 className="hero__name">{profile.name}</h1>
              <p className="hero__sub">{profile.sub}</p>
              <p className="hero__bio">{profile.bio[0]}</p>
              <div className="hero__actions">
                <a className="btn btn--hire" href="#hire">{profile.hire} ↗</a>
              </div>
            </div>

            <div className="hero__panels">
              <div className="panel">
                <div className="panel__head"><span>WORK LOAD</span><span className="card__no">R-09 · REV C</span></div>
                <div className="gauges">
                  {gauges.map((g) => (
                    <div className="gauge" key={g.label}>
                      <span className="gauge__label">{g.label}</span>
                      <span className="gauge__val"><strong>{g.value}</strong><em>{g.unit}</em></span>
                      <span className="gauge__sub">{g.sub}</span>
                    </div>
                  ))}
                </div>
                <div className="panel__head"><span>FOCUS</span><span className="card__no">03</span></div>
                <div className="focus">
                  {focus.map((f) => <span className="focus__chip" key={f}>{f}</span>)}
                </div>
              </div>

              <div className="panel">
                <div className="panel__head"><span>THE STACK</span><span className="card__no">05</span></div>
                <ul className="subs">
                  {subsystems.map((s) => (
                    <li key={s.n}>
                      <span className="subs__no">{s.n}</span>
                      <span className="subs__name">{s.name}</span>
                      <Badge tone={s.tone}>{s.tag}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <a className="hero__scroll" href="#stack">
            <span>SCROLL · THE STACK, LAYER BY LAYER</span>
            <i />
          </a>
        </section>

        {/* ── the stack: P.01 -> P.05, animated ─────────────────── */}
        <PartsShowcase />

        {/* ── about ─────────────────────────────────────────── */}
        <section className="band" id="about">
          <div className="band__grid reveal">
            <div>
              <span className="eyebrow">ABOUT · R-09</span>
              <h2 className="band__head">the work, plainly.</h2>
              {profile.bio.map((p, i) => <p className="band__para" key={i}>{p}</p>)}
            </div>
            <div className="caps">
              {capabilities.map((c) => (
                <div className="cap" key={c.head}>
                  <span className="cap__head">{c.head}</span>
                  <p className="cap__body">{c.body}</p>
                </div>
              ))}
              <div className="stacklogos" aria-label="technologies I work with">
                <span className="stacklogos__head">IN PRODUCTION WITH</span>
                <StackLogos />
              </div>
            </div>
          </div>
        </section>

        {/* ── record ────────────────────────────────────────── */}
        <section className="band band--alt" id="record">
          <div className="band__head-row reveal">
            <span className="eyebrow">RECORD · 2008 → 2026</span>
            <h2 className="band__head">six teams, one line.</h2>
          </div>
          <ol className="ledger reveal">
            {ledger.map((row) => (
              <li className="ledger__row" key={row.org}>
                <span className="ledger__years">{row.years}</span>
                <div className="ledger__main">
                  <strong className="ledger__org">{row.org}</strong>
                  <span className="ledger__role">{row.role}</span>
                  <span className="ledger__place">{row.place}</span>
                  <p className="ledger__note">{row.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── hire ──────────────────────────────────────────── */}
        <section className="hire" id="hire">
          <div className="hire__inner reveal">
            <span className="eyebrow">HIRE ME</span>
            <h2 className="hire__head">got something that needs to run on the web?</h2>
            <p className="hire__body">{profile.closing}</p>
            <div className="hire__links">
              <a className="btn btn--hire" href="#contact">{profile.hire} ↗</a>
            </div>
            <p className="hire__meta">{profile.status}</p>
          </div>
        </section>

        {/* ── contact ───────────────────────────────────────── */}
        <section className="band contact" id="contact">
          <div className="contact__grid reveal">
            <div className="contact__intro">
              <span className="eyebrow">CONTACT</span>
              <h2 className="band__head">tell me what you're building.</h2>
              <p className="band__para">A short brief is enough. Expect a reply within one business day.</p>
              <p className="contact__direct">
                <span className="stacklogos__head">BEST FOR</span>
                <span className="contact__tag">builds · audits · headless · AI automation</span>
              </p>
            </div>

            <form className="cform" action="https://formspree.io/f/mjgpykra" method="POST">
              <div className="cform__row">
                <label className="field">
                  <span>YOUR NAME</span>
                  <input type="text" name="name" placeholder="John Doe" required />
                </label>
                <label className="field">
                  <span>EMAIL ADDRESS</span>
                  <input type="email" name="email" placeholder="john@example.com" required />
                </label>
              </div>
              <div className="cform__row">
                <label className="field">
                  <span>SERVICE</span>
                  <select name="service" defaultValue="">
                    <option value="">Select a service</option>
                    <option value="wordpress">WordPress Development</option>
                    <option value="woocommerce">WooCommerce Development</option>
                    <option value="plugin">Custom Plugin Development</option>
                    <option value="maintenance">Website Maintenance</option>
                    <option value="speed">Speed Optimization</option>
                    <option value="php">PHP Development</option>
                    <option value="other">Other</option>
                  </select>
                </label>
                <label className="field">
                  <span>BUDGET (USD)</span>
                  <select name="budget" defaultValue="">
                    <option value="">Select budget range</option>
                    <option value="500-1000">$500 - $1,000</option>
                    <option value="1000-2500">$1,000 - $2,500</option>
                    <option value="2500-5000">$2,500 - $5,000</option>
                    <option value="5000+">$5,000+</option>
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </label>
              </div>
              <label className="field">
                <span>PROJECT DETAILS</span>
                <textarea name="message" rows="5" placeholder="Tell me about your project, goals, and timeline..." required />
              </label>
              <button type="submit" className="btn btn--hire cform__send">SEND MESSAGE ↗</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="statusbar">
        <span>WEB DEVELOPER · SINCE 2009</span>
        <span>R-09 · {profile.name} · SINCE 2009</span>
        <a href="#hire">{profile.hire} ↗</a>
      </footer>
    </>
  )
}
