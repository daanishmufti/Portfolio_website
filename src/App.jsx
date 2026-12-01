import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUp, Menu, Moon, Sun, X } from 'lucide-react'
import './App.css'
import PortfolioView from './components/PortfolioView'
import ProjectDetail from './components/ProjectDetail'
import { navigation, profile } from './portfolioData'
import { allProjects } from './projects'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useRevealOnScroll() {
  useEffect(() => {
    // The flag lives in a data attribute React never renders, so re-renders
    // (hover, open/close) cannot wipe it. New nodes (filter changes) are picked up too.
    const reveal = (el) => el.setAttribute('data-in', '')
    if (!('IntersectionObserver' in window) || reduceMotion()) {
      const all = () => document.querySelectorAll('[data-reveal]').forEach(reveal)
      all()
      const mo = new MutationObserver(all)
      mo.observe(document.body, { childList: true, subtree: true })
      return () => mo.disconnect()
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target)
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    const watch = () =>
      document.querySelectorAll('[data-reveal]:not([data-in]):not([data-watched])').forEach((el) => {
        el.setAttribute('data-watched', '')
        io.observe(el)
      })
    watch()
    const mo = new MutationObserver(watch)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const ids = navigation.map((n) => n.href.slice(1))
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => io.observe(s))
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  return active
}

function useScrollState(headerRef) {
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      const header = headerRef.current
      if (header) {
        header.style.setProperty('--progress', p.toFixed(4))
        header.classList.toggle('is-scrolled', window.scrollY > 8)
      }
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
  }, [headerRef])
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  const apply = (next) => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* private mode: the choice just isn't remembered */
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', next === 'light' ? '#fafaf8' : '#0c111d')
    setTheme(next)
  }

  const toggle = (event) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    if (!document.startViewTransition || reduceMotion()) {
      root.classList.add('theme-fade')
      flushSync(() => apply(next))
      window.setTimeout(() => root.classList.remove('theme-fade'), 500)
      return
    }
    // a circle of the new theme grows out of the toggle
    const r = event.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    root.classList.add('theme-switching')
    const vt = document.startViewTransition(() => flushSync(() => apply(next)))
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      )
    })
    vt.finished.finally(() => root.classList.remove('theme-switching'))
  }

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <Moon className="icon-moon" size={16} strokeWidth={1.8} aria-hidden="true" />
      <Sun className="icon-sun" size={16} strokeWidth={1.8} aria-hidden="true" />
    </button>
  )
}

function Header({ active }) {
  const headerRef = useRef(null)
  const navRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  useScrollState(headerRef)

  // slide the indicator under the active link
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const link = active ? nav.querySelector(`a[href="${active}"]`) : null
    if (link) {
      nav.style.setProperty('--ind-x', `${link.offsetLeft}px`)
      nav.style.setProperty('--ind-w', `${link.offsetWidth}px`)
      nav.classList.add('has-active')
    } else {
      nav.classList.remove('has-active')
    }
  }, [active])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.classList.add('menu-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('menu-open')
    }
  }, [menuOpen])

  return (
    <header className="site-header" ref={headerRef}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="header-row">
        <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
          {profile.name}
        </a>
        <nav className="nav" ref={navRef} aria-label="Sections">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? 'true' : undefined}>
              {item.label}
            </a>
          ))}
          <span className="nav-indicator" aria-hidden="true" />
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <button
            type="button"
            className="icon-button menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
          </button>
        </div>
      </div>
      <span className="progress" aria-hidden="true" />
      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} id="mobile-menu" hidden={!menuOpen}>
        <nav aria-label="Sections">
          {navigation.map((item, i) => (
            <a key={item.href} href={item.href} style={{ '--i': i }} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <a className={`to-top ${show ? 'is-on' : ''}`} href="#top" aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <ArrowUp size={18} strokeWidth={1.8} />
    </a>
  )
}

function App() {
  const [openId, setOpenId] = useState(null)
  const sourceRef = useRef(null)
  const returnFocusRef = useRef(null)
  const active = useActiveSection()
  useRevealOnScroll()

  const project = allProjects.find((p) => p.id === openId) || null

  const openProject = useCallback((id, artEl, focusEl) => {
    returnFocusRef.current = focusEl || document.activeElement
    sourceRef.current = artEl || null
    const go = () => flushSync(() => setOpenId(id))
    if (!artEl || !document.startViewTransition || reduceMotion()) {
      go()
      return
    }
    artEl.style.viewTransitionName = 'project-art'
    document.startViewTransition(() => {
      artEl.style.viewTransitionName = ''
      go()
    })
  }, [])

  const closeProject = useCallback(() => {
    const artEl = sourceRef.current
    const restoreFocus = () => {
      const el = returnFocusRef.current
      if (el && typeof el.focus === 'function') el.focus({ preventScroll: true })
    }
    if (!artEl || !document.startViewTransition || reduceMotion() || !artEl.isConnected) {
      flushSync(() => setOpenId(null))
      restoreFocus()
      return
    }
    const vt = document.startViewTransition(() => {
      flushSync(() => setOpenId(null))
      artEl.style.viewTransitionName = 'project-art'
    })
    vt.finished.finally(() => {
      artEl.style.viewTransitionName = ''
      restoreFocus()
    })
  }, [])

  return (
    <>
      <Header active={active} />
      <PortfolioView onOpenProject={openProject} />
      <footer className="site-footer">
        <div className="wrap footer-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </footer>
      <BackToTop />
      <ProjectDetail project={project} onClose={closeProject} />
    </>
  )
}

export default App
