// Site footer, shared by the home page and every case study page
import React from 'react'
import { trackClick } from './analytics.js'
import { HeroSparkle, CONTACT_LINKS } from './Portfolio.jsx'

const MOBILE_BP = 760

// The home page's tabs, also listed under "Pages" in the footer
export const HOME_TABS = [
  { id: 'work', label: 'Work' },
  { id: 'article', label: 'Blog' },   // id stays 'article' so GA keeps reporting the tab as article_tab
  { id: 'about', label: 'About' },
]

// Address that opens the home page on a given tab, e.g. #/blog
export const tabHash = (id) => `#/${HOME_TABS.find((t) => t.id === id).label.toLowerCase()}`

const s = {
  // Footer, from Figma node 578:4081: links bottom left, the big name filling the rest of the row.
  footer: {
    width: '100%', padding: '0 56px 38px 44px', overflow: 'hidden',
    display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
    fontFamily: "'Lato', ui-sans-serif, system-ui, -apple-system, sans-serif",
    background: 'linear-gradient(0deg, #e3f2ff 0%, #ffffff 100%)',
  },
  footerMobile: { minHeight: 0, padding: '120px 24px 32px', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end', gap: 48 },
  footerNav: { display: 'flex', flexDirection: 'column', gap: 36, flexShrink: 0 },
  footerGroup: { display: 'flex', flexDirection: 'column', gap: 16 },
  // Labels match the case study subtitles and links are the size of the titles. Labels, links and logos (the
  // colour is set in the SVG files) all share the subtitles' colour.
  footerLabel: { margin: 0, fontSize: 14, lineHeight: '17px', color: 'rgba(0,0,0,0.5)' },
  footerRow: { display: 'flex', alignItems: 'center', gap: 16 },
  footerLink: {
    display: 'block', margin: 0, padding: 0, border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'none',
    fontFamily: 'inherit', fontSize: 16, lineHeight: '19px', fontWeight: 400, color: 'rgba(0,0,0,0.5)', transition: 'opacity 0.15s',
  },
  // Font size is the free width / 4.205 (the name's width in em before "Hung" was tightened). On desktop the
  // free width is the window minus 380px (links, side padding and the gap between), which gives the design's
  // 259px at 1470px wide. On phones it is the full row.
  // Letters sit on a baseline 0.894em down the 1.14em line, so the negative margin lines that baseline up
  // with the bottom of the links.
  footerName: {
    position: 'relative', display: 'flex', flexShrink: 0, marginBottom: '-0.246em',
    fontFamily: "'Libertinus Sans', 'Lato', ui-sans-serif, system-ui, sans-serif",
    fontSize: 'calc((100vw - 380px) / 4.205)', lineHeight: 1.14, fontWeight: 400, letterSpacing: '0em', whiteSpace: 'nowrap',
    color: 'rgba(0,69,120,0.6)',
  },
  footerNameMobile: { fontSize: 'calc((100vw - 56px) / 4.205)' },
  footerL: { display: 'inline-block', fontStyle: 'italic', transform: 'scaleX(-1)', marginRight: '-0.054em' },
  // -14px between the letters of "Hung" at the design's 259px size, in em so it scales with the name.
  // The left margin adds 9px between "Lana" and "Hung".
  footerHun: { letterSpacing: '-0.054em', marginLeft: '0.0347em' },
  // Flipped upside down around its baseline, then lifted back up to stand on it
  footerG: { display: 'inline-block', transformOrigin: '50% 0.894em', transform: 'translateY(-0.4355em) scaleY(-1)' },
}

export function useIsMobile() {
  const [w, setW] = React.useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440))
  React.useEffect(() => {
    const onResize = () => setW(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return w < MOBILE_BP
}

const FOOTER_ICONS = {
  LinkedIn: 'home-v2/footer/linkedin.svg',
  GitHub: 'home-v2/footer/github.svg',
  Medium: 'home-v2/footer/medium.svg',
}
// Icons first, then the text links, as in the design
const FOOTER_LINKS = ['LinkedIn', 'GitHub', 'Medium', 'Resume', 'Email'].map((label) => CONTACT_LINKS.find((l) => l.label === label))

const dimOnHover = {
  onMouseEnter: (e) => { e.currentTarget.style.opacity = 0.6 },
  onMouseLeave: (e) => { e.currentTarget.style.opacity = 1 },
}

// `section` is the name clicks are reported under in GA. `onSelectPage` opens one of the home page tabs.
// `minHeight` is the desktop height; phones fit the content.
export default function Footer({ section, onSelectPage, minHeight = 360 }) {
  const isMobile = useIsMobile()
  return (
    <footer style={{ ...s.footer, minHeight, ...(isMobile ? s.footerMobile : null) }}>
      <div style={s.footerNav}>
        <nav aria-label="Pages" style={s.footerGroup}>
          <p style={s.footerLabel}>Pages</p>
          <div style={s.footerRow}>
            {HOME_TABS.map(({ id, label }) => (
              <button key={id} type="button" style={s.footerLink} onClick={() => { trackClick(`${id}_tab`, section); onSelectPage(id) }} {...dimOnHover}>{label}</button>
            ))}
          </div>
        </nav>
        <nav aria-label="Other links" style={s.footerGroup}>
          <p style={s.footerLabel}>Other Links</p>
          <div style={s.footerRow}>
            {FOOTER_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith('mailto:') ? undefined : '_top'}
                aria-label={l.label}
                style={s.footerLink}
                onClick={() => trackClick(l.label, section)}
                {...dimOnHover}
              >
                {FOOTER_ICONS[l.label] ? <img src={FOOTER_ICONS[l.label]} alt="" width="23" height="23" style={{ display: 'block' }} /> : l.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div role="img" aria-label="Lana Hung" style={{ ...s.footerName, ...(isMobile ? s.footerNameMobile : null) }}>
        <span style={s.footerL}>L</span>
        <em>ana</em>
        <span style={s.footerHun}>Hun</span>
        <span style={s.footerG}>g</span>
        <HeroSparkle size={24} left="calc(100% - 7px)" top="calc(0.144em - 12px)" color="#82abcc" glow="rgba(130, 171, 204, 0.55)" />
      </div>
    </footer>
  )
}
