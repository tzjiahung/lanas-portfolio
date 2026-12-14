// Shared layout primitives for all case study pages
import React, { useEffect, useRef, useState } from 'react'
import { trackClick } from './analytics.js'
import Footer, { tabHash } from './Footer.jsx'

export const CONTACT_LINKS = [
  { label: 'Resume',   href: 'https://drive.google.com/file/d/11qNajkcb8YeLHNBtIWcNRtafqfvkVFt8/view?usp=sharing' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tzjia-hung/' },
  { label: 'GitHub',   href: 'https://github.com/tzjiahung' },
  { label: 'Medium',   href: 'https://medium.com/@lanahung' },
  { label: 'Email',    href: 'mailto:tzjia.hung@gmail.com' },
]

export function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function useScrollSpy(sections) {
  const [active, setActive] = useState(sections[0]?.id)
  useEffect(() => {
    function sync() {
      const y = window.scrollY + 140
      let current = sections[0]?.id
      for (const s of sections) {
        const el = document.getElementById(s.id)
        // Measured from the page top, so items nested inside a section (FitBack's methods) work too
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) current = s.id
      }
      // A short last section (Reflection) can never scroll up to the top line, so the page
      // bottoms out with the section before it still active. At the bottom, the last section wins.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom && sections.length) current = sections[sections.length - 1].id
      setActive(current)
    }
    window.addEventListener('scroll', sync, { passive: true })
    sync()
    return () => window.removeEventListener('scroll', sync)
  }, [sections])
  return active
}

export function CaseCover({ src, alt, uncropped, width, height }) {
  return (
    <section className={uncropped ? 'snma-cover uncropped' : 'snma-cover'}>
      <div className="snma-wrap">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          style={uncropped && width && height ? { aspectRatio: `${width} / ${height}` } : undefined}
        />
      </div>
    </section>
  )
}

// Project info grid, placed below the title.
export function CaseMeta({ children }) {
  return (
    <section className="snma-case-meta">
      <div className="snma-wrap">{children}</div>
    </section>
  )
}

export function RailNav({ sections, active }) {
  // The active section is shown by its darker label. Sections with `sub: true` are indented.
  // The rail is fixed to the window, so it fades out when the footer scrolls up to it.
  const railRef = useRef(null)
  const [overFooter, setOverFooter] = useState(false)
  useEffect(() => {
    function sync() {
      const footer = document.querySelector('.snma-root > footer')
      if (!footer || !railRef.current) return
      setOverFooter(footer.getBoundingClientRect().top < railRef.current.getBoundingClientRect().bottom)
    }
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    sync()
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  return (
    <nav ref={railRef} className={`snma-rail${overFooter ? ' hidden' : ''}`} aria-label="Page sections">
      <a
        href="/"
        className="snma-rail-back"
        onClick={(e) => { e.preventDefault(); trackClick('all_projects', 'case_rail'); window.location.replace('/') }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M12 7H2M6 3L2 7L6 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        All Work
      </a>
      <div className="snma-rail-list">
        {sections.map(s => (
          <button
            key={s.id}
            data-id={s.id}
            className={`snma-rail-btn${s.sub ? ' snma-rail-btn--sub' : ''}${active === s.id ? ' active' : ''}`}
            onClick={() => { trackClick(s.id, 'case_rail'); scrollTo(s.id); }}
          >
            <span className="snma-rail-label">{s.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

export function TopBar({ sections }) {
  return (
    <header className="snma-topbar">
      <a
        href="/"
        className="snma-topbar-brand"
        onClick={(e) => { e.preventDefault(); trackClick('home_logo', 'case_topbar'); window.location.replace('/') }}
      >
        <span>Lana Hung</span>
      </a>
      <div className="snma-topbar-links">
        {sections.map(s => (
          <button key={s.id} className="snma-topbar-link" onClick={() => { trackClick(s.id, 'case_topbar'); scrollTo(s.id); }}>
            {s.label}
          </button>
        ))}
      </div>
    </header>
  )
}

// Work, Blog and About open the home page on that tab
export function CaseFooter() {
  return <Footer section="case_footer" minHeight={400} onSelectPage={(id) => { window.location.hash = tabHash(id) }} />
}

export function ImgPlaceholder({ label, height = 240, style }) {
  return (
    <div style={{
      background: 'rgba(26,26,26,0.06)',
      borderRadius: 10,
      height,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 11,
      fontFamily: 'var(--snma-mono)',
      color: 'rgba(26,26,26,0.32)',
      letterSpacing: '0em',
      textTransform: 'uppercase',
      border: '1.5px dashed rgba(26,26,26,0.14)',
      ...style,
    }}>
      {label}
    </div>
  )
}
