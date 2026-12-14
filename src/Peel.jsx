import { useEffect, useRef, useState } from 'react'

// The hero picture: a store front, with a handle that slides it back to show
// the code and servers underneath. Drag, tap or use arrow keys.

const MARKUP = [
  ['c', '<!-- product.php -->'],
  ['k', '<article class="product">'],
  ['', '  <h1><?= $p->name ?></h1>'],
  ['', '  <?= wc_price($p->price) ?>'],
  ['', '  <?php do_action('],
  ['', "    'add_to_cart') ?>"],
  ['k', '</article>'],
]

const CODE = [
  ['c', '// on payment'],
  ['k', "add_action('order_paid',"],
  ['', '  fn ($id) => ['],
  ['', '    sync_stock($id),'],
  ['', '    send_receipt($id),'],
  ['', '  ]);'],
]

const LOG = [
  ['ok', 'GET  /shop     200 41ms'],
  ['ok', 'POST /checkout 200 84ms'],
  ['ok', 'backup → s3    done'],
  ['ok', 'ssl renew      89 days'],
  ['hi', 'uptime 30d     99.98%'],
]

export default function Peel() {
  const box = useRef(null)
  const [pos, setPos] = useState(100)
  const [touched, setTouched] = useState(false)

  // one orchestrated moment: on load the site slides back to reveal the engine
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { setPos(50); return }
    let raf, t0
    const from = 100, to = 50, dur = 1400
    const step = (t) => {
      if (!t0) t0 = t
      const k = Math.min(1, (t - t0) / dur)
      const e = 1 - (1 - k) ** 3
      setPos(from + (to - from) * e)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    const id = setTimeout(() => { raf = requestAnimationFrame(step) }, 650)
    return () => { clearTimeout(id); cancelAnimationFrame(raf) }
  }, [])

  const fromPointer = (x) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)))
  }
  const onDown = (e) => {
    setTouched(true)
    e.currentTarget.setPointerCapture?.(e.pointerId)
    fromPointer(e.clientX)
  }
  const onMove = (e) => { if (e.buttons || e.pointerType === 'touch') fromPointer(e.clientX) }
  const onKey = (e) => {
    const d = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key]
    if (d === undefined) return
    e.preventDefault(); setTouched(true)
    setPos((p) => Math.min(100, Math.max(0, p + d)))
  }

  return (
    <figure className="peel">
      <div className="peel__frame">
        <div className="peel__bar" aria-hidden="true">
          <i /><i /><i />
          <span>harborandpine.store</span>
        </div>
        <div
          ref={box}
          className="peel__stage"
          onPointerDown={onDown}
          onPointerMove={onMove}
        >
          {/* bottom layer: the engine */}
          <div className="engine" aria-hidden="true">
            <div className="engine__col">
              <p className="engine__label">Theme</p>
              <pre className="engine__code">
                {MARKUP.map(([cls, line], i) => <span key={i} className={cls}>{line}{'\n'}</span>)}
              </pre>
              <div className="engine__infra"><span>PHP 8.3</span><span>MySQL</span></div>
            </div>
            <div className="engine__col">
              <p className="engine__label">Plugin and server</p>
              <pre className="engine__code">
                {CODE.map(([cls, line], i) => <span key={i} className={cls}>{line}{'\n'}</span>)}
              </pre>
              <div className="engine__log">
                {LOG.map(([cls, line], i) => <p key={i} className={cls}>{line}</p>)}
              </div>
            </div>
          </div>

          {/* top layer: the site people see */}
          <div className="site" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden="true">
            <div className="site__nav"><b>Harbor &amp; Pine</b><span>Shop</span><span>Journal</span><span className="site__cart">Cart 2</span></div>
            <div className="site__body">
              <div className="site__info">
                <small>Stoneware</small>
                <strong>Morning mug, sea glass</strong>
                <span className="site__price">$28.00</span>
                <span className="site__btn">Add to cart</span>
                <span className="site__ship">Free shipping over $60</span>
              </div>
              <div className="site__img"><div className="mug" /></div>
            </div>
          </div>

          <div
            className="peel__handle"
            style={{ left: `${pos}%` }}
            role="slider"
            tabIndex={0}
            aria-label="Slide to compare the website with the code and servers under it"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% website showing`}
            onKeyDown={onKey}
          >
            <span className="peel__grip" aria-hidden="true">‹ ›</span>
          </div>
        </div>
      </div>
      <figcaption className={touched ? 'is-quiet' : ''}>
        <span><b>What your customers see</b>, and <b>the code and servers that keep it running</b>. Drag the handle.</span>
        <span className="peel__note">Illustration, not a client site.</span>
      </figcaption>
    </figure>
  )
}
