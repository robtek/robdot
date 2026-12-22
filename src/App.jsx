import { useEffect, useState } from 'react'
import { profile, work, services, process, ledger, stack } from './content.jsx'
import Peel from './Peel.jsx'

const FORM_ACTION = 'https://formspree.io/f/mjgpykra'
const YEAR_FROM = 2008
const YEAR_TO = 2027
const years = YEAR_TO - YEAR_FROM

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    ['#work', 'Work'],
    ['#services', 'Services'],
    ['#process', 'How it works'],
    ['#experience', 'Experience'],
  ]
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" aria-label={`${profile.name}, home`}>
        <span className="nav__mark" aria-hidden="true">R</span>
        <span>{profile.name}</span>
      </a>
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav-links" className={`nav__links${open ? ' is-open' : ''}`} onClick={() => setOpen(false)}>
        {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        <a className="btn btn--small" href="#contact">Start a project</a>
      </nav>
    </header>
  )
}

function Hero() {
  const yrs = new Date().getFullYear() - profile.since
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__status"><i aria-hidden="true" />{profile.available}</p>
          <p className="hero__hi">Hi, I'm {profile.name}.</p>
          <h1>{profile.headline}</h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__cta">
            <a className="btn" href="#contact">Start a project</a>
            <a className="btn btn--ghost" href="#work">See my work</a>
          </div>
          <p className="hero__fact">
            {profile.role}, shipping for clients in Australia, the US and the Philippines for {yrs} years.
          </p>
        </div>
        <Peel />
      </div>
    </section>
  )
}

