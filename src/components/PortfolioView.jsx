import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Download, Plus, X } from 'lucide-react'
import { certifications, contactLinks, experiences, profile, skillGroups, writing } from '../portfolioData'
import { allProjects } from '../projects'

const hasTag = (tag) => (p) => p.tags.includes(tag)
const hasLink = (kind) => (p) => p.links.some((l) => l.kind === kind)

const FILTERS = [
  { label: 'All', test: () => true },
  { label: 'Android', test: hasTag('Android') },
  { label: 'Web', test: hasTag('Web') },
  { label: 'Computer vision', test: hasTag('Computer vision') },
  { label: 'C++ and games', test: hasTag('C++ and games') },
  { label: 'On Google Play', test: hasLink('store') },
  // browser apps only: a store app's info page is not a live site
  { label: 'Live sites', test: (p) => hasLink('site')(p) && !hasLink('store')(p) },
]

const LINK_LABEL = { store: 'Google Play', code: 'GitHub' }

const cardImage = (p) => p.feature || p.gallery[0] || p.screens[0] || null

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const formatDate = (value) =>
  new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' }).format(new Date(value))

function Section({ id, label, count, children }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-label`}>
      <div className="wrap">
        <h2 className="section-title" id={`${id}-label`} data-reveal>
          <span className="mask">
            <span>{label}</span>
          </span>
          {count ? <sup>{count}</sup> : null}
        </h2>
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}

/* ---------- intro ---------- */

const ROTATING = ['web platforms', 'desktop software', 'Android apps', 'computer-vision tools']

function Rotator() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduceMotion()) return undefined
    const id = window.setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2200)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span className="rotator" aria-live="off">
      {ROTATING.map((w, n) => (
        <span
          key={w}
          className={n === i ? 'is-on' : n === (i + ROTATING.length - 1) % ROTATING.length ? 'is-out' : ''}
          aria-hidden={n !== i}
        >
          {w}
        </span>
      ))}
    </span>
  )
}

function Portrait() {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el || reduceMotion()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 9).toFixed(2)}deg`)
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`)
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }
  return (
    <figure className="intro-photo" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      <img src={profile.photo} alt={`Portrait of ${profile.name}`} fetchPriority="high" />
      <span className="photo-shine" aria-hidden="true" />
    </figure>
  )
}

function Intro() {
  let c = 0
  return (
    <section className="intro" id="top" aria-labelledby="intro-name">
      <div className="wrap grid">
        <Portrait />
        <div className="intro-body">
          <h1 className="intro-name" id="intro-name" aria-label={profile.name}>
            {profile.name.split(' ').map((word) => (
              <span className="word" key={word} aria-hidden="true">
                {[...word].map((ch) => (
                  <span className="char" key={`${word}-${c}`} style={{ '--c': c++ }}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="intro-role">
            Software engineer and developer, building <Rotator />
          </p>
          <p className="intro-text">
            From React and Node back ends to AI that runs on the phone. Computer Science at GIKI, internships at 99
            Technologies and Synergy-IT, and <mark>three apps live on Google Play</mark>.
          </p>
          <ul className="intro-facts">
            <li>Computer Science, GIKI, 2023 – 2027</li>
            <li>99 Technologies · Synergy-IT Pakistan</li>
            <li>{profile.location}</li>
          </ul>
          <div className="intro-actions">
            <a className="button" href={profile.resume} download>
              <Download size={16} strokeWidth={1.8} aria-hidden="true" />
              Download resume
            </a>
            {contactLinks.map((link) => (
              <a
                key={link.label}
                className="link"
                href={link.href}
                target={link.label === 'Email' ? undefined : '_blank'}
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- tech ticker ---------- */

const TICKER = [
  'React', 'TypeScript', 'Node.js', 'Python', 'Kotlin', 'C++', 'Electron', 'gRPC', 'FastAPI', 'OpenCV',
  'ARCore', 'Jetpack Compose', 'React Native', 'PostgreSQL', 'MongoDB', 'Docker', 'GitHub Actions', 'Sentry',
  'ONNX Runtime', 'LangChain',
]

function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div className="ticker" aria-label="Technologies I work with">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={`${t}-${i}`} aria-hidden={i >= TICKER.length}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- experience ---------- */

/* "Jun 2026 – Sep 2026" -> "Jun – Sep 2026" when both ends share a year. */
const shortPeriod = (period) => {
  const m = period.match(/^(\w{3}) (\d{4}) – (\w{3}) (\d{4})$/)
  return m && m[2] === m[4] ? `${m[1]} – ${m[3]} ${m[4]}` : period
}

/* Flatten jobs into one timeline, newest first; education closes it. */
const timeline = [
  ...experiences
    .filter((e) => e.id !== 'giki')
    .flatMap((job) =>
      job.roles.map((role) => ({
        key: `${job.id}-${role.period}`,
        title: role.title,
        org: job.company,
        type: role.type,
        period: shortPeriod(role.period),
        summary: role.summary,
        highlights: role.highlights,
        project: role.project,
      }))
    ),
  {
    key: 'giki',
    title: 'BS Computer Science',
    org: 'Ghulam Ishaq Khan Institute (GIKI)',
    type: 'Education',
    period: '2023 – 2027',
    summary: 'Final-year project (team): real-time suspicious activity detection, with super-resolution evidence logging and retrieval.',
    highlights: [],
    education: true,
  },
]

function TimelineItem({ item, index, onOpenProject }) {
  const [open, setOpen] = useState(false)
  const detailsId = `tl-${item.key}`
  return (
    <li className={`tl-item ${open ? 'is-open' : ''}`} data-reveal style={{ '--i': index }}>
      <div className="tl-date">{item.period}</div>
      <span className="tl-node" aria-hidden="true" />
      <div className="tl-content">
        <h3 className="tl-title">{item.title}</h3>
        <p className="tl-org">
          {item.org}
          <span>{item.type}</span>
        </p>
        {item.summary ? <p className="tl-desc">{item.summary}</p> : null}
        {item.highlights.length > 0 ? (
          <>
            <button
              type="button"
              className="tl-more"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((v) => !v)}
            >
              <Plus size={14} strokeWidth={2} aria-hidden="true" />
              {open ? 'Hide details' : 'Details'}
            </button>
            <div className="tl-details" id={detailsId}>
              <div>
                <ul>
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {item.project ? (
                  <button
                    type="button"
                    className="link"
                    onClick={(e) => onOpenProject(item.project, null, e.currentTarget)}
                  >
                    Open the screen tracker project
                  </button>
                ) : null}
              </div>
            </div>
          </>
        ) : null}
      </div>
    </li>
  )
}

function Experience({ onOpenProject }) {
  const ref = useRef(null)

  // the timeline line draws itself as the section scrolls through the viewport
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--line', '1')
      return undefined
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = (window.innerHeight * 0.75 - r.top) / r.height
      el.style.setProperty('--line', Math.max(0, Math.min(1, p)).toFixed(3))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <Section id="experience" label="Experience">
      <ol className="timeline" ref={ref}>
        {timeline.map((item, i) => (
          <TimelineItem key={item.key} item={item} index={i} onOpenProject={onOpenProject} />
        ))}
      </ol>
    </Section>
  )
}

/* ---------- projects ---------- */

function ProjectCard({ project, index, onOpenProject }) {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const [shot, setShot] = useState(0)
  const [hover, setHover] = useState(false)
  const first = cardImage(project)
  const shots = project.cycle
    ? [first, ...project.gallery.filter((g) => g !== first)].filter(Boolean)
    : [first].filter(Boolean)
  const cardLinks = project.links.filter((l) => l.kind !== 'doc')

  useEffect(() => {
    if (!hover || shots.length < 2 || reduceMotion()) return undefined
    const id = window.setInterval(() => setShot((n) => (n + 1) % shots.length), 1100)
    return () => window.clearInterval(id)
  }, [hover, shots.length])

  const enter = () => {
    setHover(true)
    if (videoRef.current && !reduceMotion()) videoRef.current.play().catch(() => {})
  }
  const leave = () => {
    setHover(false)
    setShot(0)
    if (videoRef.current) videoRef.current.pause()
    const el = ref.current
    if (el) {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }
  }
  const move = (e) => {
    const el = ref.current
    if (!el || reduceMotion()) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--rx', `${(-((e.clientY - r.top) / r.height - 0.5) * 6).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2)}deg`)
  }
  const open = (event) => onOpenProject(project.id, event.currentTarget.querySelector('.card-media'))

  return (
    <li
      className={`card ${hover ? 'is-hover' : ''}`}
      data-reveal
      style={{ '--i': index % 4, viewTransitionName: `card-${project.id}` }}
    >
      <button
        type="button"
        className="card-button"
        onClick={open}
        onPointerEnter={enter}
        onPointerLeave={leave}
        onPointerMove={move}
        onFocus={enter}
        onBlur={leave}
      >
        <span className="card-media" ref={ref}>
          {shots.map((src, n) => (
            <img key={src} src={src} alt="" loading="lazy" className={n === shot ? 'is-on' : ''} />
          ))}
          {project.video ? (
            <video ref={videoRef} src={project.video.src} muted loop playsInline preload="none" aria-hidden="true" />
          ) : null}
          {shots.length > 1 ? (
            <span className="card-dots" aria-hidden="true">
              {shots.map((src, n) => (
                <span key={src} className={n === shot ? 'is-on' : ''} />
              ))}
            </span>
          ) : null}
          <span className="card-cta" aria-hidden="true">
            {project.video ? 'Playing recording' : 'View project'}
            <ArrowRight size={14} strokeWidth={2} />
          </span>
        </span>
        <span className="card-title">{project.title}</span>
        <span className="card-text">{project.tagline}</span>
        <span className="card-meta">
          {project.category}
          {project.status ? (
            <span className={`card-status is-${project.status.tone}`}>{project.status.label}</span>
          ) : null}
        </span>
      </button>
      {cardLinks.length > 0 ? (
        <div className="card-links">
          {cardLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {LINK_LABEL[link.kind] || link.label}
              <ArrowUpRight size={13} strokeWidth={1.9} aria-hidden="true" />
              <span className="sr-only"> for {project.title}</span>
            </a>
          ))}
        </div>
      ) : null}
    </li>
  )
}

function Projects({ onOpenProject }) {
  const [filter, setFilter] = useState('All')
  const tabsRef = useRef(null)
  const active = FILTERS.find((f) => f.label === filter) || FILTERS[0]
  const list = allProjects.filter(active.test)

  // slide the underline to the active tab
  useLayoutEffect(() => {
    const tabs = tabsRef.current
    if (!tabs) return undefined
    const place = () => {
      const active = tabs.querySelector('button[aria-pressed="true"]')
      if (!active) return
      tabs.style.setProperty('--tab-x', `${active.offsetLeft}px`)
      tabs.style.setProperty('--tab-w', `${active.offsetWidth}px`)
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [filter])

  const choose = (next) => {
    if (next === filter) return
    const go = () => flushSync(() => setFilter(next))
    if (document.startViewTransition && !reduceMotion()) document.startViewTransition(go)
    else go()
  }

  return (
    <Section id="projects" label="Projects" count={allProjects.length}>
      <div className="tabs" role="group" aria-label="Filter projects" ref={tabsRef}>
        {FILTERS.map((f) => (
          <button key={f.label} type="button" aria-pressed={filter === f.label} onClick={() => choose(f.label)}>
            {f.label}
            <sup>{allProjects.filter(f.test).length}</sup>
          </button>
        ))}
        <span className="tabs-indicator" aria-hidden="true" />
      </div>
      <ul className="cards">
        {list.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpenProject={onOpenProject} />
        ))}
      </ul>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" label="Skills">
      <dl className="rows">
        {skillGroups.map((g) => (
          <div className="row row-def" key={g.name} data-reveal>
            <dt>{g.name}</dt>
            <dd>
              {g.items.map((item, n) => (
                <span key={item} className="skill" style={{ '--k': n }}>
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function CertViewer({ index, onClose, onStep }) {
  const ref = useRef(null)
  const cert = index === null ? null : certifications[index]

  useLayoutEffect(() => {
    const d = ref.current
    if (!d) return
    if (cert && !d.open) d.showModal()
    if (!cert && d.open) d.close()
  }, [cert])

  useEffect(() => {
    if (!cert) return undefined
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cert, onStep])

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label="Certificate"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {cert ? (
        <div className="viewer-sheet">
          <figure className="viewer-figure" key={cert.id}>
            <img src={cert.image} alt={`Certificate: ${cert.title}`} />
          </figure>
          <div className="viewer-bar">
            <div className="viewer-caption">
              <p className="viewer-title">{cert.title}</p>
              <p className="viewer-meta">
                {cert.meta} · {index + 1} of {certifications.length}
              </p>
            </div>
            <div className="viewer-actions">
              <a className="link" href={cert.href} target="_blank" rel="noreferrer">
                Verify on Udemy
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <button type="button" className="icon-button" onClick={() => onStep(-1)} aria-label="Previous certificate">
                <ChevronLeft size={18} strokeWidth={1.8} />
              </button>
              <button type="button" className="icon-button" onClick={() => onStep(1)} aria-label="Next certificate">
                <ChevronRight size={18} strokeWidth={1.8} />
              </button>
              <button type="button" className="icon-button" onClick={onClose} aria-label="Close certificate">
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}

function Certificates() {
  const trackRef = useRef(null)
  const [page, setPage] = useState({ start: true, end: false })
  const [viewing, setViewing] = useState(null)

  const measure = () => {
    const el = trackRef.current
    if (!el) return
    setPage({ start: el.scrollLeft < 6, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 6 })
  }

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const slide = (dir) => {
    const el = trackRef.current
    if (!el) return
    const first = el.firstElementChild
    const step = first ? first.getBoundingClientRect().width + 24 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: reduceMotion() ? 'auto' : 'smooth' })
  }

  const step = (dir) => setViewing((i) => (i === null ? i : (i + dir + certifications.length) % certifications.length))

  return (
    <Section id="certificates" label="Certificates" count={certifications.length}>
      <div className="slider-bar">
        <div className="slider-arrows">
          <button type="button" className="icon-button" onClick={() => slide(-1)} disabled={page.start} aria-label="Previous certificates">
            <ChevronLeft size={18} strokeWidth={1.8} />
          </button>
          <button type="button" className="icon-button" onClick={() => slide(1)} disabled={page.end} aria-label="Next certificates">
            <ChevronRight size={18} strokeWidth={1.8} />
          </button>
        </div>
      </div>
      <ul className="slider" ref={trackRef} onScroll={measure}>
        {certifications.map((c, n) => (
          <li className="cert" key={c.id} data-reveal style={{ '--i': n % 3 }}>
            <button type="button" className="cert-button" onClick={() => setViewing(n)}>
              <span className="cert-media">
                <img src={c.image} alt="" loading="lazy" />
                <span className="card-cta" aria-hidden="true">
                  View certificate
                  <ArrowRight size={14} strokeWidth={2} />
                </span>
              </span>
              <span className="cert-title">{c.title}</span>
              <span className="cert-meta">{c.meta}</span>
            </button>
          </li>
        ))}
      </ul>
      <CertViewer index={viewing} onClose={() => setViewing(null)} onStep={step} />
    </Section>
  )
}

function Writing() {
  return (
    <Section id="writing" label="Writing">
      <ul className="rows">
        {writing.filter((w) => w.href).map((w) => (
          <li className="row" key={w.id} data-reveal>
            <a className="row-link" href={w.href} target="_blank" rel="noreferrer">
              <span className="row-title">{w.title}</span>
              <span className="row-meta">
                <time dateTime={w.date}>{formatDate(w.date)}</time> · LinkedIn
              </span>
              <ArrowUpRight className="row-arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* ---------- resume ---------- */

function Resume() {
  return (
    <Section id="resume" label="Resume">
      <div className="resume" data-reveal>
        <a className="resume-sheet" href={profile.resume} target="_blank" rel="noreferrer" aria-label="Open the resume PDF">
          <img src="/media/resume-preview.webp" alt="Page one of the resume" loading="lazy" />
          <span className="resume-zoom" aria-hidden="true">
            Open PDF
            <ArrowUpRight size={14} strokeWidth={2} />
          </span>
        </a>
        <div className="resume-body">
          <p className="resume-lead">One page: education, both 99 Technologies roles, Synergy-IT, skills and projects.</p>
          <p className="resume-meta">Updated {profile.resumeUpdated} · PDF</p>
          <div className="intro-actions">
            <a className="button" href={profile.resume} download>
              <Download size={16} strokeWidth={1.8} aria-hidden="true" />
              Download resume
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ---------- contact ---------- */

function Contact() {
  const [copied, setCopied] = useState(false)
  const email = contactLinks[0].value
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = contactLinks[0].href
    }
  }
  return (
    <Section id="contact" label="Contact">
      <p className="contact-lead" data-reveal>
        Open to software engineering internships and graduate roles.
      </p>
      <ul className="rows">
        {contactLinks.map((link) => (
          <li className="row row-contact" key={link.label} data-reveal>
            <a
              className="row-link"
              href={link.href}
              target={link.label === 'Email' ? undefined : '_blank'}
              rel="noreferrer"
            >
              <span className="row-title">{link.value}</span>
              <span className="row-meta">{link.label}</span>
              <ArrowUpRight className="row-arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            {link.label === 'Email' ? (
              <button type="button" className={`copy ${copied ? 'is-copied' : ''}`} onClick={copy}>
                {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={1.8} />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  )
}

function PortfolioView({ onOpenProject }) {
  return (
    <main id="main">
      <Intro />
      <Ticker />
      <Experience onOpenProject={onOpenProject} />
      <Projects onOpenProject={onOpenProject} />
      <Skills />
      <Certificates />
      <Writing />
      <Resume />
      <Contact />
    </main>
  )
}

export default PortfolioView