function Stack() {
  return (
    <section className="stack" aria-label="Tools I work with">
      <div className="wrap">
        <p className="stack__lead">Tools I use in production</p>
        <ul className="stack__list">
          {stack.map((s) => (
            <li key={s.name}><img src={s.icon} alt="" />{s.name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Work() {
  const { feature, projects, upwork } = work
  return (
    <section className="section section--tint" id="work">
      <div className="wrap">
        <div className="section__head">
          <h2>Work I'm proud of</h2>
          <p>One long run at StratusClear, and a few of the sites I have built for clients in the US and Australia.</p>
        </div>

        <article className="feature">
          <div className="feature__intro">
            <h3>{feature.name}</h3>
            <p className="feature__years">{feature.years}</p>
            <p>{feature.summary}</p>
          </div>
          <div className="feature__half">
            <h4>In the code</h4>
            <ul>{feature.code.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div className="feature__half feature__half--servers">
            <h4>On the servers</h4>
            <ul>{feature.servers.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </article>

        <ul className="projects">
          {projects.map((p) => (
            <li key={p.name}>
              <div>
                <h3><a href={p.url} target="_blank" rel="noreferrer">{p.name}</a></h3>
                <p className="projects__kind">{p.kind}</p>
                {p.at && <p className="projects__at">Built at {p.at}</p>}
              </div>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
        <p className="projects__note">Live sites change over time, so some may look different from when I worked on them.</p>

        <figure className="review">
          <blockquote>“{upwork.quote}”</blockquote>
          <figcaption>
            <p>{upwork.source}</p>
            <ul>{upwork.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section__head">
          <h2>What I can take off your plate</h2>
          <p>Most developers stop at the code. I also look after the hosting, the security and the 3am problems, so you deal with one person instead of three.</p>
        </div>
        <div className="services">
          {services.map((s) => (
            <article key={s.id} className={`service${s.lead ? ' service--lead' : ''}`}>
              <h3>{s.title}</h3>
              <p>{s.pitch}</p>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about">
      <div className="wrap about__grid">
        <h2 className="about__title">Meet Rob</h2>
        <blockquote className="about__quote">
          The code is only half of it. Servers, migrations, security and backups are the other half, and both have to hold.
        </blockquote>
        <div className="about__body">
          {profile.bio.map((p, i) => <p key={i}>{p}</p>)}
          <a className="link" href="#experience">See the full record</a>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="section section--tint" id="process">
      <div className="wrap">
        <div className="section__head">
          <h2>How a project runs</h2>
          <p>Clear steps, a written scope and a staging site you can click through. You always know where things stand.</p>
        </div>
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.title}>
              <span className="steps__n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Experience() {
  const ticks = []
  for (let y = YEAR_FROM; y <= YEAR_TO; y += 1) if ((y - YEAR_FROM) % 3 === 0) ticks.push(y)
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section__head">
          <h2>Six teams since 2008</h2>
          <p>Remote and agency roles across three countries, including eleven years at StratusClear.</p>
        </div>
        <div className="timeline">
          <div className="timeline__axis" aria-hidden="true">
            {ticks.map((y) => (
              <span key={y} style={{ left: `${((y - YEAR_FROM) / years) * 100}%` }}>{y}</span>
            ))}
          </div>
          <ol className="timeline__rows">
            {ledger.map((r) => (
              <li key={r.org} className="tl">
                <div className="tl__bar" aria-hidden="true">
                  <i style={{ left: `${((r.start - YEAR_FROM) / years) * 100}%`, width: `${(Math.max(1, r.end - r.start) / years) * 100}%` }} />
                </div>
                <div className="tl__text">
                  <p className="tl__years">{r.years}</p>
                  <h3>{r.org}</h3>
                  <p className="tl__role">{r.role}, {r.place}</p>
                  <p className="tl__note">{r.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [state, setState] = useState('idle')
  const onSubmit = async (e) => {
    e.preventDefault()
    setState('sending')
    try {
      const res = await fetch(FORM_ACTION, {
        method: 'POST',
        body: new FormData(e.currentTarget),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error()
      e.target.reset()
      setState('sent')
    } catch {
      setState('error')
    }
  }
  return (
    <section className="contact" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__intro">
          <h2>Tell me what you're building</h2>
          <p>{profile.closing}</p>
          <p>A short brief is enough. I reply within one business day.</p>
          <ul className="contact__best">
            <li>New builds</li><li>Audits</li><li>Headless</li><li>Care & hosting</li><li>AI automation</li>
          </ul>
        </div>

        <form className="form" action={FORM_ACTION} method="POST" onSubmit={onSubmit}>
          <div className="form__row">
            <label>Your name<input type="text" name="name" autoComplete="name" required /></label>
            <label>Email<input type="email" name="email" autoComplete="email" required /></label>
          </div>
          <div className="form__row">
            <label>What do you need?
              <select name="service" defaultValue="">
                <option value="">Choose one</option>
                <option value="wordpress">WordPress development</option>
                <option value="woocommerce">WooCommerce store</option>
                <option value="headless">Headless or Astro build</option>
                <option value="plugin">Custom plugin</option>
                <option value="maintenance">Care, hosting or rescue</option>
                <option value="speed">Speed optimisation</option>
                <option value="ai">AI automation</option>
                <option value="other">Something else</option>
              </select>
            </label>
            <label>Budget (USD)
              <select name="budget" defaultValue="">
                <option value="">Choose a range</option>
                <option value="500-1000">$500 – $1,000</option>
                <option value="1000-2500">$1,000 – $2,500</option>
                <option value="2500-5000">$2,500 – $5,000</option>
                <option value="5000+">$5,000+</option>
                <option value="not-sure">Not sure yet</option>
              </select>
            </label>
          </div>
          <label>Project details
            <textarea name="message" rows="5" placeholder="What you have now, what you want, and when you need it" required />
          </label>
          <button type="submit" className="btn btn--accent" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className="form__note" role="status">
            {state === 'sent' && 'Message sent. I will reply within one business day.'}
            {state === 'error' && 'The message did not go through. Check your connection and send it again.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('js')
  }, [])
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stack />
        <Work />
        <Services />
        <About />
        <Process />
        <Experience />
        <Contact />
      </main>
      <footer className="foot">
        <div className="wrap foot__row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.role}, building for the web since {profile.since}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}
